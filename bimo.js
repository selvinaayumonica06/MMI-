/* ==========================================================================
   KARAKTER PEMANDU UTAMA (MASTER CHARACTER REFERENCE)
   Dua karakter penjelajah (explorer):
   1. Pemandu Utama (Perempuan): rambut panjang cokelat, mata besar cokelat,
      topi penjelajah lambang gunung, rompi krem kekuningan, kaus putih,
      ransel hijau, celana pendek cokelat, sepatu penjelajah cokelat-kuning.
   2. Teman Petualangan (Laki-laki): rambut pendek cokelat, setelan penjelajah
      seragam yang sama persis.
   ========================================================================== */

(function () {
  const ASSETS = {
    girl: {
      welcome: 'assets/images/char-girl-welcome.png',
      explain: 'assets/images/char-girl-explain.png',
      point: 'assets/images/char-girl-explain.png',
      book: 'assets/images/char-girl-explain.png',
      celebrate: 'assets/images/char-girl-celebrate.png',
      cheer: 'assets/images/char-girl-celebrate.png'
    },
    boy: {
      welcome: 'assets/images/char-boy-welcome.png',
      point: 'assets/images/char-boy-welcome.png',
      think: 'assets/images/char-boy-think.png',
      cheer: 'assets/images/char-boy-cheer.png',
      celebrate: 'assets/images/char-boy-cheer.png'
    }
  };

  function getSrc(character, pose) {
    const charKey = character === 'boy' ? 'boy' : 'girl';
    const map = ASSETS[charKey];
    return map[pose] || map.welcome;
  }

  function renderSingle(character, pose, heightPx, extraClass) {
    const h = heightPx || 245;
    const src = getSrc(character, pose);
    const label =
      character === 'boy'
        ? 'Karakter Penjelajah Laki-laki'
        : 'Karakter Penjelajah Perempuan';
    return `
      <div class="explorer-figure ${extraClass || ''}">
        <img
          src="${src}"
          alt="${label}"
          class="explorer-img"
          style="height:${h}px;width:auto;"
        />
      </div>
    `;
  }

  function render(options) {
    const opts = options || {};
    const character = opts.character || 'girl';
    const pose = opts.pose || 'welcome';
    const boyPose = opts.boyPose || (pose === 'celebrate' ? 'cheer' : pose === 'point' ? 'welcome' : pose);
    const girlPose = opts.girlPose || pose;
    const height = opts.height || 245;
    const bubble = opts.bubble || '';
    const compact = opts.compact ? 'bimo-bubble-side' : '';

    if (character === 'both') {
      return `
        <div class="bimo-guide">
          ${bubble ? `<div class="bimo-bubble ${compact}">${bubble}</div>` : ''}
          <div class="explorer-duo">
            ${renderSingle('girl', girlPose, height, 'explorer-duo-left')}
            ${renderSingle('boy', boyPose, height, 'explorer-duo-right')}
          </div>
        </div>
      `;
    }

    return `
      <div class="bimo-guide">
        ${bubble ? `<div class="bimo-bubble ${compact}">${bubble}</div>` : ''}
        <div class="bimo-svg-wrap">
          ${renderSingle(character, pose, height)}
        </div>
      </div>
    `;
  }

  window.PBM_EXPLORERS = {
    render,
    renderSingle,
    getSrc
  };

  // Alias kompatibilitas
  window.PBM_BIMO = window.PBM_EXPLORERS;
})();
