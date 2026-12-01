/* ==========================================================================
   HALAMAN AKTIVITAS: VIDEO (18), KUIS (10), SKOR, GAME TOKO, PROFIL,
   REFLEKSI (4), DAN HALAMAN SELESAI
   ========================================================================== */

(function () {
  const { PBM_DATA, PBM_STATE, PBM_AUDIO, PBM_ICONS, PBM_BIMO } = window;
  const esc = (s) => window.PBM_PAGES_INTRO.escapeHtml(s);

  let selectedVideoTopic = 't1';
  let activeVideoId = null;

  /* ------------------------------------------------------------------------
     SCENE 8: VIDEO PEMBELAJARAN (18 VIDEO TERKELOMPOK 4 TOPIK)
     ------------------------------------------------------------------------ */
  function renderVideo(root, nav, params) {
    root.classList.remove('is-fullbleed');
    PBM_STATE.markSection('video');
    if (params && params.topicId) {
      selectedVideoTopic = params.topicId;
      activeVideoId = null;
    }

    const activeVideo = activeVideoId ? PBM_DATA.videos.find((v) => v.id === activeVideoId) : null;
    const filtered =
      selectedVideoTopic === 'all'
        ? PBM_DATA.videos
        : PBM_DATA.videos.filter((v) => v.topicId === selectedVideoTopic);

    const topicTabs = [
      ...PBM_DATA.topics.map((t, i) => ({
        id: t.id,
        num: i + 1,
        label: `${t.shortTitle} (${PBM_DATA.videos.filter((v) => v.topicId === t.id).length})`
      })),
      { id: 'all', num: '★', label: `Semua (${PBM_DATA.videos.length})` }
    ];

    root.innerHTML = `
      <div class="page-header" style="margin-bottom:10px;">
        <div class="title-banner" style="font-size:34px;padding:8px 34px;">VIDEO PEMBELAJARAN</div>
      </div>

      <div class="video-shell">
        <div class="topic-tabs" style="grid-template-columns:repeat(5, 1fr);">
          ${topicTabs
            .map(
              (t) => `
              <button class="topic-tab ${selectedVideoTopic === t.id ? 'is-active' : ''}" data-vtopic="${t.id}" type="button" style="font-size:14px;padding:8px 10px;">
                <span class="topic-tab-num">${t.num}</span>
                <span>${t.label}</span>
              </button>
            `
            )
            .join('')}
        </div>

        ${
          activeVideo
            ? `
            <div class="wood-panel" style="flex:1;display:flex;flex-direction:column;gap:12px;min-height:0;padding:18px 24px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <div>
                  <span style="font-size:13px;font-weight:800;color:var(--sky-dark);text-transform:uppercase;">${activeVideo.topicLabel}</span>
                  <h3 style="font-family:var(--font-display);font-size:26px;margin:2px 0 0;color:var(--wood-dark);">${activeVideo.title}</h3>
                </div>
                <button id="btn-close-video" class="btn-green" type="button" style="font-size:16px;padding:8px 18px;">
                  ${PBM_ICONS.back(16)} Kembali ke Daftar Video
                </button>
              </div>

              <div class="video-player-layout">
                <div style="display:flex;flex-direction:column;gap:10px;">
                  <div class="video-embed-frame">
                    <iframe
                      src="https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0"
                      title="${esc(activeVideo.title)}"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen>
                    </iframe>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--yellow-soft);border:2px solid var(--yellow-gold);border-radius:14px;padding:8px 14px;">
                    <span style="font-size:14px;font-weight:700;color:var(--wood-dark);">
                      Jika video tidak dapat diputar di dalam layar (misalnya diblokir jaringan/browser), silakan buka langsung melalui YouTube:
                    </span>
                    <a href="${activeVideo.url}" target="_blank" rel="noopener noreferrer" class="btn-wood" style="font-size:15px;padding:7px 16px;text-decoration:none;flex-shrink:0;">
                      Buka di YouTube
                    </a>
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:8px;overflow-y:auto;padding-right:4px;">
                  <div style="font-family:var(--font-display);font-size:19px;color:var(--wood-dark);">Video dalam Topik Ini:</div>
                  ${filtered
                    .map(
                      (v) => `
                      <button class="number-card ${v.id === activeVideo.id ? 'is-active' : ''}" data-play-vid="${v.id}" type="button" style="text-align:left;">
                        <div>
                          <div style="font-weight:800;font-size:16px;color:var(--ink-dark);">${v.title}</div>
                          <div style="font-size:13px;color:var(--ink-muted);font-weight:700;">${v.topicLabel}</div>
                        </div>
                        <span class="btn-wood" style="padding:6px 12px;font-size:13px;">Putar</span>
                      </button>
                    `
                    )
                    .join('')}
                </div>
              </div>
            </div>
          `
            : `
            <div class="wood-panel" style="flex:1;display:flex;flex-direction:column;min-height:0;padding:16px 22px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:12px;">
                <span style="font-size:18px;font-weight:800;color:var(--wood-dark);">
                  Pilih kartu video di bawah ini untuk memutar penjelasan (Total ${filtered.length} video):
                </span>
                <div style="display:flex;align-items:center;gap:10px;background:var(--sky-soft);border:2px solid var(--sky-main);border-radius:16px;padding:4px 12px;flex-shrink:0;">
                  ${PBM_EXPLORERS.renderSingle('girl', 'explain', 54)}
                  <span style="font-size:14px;font-weight:800;color:var(--sky-dark);">Tonton videonya supaya makin paham!</span>
                </div>
              </div>
              <div class="video-grid">
                ${filtered
                  .map(
                    (v) => `
                    <div class="video-card" data-play-vid="${v.id}" role="button" tabindex="0">
                      <div class="video-thumb">
                        <img
                          src="https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg"
                          alt="${esc(v.title)}"
                          onerror="this.style.display='none'"
                        />
                        <div class="video-play-overlay">
                          <div class="video-play-btn">${PBM_ICONS.play(26, '#5c3616')}</div>
                        </div>
                      </div>
                      <div class="video-card-body">
                        <span style="font-size:12px;font-weight:800;color:var(--sky-dark);">${v.topicLabel}</span>
                        <div style="font-family:var(--font-display);font-size:18px;color:var(--wood-dark);line-height:1.25;">${v.title}</div>
                      </div>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            </div>
          `
        }
      </div>
    `;

    root.querySelectorAll('[data-vtopic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        selectedVideoTopic = btn.getAttribute('data-vtopic');
        activeVideoId = null;
        renderVideo(root, nav);
      });
    });

    root.querySelectorAll('[data-play-vid]').forEach((card) => {
      const openVid = () => {
        PBM_AUDIO.playClick();
        activeVideoId = card.getAttribute('data-play-vid');
        renderVideo(root, nav);
      };
      card.addEventListener('click', openVid);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openVid();
        }
      });
    });

    const closeBtn = document.getElementById('btn-close-video');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        activeVideoId = null;
        renderVideo(root, nav);
      });
    }
  }

  /* ------------------------------------------------------------------------
     SCENE 9: HUB KUIS DAN GAME EDUKASI
     ------------------------------------------------------------------------ */
  function renderQuizHub(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();

    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">KUIS DAN GAME EDUKASI</div>
      </div>

      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;">
        <div style="display:flex;align-items:center;gap:16px;">
          ${PBM_EXPLORERS.renderSingle('girl', 'explain', 135)}
          <div class="bimo-bubble" style="max-width:460px;margin:0;">
            Ayo uji kemampuanmu lewat <strong>Kuis Tantangan Matematika</strong> atau bermain peran di <strong>Game Toko Petualangan</strong>!
          </div>
          ${PBM_EXPLORERS.renderSingle('boy', 'cheer', 135)}
        </div>
        <div class="hub-cards-3">
          <div class="hub-card">
            <div class="menu-card-icon" style="width:88px;height:88px;">${PBM_ICONS.quiz(56)}</div>
            <h3 style="font-family:var(--font-display);font-size:27px;margin:0;color:var(--wood-dark);">1. Kuis Tantangan Matematika</h3>
            <p style="font-size:17px;font-weight:700;margin:0;line-height:1.45;">
              Uji pemahamanmu dengan 10 soal interaktif: Pilihan Ganda, Pilihan Lebih dari Satu, dan Benar/Salah!
            </p>
            <button id="btn-start-quiz" class="btn-wood" type="button" style="margin-top:auto;">
              ${PBM_ICONS.play(22)} Mulai Kuis
            </button>
          </div>

          <div class="hub-card">
            <div class="menu-card-icon" style="width:88px;height:88px;">${PBM_ICONS.basket(56)}</div>
            <h3 style="font-family:var(--font-display);font-size:27px;margin:0;color:var(--green-dark);">2. Game Toko Petualangan</h3>
            <p style="font-size:17px;font-weight:700;margin:0;line-height:1.45;">
              Bermain peran berbelanja! Pilih barang, masukkan keranjang, hitung total, dan cek uang kembalian!
            </p>
            <button id="btn-start-game" class="btn-green" type="button" style="margin-top:auto;">
              ${PBM_ICONS.play(22)} Mainkan Game
            </button>
          </div>

          <div class="hub-card">
            <div class="menu-card-icon" style="width:88px;height:88px;">${PBM_ICONS.medal(58)}</div>
            <h3 style="font-family:var(--font-display);font-size:27px;margin:0;color:var(--sky-dark);">3. Papan Skor Kuis</h3>
            <p style="font-size:17px;font-weight:700;margin:0;line-height:1.45;">
              ${
                st.quiz.submitted
                  ? `Skor terakhirmu: <strong style="font-size:22px;color:var(--green-dark);">${st.quiz.score}</strong> (${st.quiz.correctCount} benar dari 10 soal).`
                  : 'Selesaikan 10 soal kuis untuk membuka papan penghargaan dan umpan balik!'
              }
            </p>
            <button id="btn-view-score" class="btn-wood" type="button" style="margin-top:auto;" ${st.quiz.submitted ? '' : 'disabled'}>
              Lihat Skor
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-start-quiz').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      if (st.quiz.submitted) PBM_STATE.resetQuiz();
      nav.go('quiz');
    });
    document.getElementById('btn-start-game').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('game');
    });
    document.getElementById('btn-view-score').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('score');
    });
  }

  /* ------------------------------------------------------------------------
     HALAMAN KUIS INTERAKTIF (10 SOAL WAJIB)
     ------------------------------------------------------------------------ */
  let multiDraft = [];

  function renderQuiz(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();
    const questions = PBM_DATA.quizQuestions;
    const idx = Math.min(st.quiz.currentIndex || 0, questions.length - 1);
    const q = questions[idx];
    const saved = st.quiz.answers[q.id];
    const answered = Boolean(saved);

    if (!answered && q.type === 'multi' && !Array.isArray(multiDraft)) {
      multiDraft = [];
    }

    const progressPct = Math.round(((idx + (answered ? 1 : 0)) / questions.length) * 100);

    let boyPose = 'think';
    let bimoBubble = 'Jangan terburu-buru ya, baca soal dengan teliti. Kamu pasti bisa!';
    if (answered) {
      boyPose = saved.isCorrect ? 'cheer' : 'think';
      bimoBubble = saved.isCorrect
        ? 'Hebat! Jawabanmu tepat sekali!'
        : 'Jangan menyerah, perhatikan pembahasannya ya!';
    }

    root.innerHTML = `
      <div class="page-header" style="margin-bottom:10px;">
        <div class="title-banner" style="font-size:34px;padding:8px 34px;">TANTANGAN MATEMATIKA</div>
      </div>

      <div class="quiz-layout">
        <div class="wood-panel" style="display:flex;flex-direction:column;gap:14px;max-height:680px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;">
            <span style="font-family:var(--font-display);font-size:22px;color:var(--wood-dark);">
              Soal ${idx + 1} dari ${questions.length}
            </span>
            <span style="background:var(--sky-soft);border:2px solid var(--sky-main);color:var(--sky-dark);padding:4px 14px;border-radius:999px;font-weight:800;font-size:15px;">
              ${q.type === 'multi' ? 'Pilihan Lebih dari Satu' : q.type === 'boolean' ? 'Benar atau Salah' : 'Pilihan Ganda'}
            </span>
          </div>

          <div class="quiz-progress-track">
            <div class="quiz-progress-fill" style="width:${progressPct}%;"></div>
          </div>

          <div class="info-box" style="margin:0;">
            <p style="font-size:22px;font-weight:800;margin:0;line-height:1.4;color:var(--ink-dark);">
              ${q.question}
            </p>
            ${
              q.type === 'multi' && !answered
                ? `<div style="margin-top:6px;font-size:15px;font-weight:800;color:var(--sky-dark);">Pilih semua jawaban yang benar, lalu klik tombol Periksa Jawaban!</div>`
                : ''
            }
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;overflow-y:auto;padding-right:4px;">
            ${q.options
              .map((opt) => {
                let cls = '';
                if (!answered && q.type === 'multi' && multiDraft.includes(opt.key)) {
                  cls = 'is-selected';
                }
                if (answered) {
                  const isCorrectOpt = Array.isArray(q.answer)
                    ? q.answer.includes(opt.key)
                    : q.answer === opt.key;
                  const wasPicked = Array.isArray(saved.selected)
                    ? saved.selected.includes(opt.key)
                    : saved.selected === opt.key;

                  if (isCorrectOpt) cls = 'is-correct';
                  else if (wasPicked && !isCorrectOpt) cls = 'is-wrong';
                }
                return `
                  <button class="btn-answer-card ${cls}" data-q-opt="${opt.key}" type="button" ${answered ? 'disabled' : ''}>
                    <span class="answer-letter">${opt.key === 'BENAR' ? '✓' : opt.key === 'SALAH' ? '✕' : opt.key}</span>
                    <span>${opt.text}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            !answered && q.type === 'multi'
              ? `
              <div style="display:flex;justify-content:flex-end;">
                <button id="btn-submit-multi" class="btn-wood" type="button" ${multiDraft.length === 0 ? 'disabled' : ''}>
                  Periksa Jawaban
                </button>
              </div>
            `
              : ''
          }

          ${
            answered
              ? `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;background:${saved.isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)'};border:3px solid ${saved.isCorrect ? 'var(--success-main)' : 'var(--danger-main)'};border-radius:16px;padding:12px 18px;">
                <div style="font-size:16px;font-weight:700;line-height:1.4;">
                  <strong style="font-size:19px;color:${saved.isCorrect ? 'var(--success-main)' : 'var(--danger-main)'};">
                    ${saved.isCorrect ? 'Benar! Hore!' : 'Kurang tepat.'}
                  </strong>
                  ${q.explanation}
                </div>
                <button id="btn-quiz-next" class="btn-wood" type="button" style="flex-shrink:0;font-size:19px;padding:10px 22px;">
                  ${idx === questions.length - 1 ? 'Lihat Skor' : 'Soal Berikutnya'} ${PBM_ICONS.next(18)}
                </button>
              </div>
            `
              : ''
          }
        </div>

        <div>
          ${PBM_EXPLORERS.render({
            character: 'boy',
            pose: boyPose,
            height: 295,
            compact: true,
            bubble: bimoBubble
          })}
        </div>
      </div>
    `;

    if (!answered) {
      root.querySelectorAll('[data-q-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-q-opt');
          if (q.type === 'multi') {
            PBM_AUDIO.playClick();
            if (multiDraft.includes(val)) {
              multiDraft = multiDraft.filter((x) => x !== val);
            } else {
              multiDraft = [...multiDraft, val];
            }
            renderQuiz(root, nav);
          } else {
            const isCorrect = val === q.answer;
            if (isCorrect) PBM_AUDIO.playCorrect();
            else PBM_AUDIO.playWrong();
            PBM_STATE.saveQuizAnswer(q.id, val, isCorrect);
            renderQuiz(root, nav);
          }
        });
      });

      const subMulti = document.getElementById('btn-submit-multi');
      if (subMulti) {
        subMulti.addEventListener('click', () => {
          const picked = [...multiDraft].sort();
          const expected = [...q.answer].sort();
          const isCorrect =
            picked.length === expected.length && picked.every((v, i) => v === expected[i]);
          if (isCorrect) PBM_AUDIO.playCorrect();
          else PBM_AUDIO.playWrong();
          PBM_STATE.saveQuizAnswer(q.id, picked, isCorrect);
          multiDraft = [];
          renderQuiz(root, nav);
        });
      }
    } else {
      document.getElementById('btn-quiz-next').addEventListener('click', () => {
        PBM_AUDIO.playClick();
        if (idx < questions.length - 1) {
          multiDraft = [];
          PBM_STATE.setQuizIndex(idx + 1);
          renderQuiz(root, nav);
        } else {
          PBM_STATE.finalizeQuiz(questions);
          PBM_AUDIO.playFanfare();
          nav.go('score');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     SCENE 10: HALAMAN SKOR DAN UMPAN BALIK
     ------------------------------------------------------------------------ */
  function renderScore(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();
    const { score, correctCount, wrongCount } = st.quiz;
    const sName = st.student.name || 'Petualang';

    let msg = 'Jangan menyerah! Ayo pelajari kembali materinya!';
    let pose = 'cheer';
    if (score >= 80) {
      msg = 'Hebat! Kamu berhasil menyelesaikan tantangan!';
      pose = 'celebrate';
    } else if (score >= 50) {
      msg = 'Bagus! Terus berlatih agar semakin pintar!';
      pose = 'point';
    }

    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">PAPAN PENGHARGAAN SKOR</div>
      </div>

      <div class="two-col-stage" style="justify-items:center;">
        <div class="wood-panel score-board">
          <div style="font-size:21px;font-weight:800;color:var(--wood-dark);">
            Peserta Didik: <span style="color:var(--sky-dark);">${esc(sName)}</span> (${esc(st.student.className || 'Kelas V')})
          </div>

          <div class="score-circle">
            <span style="font-weight:800;font-size:15px;color:var(--wood-dark);">SKOR AKHIR</span>
            <div class="score-big-num">${score}</div>
          </div>

          <div style="display:flex;gap:18px;justify-content:center;width:100%;">
            <div style="flex:1;background:var(--success-soft);border:3px solid var(--success-main);border-radius:18px;padding:12px;">
              <div style="font-weight:800;font-size:15px;color:var(--success-main);">Jawaban Benar</div>
              <div style="font-family:var(--font-display);font-size:34px;color:var(--success-main);">${correctCount}</div>
            </div>
            <div style="flex:1;background:var(--danger-soft);border:3px solid var(--danger-main);border-radius:18px;padding:12px;">
              <div style="font-weight:800;font-size:15px;color:var(--danger-main);">Jawaban Salah</div>
              <div style="font-family:var(--font-display);font-size:34px;color:var(--danger-main);">${wrongCount}</div>
            </div>
          </div>

          <div class="info-box info-box-yellow" style="margin:0;width:100%;font-size:21px;font-weight:800;color:var(--wood-dark);">
            "${msg}"
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-top:4px;">
            <button id="btn-retry-quiz" class="btn-green" type="button">
              ULANGI KUIS
            </button>
            <button id="btn-score-menu" class="btn-wood" type="button">
              MENU UTAMA
            </button>
            <button id="btn-score-finish" class="btn-wood" type="button" style="background:linear-gradient(180deg,#38a3e8 0%,#1d7ec2 100%);border-color:#d0ebff;">
              SELESAI BELAJAR
            </button>
          </div>
        </div>

        <div>
          ${PBM_EXPLORERS.render({
            character: 'both',
            girlPose: score >= 80 ? 'celebrate' : 'explain',
            boyPose: score >= 50 ? 'cheer' : 'think',
            height: 235,
            compact: true,
            bubble: msg
          })}
        </div>
      </div>
    `;

    document.getElementById('btn-retry-quiz').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_STATE.resetQuiz();
      multiDraft = [];
      nav.go('quiz');
    });
    document.getElementById('btn-score-menu').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('menu');
    });
    document.getElementById('btn-score-finish').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('finish');
    });
  }

  /* ------------------------------------------------------------------------
     GAME EDUKASI: TOKO PETUALANGAN BERBELANJA (3 KOLOM)
     ------------------------------------------------------------------------ */
  let gameMissionIdx = 0;
  let cart = {}; // { [itemId]: qty }
  let totalCalculated = false;
  let paidAmount = 0;
  let checkFeedback = null;

  function renderGame(root) {
    root.classList.remove('is-fullbleed');
    PBM_STATE.markSection('game');

    const mission = PBM_DATA.shopMissions[gameMissionIdx];
    const cartEntries = Object.entries(cart).filter(([, q]) => q > 0);
    const totalPrice = cartEntries.reduce((acc, [id, q]) => {
      const item = PBM_DATA.shopItems.find((i) => i.id === id);
      return acc + (item ? item.price * q : 0);
    }, 0);

    root.innerHTML = `
      <div class="page-header" style="margin-bottom:8px;">
        <div class="title-banner" style="font-size:32px;padding:7px 32px;">GAME EDUKASI: TOKO PETUALANGAN</div>
      </div>

      <!-- Pemilih Misi & Pemandu Toko -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--cream-main);border:3px solid var(--wood-main);border-radius:18px;padding:6px 14px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${PBM_EXPLORERS.renderSingle('girl', checkFeedback && checkFeedback.ok ? 'celebrate' : 'welcome', 68)}
          <div style="font-size:15px;font-weight:800;color:var(--wood-dark);">
            <span style="color:var(--green-dark);">${mission.title}:</span> ${mission.desc}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          ${PBM_DATA.shopMissions
            .map(
              (m, i) => `
              <button class="${i === gameMissionIdx ? 'btn-wood' : 'btn-green'}" data-mission="${i}" type="button" style="font-size:14px;padding:6px 12px;">
                ${i < 3 ? 'Misi ' + (i + 1) : 'Bebas'}
              </button>
            `
            )
            .join('')}
          ${PBM_EXPLORERS.renderSingle('boy', checkFeedback && checkFeedback.ok ? 'cheer' : 'think', 68)}
        </div>
      </div>

      <div class="game-layout">
        <!-- KIRI: Daftar Barang Toko -->
        <div class="wood-panel game-col">
          <h3 style="font-family:var(--font-display);font-size:22px;margin:0 0 10px;color:var(--wood-dark);">
            Rak Barang Toko
          </h3>
          <div class="game-scroll">
            <div class="shop-items-grid">
              ${PBM_DATA.shopItems
                .map(
                  (item) => `
                  <div class="shop-item-card">
                    ${PBM_ICONS.shopItemSvg(item.icon, 48)}
                    <div style="font-weight:800;font-size:15px;color:var(--ink-dark);">${item.name}</div>
                    <div style="font-family:var(--font-display);font-size:18px;color:var(--green-dark);">${PBM_ICONS.formatRp(item.price)}</div>
                    <button class="btn-green" data-add-item="${item.id}" type="button" style="font-size:13px;padding:6px 12px;width:100%;">
                      + Tambahkan ke Keranjang
                    </button>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        <!-- TENGAH: Keranjang Belanja -->
        <div class="wood-panel game-col">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <h3 style="font-family:var(--font-display);font-size:22px;margin:0;color:var(--wood-dark);">
              Keranjang Belanja
            </h3>
            <button id="btn-clear-cart" class="btn-green" type="button" style="font-size:13px;padding:5px 12px;">Kosongkan</button>
          </div>
          <div class="game-scroll">
            ${
              cartEntries.length === 0
                ? `
                <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;color:var(--ink-muted);padding:20px;">
                  ${PBM_ICONS.basket(84)}
                  <div style="font-weight:800;font-size:17px;">Keranjang masih kosong! Pilih barang dari rak di sebelah kiri.</div>
                </div>
              `
                : `
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${cartEntries
                    .map(([id, qty]) => {
                      const item = PBM_DATA.shopItems.find((i) => i.id === id);
                      return `
                        <div style="background:#fff;border:2.5px solid var(--cream-border);border-radius:14px;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                          <div style="display:flex;align-items:center;gap:8px;">
                            ${PBM_ICONS.shopItemSvg(item.icon, 36)}
                            <div>
                              <div style="font-weight:800;font-size:15px;">${item.name}</div>
                              <div style="font-size:13px;color:var(--ink-muted);font-weight:700;">${qty} × ${PBM_ICONS.formatRp(item.price)} = <strong>${PBM_ICONS.formatRp(qty * item.price)}</strong></div>
                            </div>
                          </div>
                          <button class="btn-wood" data-rem-item="${id}" type="button" style="font-size:13px;padding:5px 10px;">
                            Kurangi Barang
                          </button>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `
            }
          </div>
        </div>

        <!-- KANAN: Total Belanja & Periksa Uang -->
        <div class="wood-panel game-col" style="gap:10px;">
          <h3 style="font-family:var(--font-display);font-size:22px;margin:0;color:var(--wood-dark);">
            Kasir &amp; Pembayaran
          </h3>

          <div style="background:#fff;border:3px solid var(--sky-main);border-radius:16px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:14px;font-weight:800;color:var(--ink-muted);">Total Belanja</div>
              <div style="font-family:var(--font-display);font-size:28px;color:var(--sky-dark);">
                ${totalCalculated ? PBM_ICONS.formatRp(totalPrice) : 'Klik Hitung Total'}
              </div>
            </div>
            <button id="btn-calc-total" class="btn-wood" type="button" style="font-size:15px;padding:8px 14px;" ${cartEntries.length === 0 ? 'disabled' : ''}>
              Hitung Total
            </button>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-weight:800;font-size:15px;">Pilih Uang Bayar: <strong style="color:var(--green-dark);">${PBM_ICONS.formatRp(paidAmount)}</strong></span>
              <button id="btn-reset-paid" class="btn-green" type="button" style="font-size:12px;padding:4px 10px;">Reset Uang</button>
            </div>
            <div class="money-grid">
              ${PBM_DATA.moneyDenominations
                .map(
                  (m) => `
                  <button class="money-bill-btn" data-pay-money="${m.value}" type="button">
                    ${PBM_ICONS.rupiahNoteSvg(m.label, m.color, 84)}
                    <span>+ ${m.label}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <button id="btn-check-money" class="btn-green" type="button" style="width:100%;font-size:19px;padding:10px;" ${cartEntries.length === 0 ? 'disabled' : ''}>
            Periksa Uang
          </button>

          ${
            checkFeedback
              ? `
              <div style="background:${checkFeedback.ok ? 'var(--success-soft)' : 'var(--danger-soft)'};border:2.5px solid ${checkFeedback.ok ? 'var(--success-main)' : 'var(--danger-main)'};border-radius:14px;padding:10px 12px;font-size:14px;font-weight:800;line-height:1.4;">
                ${checkFeedback.message}
              </div>
            `
              : ''
          }
        </div>
      </div>
    `;

    root.querySelectorAll('[data-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        gameMissionIdx = Number(btn.getAttribute('data-mission'));
        cart = {};
        totalCalculated = false;
        paidAmount = 0;
        checkFeedback = null;
        renderGame(root);
      });
    });

    root.querySelectorAll('[data-add-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        const id = btn.getAttribute('data-add-item');
        cart[id] = (cart[id] || 0) + 1;
        totalCalculated = false;
        checkFeedback = null;
        renderGame(root);
      });
    });

    root.querySelectorAll('[data-rem-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        const id = btn.getAttribute('data-rem-item');
        if (cart[id] > 0) cart[id] -= 1;
        totalCalculated = false;
        checkFeedback = null;
        renderGame(root);
      });
    });

    document.getElementById('btn-clear-cart').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      cart = {};
      totalCalculated = false;
      checkFeedback = null;
      renderGame(root);
    });

    document.getElementById('btn-calc-total').addEventListener('click', () => {
      PBM_AUDIO.playCoin();
      totalCalculated = true;
      renderGame(root);
    });

    root.querySelectorAll('[data-pay-money]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playCoin();
        paidAmount += Number(btn.getAttribute('data-pay-money'));
        checkFeedback = null;
        renderGame(root);
      });
    });

    document.getElementById('btn-reset-paid').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      paidAmount = 0;
      checkFeedback = null;
      renderGame(root);
    });

    document.getElementById('btn-check-money').addEventListener('click', () => {
      totalCalculated = true;
      const diff = paidAmount - totalPrice;
      const missionMatch = checkMissionCart(mission, cart);

      if (diff >= 0) {
        PBM_AUDIO.playCorrect();
        const changeTxt =
          diff === 0
            ? 'Uangmu PAS tanpa kembalian!'
            : `Kembalianmu adalah ${PBM_ICONS.formatRp(diff)} (${PBM_ICONS.formatRp(paidAmount)} − ${PBM_ICONS.formatRp(totalPrice)}).`;
        const missionNote =
          mission.required && !missionMatch
            ? '<br/>Catatan misi: Periksa kembali daftar barang yang diminta pada misi ini ya!'
            : mission.required && missionMatch
              ? '<br/>Misi selesai dengan sempurna!'
              : '';
        checkFeedback = {
          ok: true,
          message: `Uang cukup! Total belanja ${PBM_ICONS.formatRp(totalPrice)}. ${changeTxt}${missionNote}`
        };
      } else {
        PBM_AUDIO.playWrong();
        const need = Math.abs(diff);
        checkFeedback = {
          ok: false,
          message: `Uang belum cukup! Total belanja ${PBM_ICONS.formatRp(totalPrice)}, uangmu ${PBM_ICONS.formatRp(paidAmount)}. Masih butuh tambahan ${PBM_ICONS.formatRp(need)}.`
        };
      }
      renderGame(root);
    });
  }

  function checkMissionCart(mission, currentCart) {
    if (!mission.required) return true;
    const reqKeys = Object.keys(mission.required);
    const activeKeys = Object.entries(currentCart)
      .filter(([, q]) => q > 0)
      .map(([k]) => k);
    if (activeKeys.length !== reqKeys.length) return false;
    return reqKeys.every((k) => currentCart[k] === mission.required[k]);
  }

  /* ------------------------------------------------------------------------
     SCENE 11: PROFIL PENGEMBANG
     ------------------------------------------------------------------------ */
  function renderProfile(root) {
    root.classList.remove('is-fullbleed');
    root.innerHTML = `
      <div class="page-header" style="margin-bottom:10px;">
        <div class="title-banner">PROFIL PENGEMBANG</div>
      </div>

      <div class="team-wrapper">
        <div class="team-grid">
          ${PBM_DATA.developers
            .map(
              (d) => `
              <div class="team-card">
                <div class="team-photo-frame">
                  <img
                    src="${d.photo}"
                    alt="${esc(d.name)}"
                    onerror="this.outerHTML = window.PBM_ICONS.avatarPlaceholder('${esc(d.name)}')"
                  />
                </div>
                <div>
                  <div style="font-family:var(--font-display);font-size:22px;color:var(--wood-dark);">${esc(d.name)}</div>
                  <div style="font-size:15px;font-weight:800;color:var(--sky-dark);">NIM ${esc(d.nim)}</div>
                  <div style="font-size:14px;font-weight:700;color:var(--ink-muted);margin-top:2px;">${esc(d.role)}</div>
                </div>
              </div>
            `
            )
            .join('')}
        </div>

        <div class="wood-panel" style="padding:14px 28px;text-align:center;max-width:920px;">
          <strong style="font-size:19px;color:var(--wood-dark);">${PBM_DATA.developerOrg}</strong>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     SCENE 12: HALAMAN REFLEKSI (4 PERTANYAAN BERTAHAP)
     ------------------------------------------------------------------------ */
  function renderReflection(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();
    const questions = PBM_DATA.reflectionQuestions;

    if (st.reflection.submitted) {
      root.innerHTML = `
        <div class="page-header">
          <div class="title-banner">YUK, REFLEKSI!</div>
        </div>
        <div class="two-col-stage">
          <div class="wood-panel" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;">
            ${PBM_ICONS.medal(84)}
            <h3 style="font-family:var(--font-display);font-size:30px;margin:0;color:var(--green-dark);">
              Terima Kasih, ${esc(st.student.name || 'Teman')}!
            </h3>
            <p style="font-size:20px;font-weight:700;margin:0;max-width:640px;">
              Jawaban refleksimu sudah tersimpan dengan baik. Kamu hebat karena berani mengenali kemajuan belajarmu sendiri!
            </p>
            <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;">
              <button id="btn-ref-edit" class="btn-green" type="button">Isi Ulang Refleksi</button>
              <button id="btn-ref-finish" class="btn-wood" type="button">Lanjut ke Halaman Selesai ${PBM_ICONS.next(18)}</button>
            </div>
          </div>
          <div>
            ${PBM_EXPLORERS.render({
              character: 'girl',
              pose: 'celebrate',
              height: 295,
              compact: true,
              bubble: 'Wah, refleksimu keren sekali! Yuk lihat halaman penutup petualangan kita!'
            })}
          </div>
        </div>
      `;
      document.getElementById('btn-ref-edit').addEventListener('click', () => {
        PBM_AUDIO.playClick();
        PBM_STATE.resetReflection();
        renderReflection(root, nav);
      });
      document.getElementById('btn-ref-finish').addEventListener('click', () => {
        PBM_AUDIO.playClick();
        nav.go('finish');
      });
      return;
    }

    const step = Math.min(st.reflection.currentStep || 0, questions.length - 1);
    const q = questions[step];
    const saved = st.reflection.answers[q.id] || { choice: '', note: '' };

    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">YUK, REFLEKSI!</div>
      </div>

      <div class="two-col-stage">
        <div class="wood-panel" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-display);font-size:22px;color:var(--wood-dark);">
              Pertanyaan Refleksi ${step + 1} dari ${questions.length}
            </span>
            <div class="step-dots">
              ${questions
                .map((_, i) => `<span class="step-dot ${i === step ? 'is-active' : ''}"></span>`)
                .join('')}
            </div>
          </div>

          <div class="info-box" style="margin:0;">
            <p style="font-size:22px;font-weight:800;margin:0;color:var(--ink-dark);">${q.question}</p>
          </div>

          ${
            q.choices
              ? `
              <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:10px;">
                ${q.choices
                  .map(
                    (c) => `
                    <button class="btn-answer-card ${saved.choice === c ? 'is-selected' : ''}" data-ref-choice="${esc(c)}" type="button" style="justify-content:center;text-align:center;font-size:17px;padding:14px 12px;">
                      <span>${c}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
            `
              : `
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${q.chips
                  .map(
                    (ch) => `
                    <button class="btn-green" data-ref-chip="${esc(ch)}" type="button" style="font-size:15px;padding:7px 14px;">
                      + ${ch}
                    </button>
                  `
                  )
                  .join('')}
              </div>
            `
          }

          <textarea id="ref-note" class="reflection-textarea" placeholder="${esc(q.placeholder)}">${esc(saved.note)}</textarea>

          <div id="ref-err" class="form-error" style="display:none;"></div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <button id="btn-ref-prev" class="btn-green" type="button" ${step === 0 ? 'disabled' : ''}>
              ${PBM_ICONS.back(18)} Sebelumnya
            </button>
            <button id="btn-ref-next" class="btn-wood" type="button">
              ${step === questions.length - 1 ? 'Kirim Refleksi' : 'Pertanyaan Berikutnya'} ${PBM_ICONS.next(18)}
            </button>
          </div>
        </div>

        <div>
          ${PBM_EXPLORERS.render({
            character: 'boy',
            pose: 'think',
            height: 295,
            compact: true,
            bubble: 'Jawablah dengan jujur sesuai pengalaman belajarmu hari ini ya!'
          })}
        </div>
      </div>
    `;

    const noteEl = document.getElementById('ref-note');

    root.querySelectorAll('[data-ref-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        const choice = btn.getAttribute('data-ref-choice');
        PBM_STATE.saveReflectionStep(q.id, { choice, note: noteEl.value });
        renderReflection(root, nav);
      });
    });

    root.querySelectorAll('[data-ref-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        const txt = btn.getAttribute('data-ref-chip');
        noteEl.value = noteEl.value ? `${noteEl.value}, ${txt}` : txt;
        PBM_STATE.saveReflectionStep(q.id, { choice: saved.choice || '', note: noteEl.value });
      });
    });

    document.getElementById('btn-ref-prev').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_STATE.saveReflectionStep(q.id, { choice: saved.choice || '', note: noteEl.value });
      PBM_STATE.setReflectionStep(Math.max(0, step - 1));
      renderReflection(root, nav);
    });

    document.getElementById('btn-ref-next').addEventListener('click', () => {
      const noteVal = noteEl.value.trim();
      const latestChoice = PBM_STATE.get().reflection.answers[q.id]?.choice || saved.choice || '';
      const err = document.getElementById('ref-err');

      if (q.choices && !latestChoice && !noteVal) {
        PBM_AUDIO.playWrong();
        err.style.display = 'block';
        err.textContent = 'Pilih salah satu jawaban terlebih dahulu ya!';
        return;
      }
      if (!q.choices && !noteVal) {
        PBM_AUDIO.playWrong();
        err.style.display = 'block';
        err.textContent = 'Tuliskan jawabanmu atau pilih salah satu topik di atas ya!';
        return;
      }

      PBM_STATE.saveReflectionStep(q.id, { choice: latestChoice, note: noteVal });
      if (step < questions.length - 1) {
        PBM_AUDIO.playClick();
        PBM_STATE.setReflectionStep(step + 1);
        renderReflection(root, nav);
      } else {
        PBM_AUDIO.playCorrect();
        PBM_STATE.submitReflection();
        renderReflection(root, nav);
      }
    });
  }

  /* ------------------------------------------------------------------------
     HALAMAN SELESAI (FLOWCHART: SELESAI)
     ------------------------------------------------------------------------ */
  function renderFinish(root, nav) {
    root.classList.add('is-fullbleed');
    const st = PBM_STATE.get();
    const sName = st.student.name || 'Petualang Hebat';

    root.innerHTML = `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;">
        <h1 class="hero-main-title" style="font-size:56px;">
          SELAMAT!<br/>PETUALANGAN BELAJARMU TELAH SELESAI!
        </h1>

        <div class="wood-panel" style="display:flex;align-items:center;gap:32px;max-width:960px;text-align:left;">
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            ${PBM_ICONS.medal(100)}
            <div style="font-size:28px;letter-spacing:4px;">⭐⭐⭐</div>
          </div>

          <div style="flex:1;display:flex;flex-direction:column;gap:10px;">
            <div style="font-family:var(--font-display);font-size:28px;color:var(--wood-dark);">
              Lencana Petualang untuk ${esc(sName)} (${esc(st.student.className || 'Kelas V')})
            </div>
            <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:10px;">
              <div class="info-box" style="margin:0;padding:10px;text-align:center;">
                <div style="font-size:13px;font-weight:800;color:var(--ink-muted);">Topik Materi</div>
                <div style="font-family:var(--font-display);font-size:24px;color:var(--sky-dark);">${st.visitedTopics.length}/4</div>
              </div>
              <div class="info-box info-box-yellow" style="margin:0;padding:10px;text-align:center;">
                <div style="font-size:13px;font-weight:800;color:var(--ink-muted);">Skor Kuis</div>
                <div style="font-family:var(--font-display);font-size:24px;color:var(--wood-dark);">${st.quiz.submitted ? st.quiz.score : '-'}</div>
              </div>
              <div class="info-box info-box-green" style="margin:0;padding:10px;text-align:center;">
                <div style="font-size:13px;font-weight:800;color:var(--ink-muted);">Refleksi</div>
                <div style="font-family:var(--font-display);font-size:24px;color:var(--green-dark);">${st.reflection.submitted ? 'Selesai' : 'Belum'}</div>
              </div>
            </div>

            <div style="display:flex;gap:14px;margin-top:6px;flex-wrap:wrap;">
              <button id="btn-finish-menu" class="btn-wood" type="button">
                KEMBALI KE MENU UTAMA
              </button>
              <button id="btn-finish-restart" class="btn-green" type="button">
                MULAI KEMBALI
              </button>
            </div>
          </div>

          <div>
            ${PBM_EXPLORERS.render({
              character: 'both',
              girlPose: 'celebrate',
              boyPose: 'cheer',
              height: 230,
              compact: true
            })}
          </div>
        </div>
      </div>
    `;

    PBM_AUDIO.playFanfare();

    document.getElementById('btn-finish-menu').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('menu');
    });
    document.getElementById('btn-finish-restart').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_STATE.resetAll();
      multiDraft = [];
      nav.go('title');
    });
  }

  window.PBM_PAGES_ACTIVITIES = {
    renderVideo,
    renderQuizHub,
    renderQuiz,
    renderScore,
    renderGame,
    renderProfile,
    renderReflection,
    renderFinish
  };
})();
