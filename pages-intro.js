/* ==========================================================================
   HALAMAN AWAL: LOADING, JUDUL, IDENTITAS, MENU UTAMA, PENDAHULUAN, TUJUAN
   ========================================================================== */

(function () {
  const { PBM_DATA, PBM_STATE, PBM_AUDIO, PBM_ICONS, PBM_BIMO } = window;

  function renderLoading(root, nav) {
    root.classList.add('is-fullbleed');
    root.innerHTML = `
      <div class="loading-screen">
        ${PBM_EXPLORERS.render({
      character: 'both',
      girlPose: 'welcome',
      boyPose: 'cheer',
      height: 230,
      bubble: 'Sebentar ya, kami sedang menyiapkan petualangan belajar untukmu!'
    })}
        <div class="wood-panel loading-box">
          <h2 style="font-family:var(--font-display);font-size:32px;margin:0 0 14px;color:var(--wood-dark);">
            PETUALANGAN BELAJAR MATEMATIKA
          </h2>
          <div class="loading-bar-track">
            <div id="loading-fill" class="loading-bar-fill"></div>
          </div>
          <p id="loading-pct" style="margin:10px 0 14px;font-weight:800;font-size:18px;color:var(--ink-muted);">
            Memuat petualangan... 0%
          </p>
          <button id="btn-skip-loading" class="btn-green" type="button">
            Lanjut Sekarang ${PBM_ICONS.next(18)}
          </button>
        </div>
      </div>
    `;

    const fill = document.getElementById('loading-fill');
    const pctText = document.getElementById('loading-pct');
    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + 20);
      if (fill) fill.style.width = pct + '%';
      if (pctText) pctText.textContent = `Memuat petualangan... ${pct}%`;
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          if (nav.getCurrentScreen() === 'loading') nav.go('title');
        }, 250);
      }
    }, 220);

    document.getElementById('btn-skip-loading').addEventListener('click', () => {
      clearInterval(timer);
      PBM_AUDIO.playClick();
      nav.go('title');
    });
  }

  function renderTitle(root, nav) {
    root.classList.add('is-fullbleed');
    root.innerHTML = `
      <div class="title-screen">
        <div class="page-header" style="margin-bottom:0;">
          <h1 class="hero-main-title">PETUALANGAN BELAJAR<br/>MATEMATIKA</h1>
          <div class="hero-subtitle-pill">
            ${PBM_ICONS.book(26)}
            <span>Kelas V SD • Bilangan Cacah sampai 100.000</span>
          </div>
        </div>

        <div class="title-center-cta">
          <button id="btn-ayo-belajar" class="btn-wood btn-wood-lg" type="button">
            ${PBM_ICONS.play(32)}
            <span>AYO BELAJAR</span>
          </button>
          <button id="btn-dengar-sambutan" class="btn-green" type="button" style="font-size:18px;padding:10px 20px;">
            ${PBM_ICONS.audioOn(20)}
            <span>Dengar Sambutan Pemandu</span>
          </button>
        </div>

        <div class="title-explorer-left">
          ${PBM_EXPLORERS.render({
      character: 'girl',
      pose: 'welcome',
      height: 335,
      bubble: 'Halo, teman-teman! Ayo kita mulai petualangan belajar!'
    })}
        </div>

        <div class="title-explorer-right">
          ${PBM_EXPLORERS.render({
      character: 'boy',
      pose: 'welcome',
      height: 325,
      bubble: 'Yuk bertualang bersama sambil belajar Matematika!'
    })}
        </div>
      </div>
    `;

    document.getElementById('btn-ayo-belajar').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      const st = PBM_STATE.get();
      if (st.student.name && st.student.className) {
        nav.go('identity');
      } else {
        nav.go('identity');
      }
    });

    document.getElementById('btn-dengar-sambutan').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_AUDIO.playNarration(PBM_DATA.narrationScripts.title);
    });
  }

  function renderIdentity(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();
    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">KENALAN DULU, YUK!</div>
      </div>
      <div class="identity-layout">
        <div class="wood-panel identity-panel">
          <p style="margin:0;font-size:19px;font-weight:700;color:var(--ink-body);">
            Masukkan nama dan kelasmu agar kami bisa menemani petualangan belajarmu!
          </p>
          <div class="form-field">
            <label class="form-label" for="input-nama">Nama Siswa</label>
            <input id="input-nama" class="form-input" type="text" maxlength="40" placeholder="Contoh: Rina Sari" value="${escapeHtml(st.student.name)}" />
          </div>
          <div class="form-field">
            <label class="form-label" for="input-kelas">Kelas</label>
            <input id="input-kelas" class="form-input" type="text" maxlength="20" placeholder="Contoh: V (Lima) / 5A" value="${escapeHtml(st.student.className)}" />
          </div>
          <div id="identity-error" class="form-error" style="display:none;"></div>
          <div style="display:flex;justify-content:center;gap:14px;margin-top:6px;">
            <button id="btn-play-identity" class="btn-wood btn-wood-lg" type="button" style="font-size:28px;padding:14px 44px;">
              ${PBM_ICONS.play(26)}
              <span>PLAY</span>
            </button>
          </div>
        </div>

        <div>
          ${PBM_EXPLORERS.render({
      character: 'girl',
      pose: 'welcome',
      height: 315,
      compact: true,
      bubble: 'Hai! Aku pemandu petualanganmu. Tulis nama dan kelasmu dulu, lalu klik PLAY!'
    })}
        </div>
      </div>
    `;

    PBM_AUDIO.playNarration(PBM_DATA.narrationScripts.identity);

    const submit = () => {
      const nama = document.getElementById('input-nama').value.trim();
      const kelas = document.getElementById('input-kelas').value.trim();
      const err = document.getElementById('identity-error');
      if (!nama || !kelas) {
        PBM_AUDIO.playWrong();
        err.style.display = 'block';
        err.textContent = 'Nama dan Kelas wajib diisi dulu ya sebelum masuk ke Menu Utama!';
        return;
      }
      PBM_AUDIO.playCorrect();
      PBM_STATE.setStudent(nama, kelas);
      nav.go('menu');
    };

    document.getElementById('btn-play-identity').addEventListener('click', submit);
    document.getElementById('input-kelas').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit();
    });
  }

  function renderMenu(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();
    const sName = st.student.name || 'Petualang';
    const done = st.completedSections;

    const topRow = [
      { id: 'intro', title: 'Pendahuluan', icon: PBM_ICONS.intro(46), status: done.intro ? 'Sudah Dibaca' : 'Mulai di sini' },
      { id: 'objectives', title: 'Tujuan Pembelajaran', icon: PBM_ICONS.target(46), status: done.objectives ? 'Sudah Dibaca' : '2 Tujuan' },
      { id: 'materi-pemantik', title: 'Materi', icon: PBM_ICONS.book(46), status: `${st.visitedTopics.length}/4 Topik` },
      { id: 'quiz-hub', title: 'Kuis', icon: PBM_ICONS.quiz(46), status: st.quiz.submitted ? `Skor: ${st.quiz.score}` : 'Kuis & Game' }
    ];

    const bottomRow = [
      { id: 'video', title: 'Video', icon: PBM_ICONS.video(46), status: '18 Video' },
      { id: 'profile', title: 'Profil Pengembang', icon: PBM_ICONS.profile(46), status: 'Tim UNESA' },
      { id: 'reflection', title: 'Refleksi', icon: PBM_ICONS.reflection(46), status: done.reflection ? 'Terkirim' : '4 Pertanyaan' }
    ];

    const cardHtml = (m) => `
      <button class="menu-wood-card" data-menu="${m.id}" type="button">
        <div class="menu-card-icon">${m.icon}</div>
        <div class="menu-card-title">${m.title}</div>
        <div class="menu-card-status">${m.status}</div>
      </button>
    `;

    root.innerHTML = `
      <div class="page-header" style="margin-bottom:10px;">
        <div class="title-banner">MENU PETUALANGAN</div>
      </div>
      <div class="menu-layout">
        <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${PBM_EXPLORERS.render({
      character: 'both',
      girlPose: 'explain',
      boyPose: 'welcome',
      height: 225,
      compact: true,
      bubble: `Halo, ${escapeHtml(sName)}! Pilih papan petualangan yang ingin kamu pelajari!`
    })}
          <button id="btn-finish-shortcut" class="btn-green" type="button" style="font-size:17px;padding:10px 18px;">
            Akhiri &amp; Lihat Hasil Belajar ${PBM_ICONS.next(18)}
          </button>
        </div>

        <div class="menu-grid-wrap">
          <div class="menu-row-top">
            ${topRow.map(cardHtml).join('')}
          </div>
          <div class="menu-row-bottom">
            ${bottomRow.map(cardHtml).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-menu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        nav.go(btn.getAttribute('data-menu'));
      });
    });

    document.getElementById('btn-finish-shortcut').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('finish');
    });
  }

  function renderIntro(root, nav) {
    root.classList.remove('is-fullbleed');
    PBM_STATE.markSection('intro');
    const st = PBM_STATE.get();
    const sName = st.student.name || 'Teman';

    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">PENDAHULUAN</div>
      </div>
      <div class="two-col-stage">
        <div class="wood-panel">
          <div class="intro-content-grid">
            <div>
              <p class="lead-text">
                Halo, <strong>${escapeHtml(sName)}</strong>! Selamat datang di petualangan belajar Matematika kelas V SD.
              </p>
              <p style="font-size:19px;line-height:1.55;margin:0 0 12px;">
                Di dalam petualangan alam yang seru ini, kita akan belajar mengenal <strong>bilangan cacah sampai 100.000</strong> dan berlatih menggunakannya saat <strong>berbelanja sehari-hari</strong>!
              </p>
              <div class="bullet-pills">
                <div class="bullet-pill">${PBM_ICONS.book(28)} Membaca &amp; Menulis Bilangan</div>
                <div class="bullet-pill">${PBM_ICONS.target(28)} Nilai Tempat &amp; Uraian</div>
                <div class="bullet-pill">${PBM_ICONS.quiz(28)} Penjumlahan &amp; Pengurangan</div>
                <div class="bullet-pill">${PBM_ICONS.basket(28)} Simulasi Belanja Seru</div>
              </div>
              <div style="margin-top:16px;">
                <button id="btn-narasi-intro" class="btn-green" type="button" style="font-size:18px;">
                  ${PBM_ICONS.audioOn(20)} Dengarkan Penjelasan Pemandu
                </button>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:14px;background:var(--sky-soft);border:3px solid var(--sky-main);border-radius:22px;padding:18px;">
              <div style="display:flex;gap:12px;align-items:center;">
                ${PBM_ICONS.basket(74)}
                ${PBM_ICONS.shopItemSvg('book', 68)}
              </div>
              <div style="display:flex;gap:10px;align-items:center;">
                ${PBM_ICONS.rupiahNoteSvg('Rp10.000', '#9c6ade', 96)}
                ${PBM_ICONS.rupiahNoteSvg('Rp50.000', '#3b82d6', 96)}
              </div>
              <div style="font-weight:800;font-size:16px;color:var(--sky-dark);text-align:center;">
                Matematika itu dekat dengan kegiatan kita sehari-hari!
              </div>
            </div>
          </div>
        </div>

        <div>
          ${PBM_EXPLORERS.render({
      character: 'girl',
      pose: 'welcome',
      height: 300,
      compact: true,
      bubble: 'Yuk, kita pelajari bilangan cacah bersama! Klik Next untuk melihat tujuan belajar kita.'
    })}
        </div>
      </div>
    `;

    document.getElementById('btn-narasi-intro').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_AUDIO.playNarration(PBM_DATA.narrationScripts.intro);
    });
  }

  function renderObjectives(root) {
    root.classList.remove('is-fullbleed');
    PBM_STATE.markSection('objectives');

    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">TUJUAN PEMBELAJARAN</div>
      </div>
      <div class="two-col-stage">
        <div class="wood-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <span style="font-size:20px;font-weight:800;color:var(--wood-dark);">
              Setelah mengikuti petualangan ini, kamu diharapkan mampu:
            </span>
            <button id="btn-narasi-tujuan" class="btn-green" type="button" style="font-size:17px;padding:8px 16px;">
              ${PBM_ICONS.audioOn(18)} Putar Suara
            </button>
          </div>
          <div class="objectives-grid">
            <div class="objective-card">
              <div class="objective-badge">${PBM_ICONS.target(28)} Tujuan 1</div>
              <h3 style="font-family:var(--font-display);font-size:26px;margin:0;color:var(--green-dark);">
                Memahami Konsep Bilangan Cacah sampai 100.000
              </h3>
              <p style="font-size:19px;line-height:1.5;margin:0;font-weight:600;">
                Siswa mampu <strong>membaca</strong>, <strong>menuliskan</strong>, menentukan <strong>nilai tempat</strong>, serta <strong>menyusun dan menguraikan</strong> bilangan cacah sampai 100.000 dengan tepat.
              </p>
            </div>
            <div class="objective-card" style="border-color:var(--sky-main);box-shadow:0 8px 0 rgba(29,126,194,0.22);">
              <div class="objective-badge" style="background:var(--sky-soft);color:var(--sky-dark);border-color:var(--sky-main);">
                ${PBM_ICONS.book(28)} Tujuan 2
              </div>
              <h3 style="font-family:var(--font-display);font-size:26px;margin:0;color:var(--sky-dark);">
                Penjumlahan, Pengurangan &amp; Aktivitas Berbelanja
              </h3>
              <p style="font-size:19px;line-height:1.5;margin:0;font-weight:600;">
                Siswa mampu melakukan operasi <strong>penjumlahan</strong> dan <strong>pengurangan</strong> bilangan cacah sampai 100.000 serta menerapkannya untuk menghitung total belanja, kembalian, dan kecukupan uang.
              </p>
            </div>
          </div>
        </div>

        <div>
          ${PBM_EXPLORERS.render({
      character: 'girl',
      pose: 'explain',
      height: 300,
      compact: true,
      bubble: 'Ini dua target petualangan kita! Jika siap, klik Next untuk mulai belajar Materi!'
    })}
        </div>
      </div>
    `;

    document.getElementById('btn-narasi-tujuan').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_AUDIO.playNarration(PBM_DATA.narrationScripts.objectives);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.PBM_PAGES_INTRO = {
    renderLoading,
    renderTitle,
    renderIdentity,
    renderMenu,
    renderIntro,
    renderObjectives,
    escapeHtml
  };
})();
