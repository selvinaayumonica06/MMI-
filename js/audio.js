/* ==========================================================================
   AUDIO & NARASI ENGINE — PETUALANGAN BELAJAR MATEMATIKA
   - Efek suara Web Audio API (Klik kayu, Hore!, Tetot lembut, Koin belanja)
   - Narasi suara (Prioritas file audio lokal di assets/audio/, fallback ke
     Web Speech API id-ID untuk mendukung Prinsip Modality & Voice Mayer)
   ========================================================================== */

(function () {
  let audioCtx = null;
  let activeAudioEl = null;

  function getCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function isMuted() {
    return window.PBM_STATE ? window.PBM_STATE.get().audioMuted : false;
  }

  function playTone(freq, duration, type, volume, delay) {
    if (isMuted()) return;
    const ctx = getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function stopNarration() {
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) {}
      activeAudioEl = null;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakText(text) {
    if (isMuted() || !text || !window.speechSynthesis) return;
    stopNarration();
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'id-ID';
      utter.rate = 0.96;
      utter.pitch = 1.08;
      const voices = window.speechSynthesis.getVoices() || [];
      const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id'));
      if (idVoice) utter.voice = idVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Abaikan jika speechSynthesis tidak didukung
    }
  }

  window.PBM_AUDIO = {
    playClick() {
      playTone(520, 0.06, 'triangle', 0.12, 0);
      playTone(680, 0.05, 'sine', 0.08, 0.03);
    },
    playCorrect() {
      // Suara ceria "Hore!"
      playTone(523.25, 0.12, 'triangle', 0.16, 0);
      playTone(659.25, 0.12, 'triangle', 0.16, 0.10);
      playTone(783.99, 0.14, 'triangle', 0.18, 0.20);
      playTone(1046.5, 0.30, 'sine', 0.18, 0.32);
    },
    playWrong() {
      // Suara lembut "Tetot" (tidak menakutkan anak)
      playTone(300, 0.16, 'sawtooth', 0.08, 0);
      playTone(230, 0.24, 'sawtooth', 0.08, 0.15);
    },
    playCoin() {
      playTone(987.77, 0.08, 'sine', 0.14, 0);
      playTone(1318.51, 0.20, 'sine', 0.14, 0.08);
    },
    playFanfare() {
      playTone(523.25, 0.12, 'triangle', 0.16, 0);
      playTone(659.25, 0.12, 'triangle', 0.16, 0.12);
      playTone(783.99, 0.12, 'triangle', 0.16, 0.24);
      playTone(1046.5, 0.35, 'triangle', 0.2, 0.36);
    },
    playNarration(scriptObjOrText) {
      if (isMuted()) return;
      stopNarration();

      if (typeof scriptObjOrText === 'string') {
        speakText(scriptObjOrText);
        return;
      }

      if (!scriptObjOrText) return;
      const { audioSrc, text } = scriptObjOrText;
      if (audioSrc) {
        const audio = new Audio(audioSrc);
        activeAudioEl = audio;
        audio.play().catch(() => {
          // Jika file MP3 lokal belum ada di assets/audio/, gunakan Voiceover Bahasa Indonesia
          speakText(text);
        });
      } else {
        speakText(text);
      }
    },
    stopNarration
  };
})();
