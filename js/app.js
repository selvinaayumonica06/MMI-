/* ==========================================================================
   CONTROLLER UTAMA & ROUTER FLOWCHART — PETUALANGAN BELAJAR MATEMATIKA
   Menghubungkan alur navigasi, tombol Back/Next/Home konsisten, dan skala 16:9.
   ========================================================================== */

(function () {
  const {
    PBM_STATE,
    PBM_AUDIO,
    PBM_ICONS,
    PBM_PAGES_INTRO,
    PBM_PAGES_MATERIAL,
    PBM_PAGES_ACTIVITIES
  } = window;

  let currentScreen = 'loading';
  let historyStack = [];

  /* Peta alur sekuensial sesuai Flowchart:
     Pendahuluan <-> Tujuan Pembelajaran <-> Materi <-> Kuis <-> Video <-> Profil <-> Refleksi <-> Selesai */
  const flowNeighbors = {
    identity: { back: 'title', next: null, hideHome: true },
    menu: { back: 'identity', next: null, hideHome: true },
    intro: { back: 'menu', next: 'objectives' },
    objectives: { back: 'intro', next: 'materi-pemantik' },
    'materi-pemantik': { back: 'objectives', next: 'material' },
    material: { back: 'materi-pemantik', next: 'quiz-hub' },
    'quiz-hub': { back: 'material', next: 'video' },
    quiz: { back: 'quiz-hub', next: null },
    score: { back: 'quiz-hub', next: 'video' },
    game: { back: 'quiz-hub', next: 'video' },
    video: { back: 'quiz-hub', next: 'profile' },
    profile: { back: 'video', next: 'reflection' },
    reflection: { back: 'profile', next: 'finish' },
    finish: { back: 'menu', next: null, hideHome: true }
  };

  function updateStageScale() {
    const stage = document.getElementById('app-stage');
    if (!stage) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 900 && vh > vw) {
      stage.classList.add('is-fluid-mobile');
      stage.style.transform = 'none';
      return;
    }
    stage.classList.remove('is-fluid-mobile');
    const scale = Math.min(vw / 1600, vh / 900);
    stage.style.transform = `scale(${scale})`;
  }

  function renderGlobalChrome() {
    const chrome = document.getElementById('global-chrome');
    if (!chrome) return;

    const st = PBM_STATE.get();
    const cfg = flowNeighbors[currentScreen] || {};
    const showChrome = currentScreen !== 'loading';
    if (!showChrome) {
      chrome.innerHTML = '';
      return;
    }

    const showStudent = st.student.name && currentScreen !== 'title' && currentScreen !== 'identity';
    const showHome = currentScreen !== 'title' && !cfg.hideHome;
    const showBack = Boolean(cfg.back);
    const showNext = Boolean(cfg.next);

    chrome.innerHTML = `
      <div class="chrome-top-left">
        ${
          showStudent
            ? `<div class="student-badge" title="Identitas Siswa">
                <span>🎒 ${PBM_PAGES_INTRO.escapeHtml(st.student.name)} • ${PBM_PAGES_INTRO.escapeHtml(st.student.className)}</span>
              </div>`
            : ''
        }
      </div>

      <div class="chrome-top-right">
        <button id="btn-global-audio" class="btn-nav btn-nav-circle btn-nav-audio ${st.audioMuted ? 'is-muted' : ''}" type="button" title="${st.audioMuted ? 'Nyalakan Suara' : 'Matikan Suara'}" aria-label="Pengaturan Suara">
          ${st.audioMuted ? PBM_ICONS.audioOff(24) : PBM_ICONS.audioOn(24)}
        </button>
        ${
          showHome
            ? `<button id="btn-global-home" class="btn-nav" type="button" title="Kembali ke Menu Utama">
                ${PBM_ICONS.home(22)}
                <span>Home</span>
              </button>`
            : ''
        }
      </div>

      ${
        showBack
          ? `<div class="chrome-bottom-left">
              <button id="btn-global-back" class="btn-nav" type="button">
                ${PBM_ICONS.back(20)}
                <span>Back</span>
              </button>
            </div>`
          : ''
      }

      ${
        showNext
          ? `<div class="chrome-bottom-right">
              <button id="btn-global-next" class="btn-nav" type="button">
                <span>Next</span>
                ${PBM_ICONS.next(20)}
              </button>
            </div>`
          : ''
      }
    `;

    document.getElementById('btn-global-audio').addEventListener('click', () => {
      const muted = PBM_STATE.toggleMute();
      if (muted) PBM_AUDIO.stopNarration();
      else PBM_AUDIO.playClick();
      renderGlobalChrome();
    });

    const homeBtn = document.getElementById('btn-global-home');
    if (homeBtn) {
      homeBtn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        go('menu');
      });
    }

    const backBtn = document.getElementById('btn-global-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        go(cfg.back);
      });
    }

    const nextBtn = document.getElementById('btn-global-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        go(cfg.next);
      });
    }
  }

  function go(screen, params) {
    PBM_AUDIO.stopNarration();
    if (currentScreen && currentScreen !== screen) {
      historyStack.push(currentScreen);
    }
    currentScreen = screen;
    const root = document.getElementById('screen-root');
    if (!root) return;

    const nav = {
      go,
      getCurrentScreen: () => currentScreen
    };

    switch (screen) {
      case 'loading':
        PBM_PAGES_INTRO.renderLoading(root, nav);
        break;
      case 'title':
        PBM_PAGES_INTRO.renderTitle(root, nav);
        break;
      case 'identity':
        PBM_PAGES_INTRO.renderIdentity(root, nav);
        break;
      case 'menu':
        PBM_PAGES_INTRO.renderMenu(root, nav);
        break;
      case 'intro':
        PBM_PAGES_INTRO.renderIntro(root, nav);
        break;
      case 'objectives':
        PBM_PAGES_INTRO.renderObjectives(root, nav);
        break;
      case 'materi-pemantik':
        PBM_PAGES_MATERIAL.renderPemantik(root, nav);
        break;
      case 'material':
        PBM_PAGES_MATERIAL.renderMaterial(root, nav, params);
        break;
      case 'video':
        PBM_PAGES_ACTIVITIES.renderVideo(root, nav, params);
        break;
      case 'quiz-hub':
        PBM_PAGES_ACTIVITIES.renderQuizHub(root, nav);
        break;
      case 'quiz':
        PBM_PAGES_ACTIVITIES.renderQuiz(root, nav);
        break;
      case 'score':
        PBM_PAGES_ACTIVITIES.renderScore(root, nav);
        break;
      case 'game':
        PBM_PAGES_ACTIVITIES.renderGame(root, nav);
        break;
      case 'profile':
        PBM_PAGES_ACTIVITIES.renderProfile(root, nav);
        break;
      case 'reflection':
        PBM_PAGES_ACTIVITIES.renderReflection(root, nav);
        break;
      case 'finish':
        PBM_PAGES_ACTIVITIES.renderFinish(root, nav);
        break;
      default:
        PBM_PAGES_INTRO.renderTitle(root, nav);
    }

    renderGlobalChrome();
  }

  window.addEventListener('resize', updateStageScale);
  window.addEventListener('DOMContentLoaded', () => {
    updateStageScale();
    go('loading');
  });
})();
