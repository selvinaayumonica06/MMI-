/* ==========================================================================
   ILUSTRASI & IKON KARTUN 2D — PETUALANGAN BELAJAR MATEMATIKA
   ========================================================================== */

(function () {
  const icons = {
    play: (size = 26, color = '#fff9e6') => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
        <path d="M6 4.5C6 3.5 7.1 2.9 7.9 3.4L19.4 10.9C20.2 11.4 20.2 12.6 19.4 13.1L7.9 20.6C7.1 21.1 6 20.5 6 19.5V4.5Z"/>
      </svg>`,
    home: (size = 24) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff9e6">
        <path d="M12 3L3 10.5H5.5V20H10.5V14.5H13.5V20H18.5V10.5H21L12 3Z"/>
      </svg>`,
    back: (size = 22) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff9e6">
        <path d="M15.5 4.5L8 12L15.5 19.5L13.5 21.5L4 12L13.5 2.5L15.5 4.5Z"/>
      </svg>`,
    next: (size = 22) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff9e6">
        <path d="M8.5 19.5L16 12L8.5 4.5L10.5 2.5L20 12L10.5 21.5L8.5 19.5Z"/>
      </svg>`,
    audioOn: (size = 24) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff">
        <path d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.2 15.5 8.7 14 8V16C15.5 15.3 16.5 13.8 16.5 12ZM14 3.2V5.3C16.9 6.2 19 8.9 19 12C19 15.1 16.9 17.8 14 18.7V20.8C18 19.9 21 16.3 21 12C21 7.7 18 4.1 14 3.2Z"/>
      </svg>`,
    audioOff: (size = 24) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff">
        <path d="M16.5 12C16.5 10.2 15.5 8.7 14 8V10.2L16.4 12.6C16.5 12.4 16.5 12.2 16.5 12ZM19 12C19 12.9 18.8 13.8 18.5 14.6L20 16.1C20.6 14.9 21 13.5 21 12C21 7.7 18 4.1 14 3.2V5.3C16.9 6.2 19 8.9 19 12ZM4.3 3L3 4.3L7.7 9H3V15H7L12 20V13.3L16.3 17.6C15.6 18.1 14.8 18.5 14 18.7V20.8C15.4 20.5 16.6 19.8 17.7 19L19.7 21L21 19.7L12 10.7L4.3 3ZM12 4L9.9 6.1L12 8.2V4Z"/>
      </svg>`,
    intro: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <rect x="10" y="10" width="44" height="44" rx="10" fill="#ffd43b" stroke="#5c3616" stroke-width="3.5"/>
        <path d="M22 24H42M22 33H42M22 42H34" stroke="#5c3616" stroke-width="4" stroke-linecap="round"/>
      </svg>`,
    target: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="24" fill="#ff6b6b" stroke="#5c3616" stroke-width="3.5"/>
        <circle cx="32" cy="32" r="16" fill="#fff9eb" stroke="#5c3616" stroke-width="3"/>
        <circle cx="32" cy="32" r="8" fill="#ffd43b" stroke="#5c3616" stroke-width="3"/>
        <circle cx="32" cy="32" r="3.5" fill="#d9483b"/>
      </svg>`,
    book: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <path d="M10 14C18 10 27 12 32 18C37 12 46 10 54 14V48C46 44 37 46 32 52C27 46 18 44 10 48V14Z" fill="#74c0fc" stroke="#5c3616" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="32" y1="18" x2="32" y2="52" stroke="#5c3616" stroke-width="3"/>
        <path d="M16 24H26M16 32H26M38 24H48M38 32H48" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    quiz: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <path d="M18 14H46V28C46 36 40 42 32 42C24 42 18 36 18 28V14Z" fill="#ffd43b" stroke="#5c3616" stroke-width="3.5"/>
        <path d="M18 18H10C10 26 14 30 18 30M46 18H54C54 26 50 30 46 30" fill="none" stroke="#5c3616" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="28" y="42" width="8" height="9" fill="#f59f00" stroke="#5c3616" stroke-width="3"/>
        <rect x="20" y="50" width="24" height="6" rx="3" fill="#8b5424" stroke="#5c3616" stroke-width="3"/>
      </svg>`,
    video: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <rect x="8" y="14" width="48" height="36" rx="9" fill="#ff8787" stroke="#5c3616" stroke-width="3.5"/>
        <polygon points="27,23 44,32 27,41" fill="#fff9eb" stroke="#5c3616" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>`,
    profile: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <circle cx="24" cy="24" r="9" fill="#ffd8b4" stroke="#5c3616" stroke-width="3"/>
        <path d="M10 49C10 40 16 36 24 36C32 36 38 40 38 49" fill="#5cc14b" stroke="#5c3616" stroke-width="3" stroke-linecap="round"/>
        <circle cx="43" cy="26" r="7.5" fill="#ffd8b4" stroke="#5c3616" stroke-width="3"/>
        <path d="M34 49C34 42 38 38 44 38C50 38 54 42 54 49" fill="#38a3e8" stroke="#5c3616" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    reflection: (size = 46) => `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64">
        <path d="M12 16C12 12 16 10 20 10H44C48 10 52 12 52 16V38C52 42 48 44 44 44H26L14 54V44C12 43 12 40 12 38V16Z" fill="#a9e34b" stroke="#5c3616" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="24" cy="27" r="3" fill="#5c3616"/><circle cx="32" cy="27" r="3" fill="#5c3616"/><circle cx="40" cy="27" r="3" fill="#5c3616"/>
      </svg>`,
    basket: (size = 70) => `
      <svg width="${size}" height="${size}" viewBox="0 0 80 80">
        <path d="M14 34H66L58 64H22L14 34Z" fill="#d49b54" stroke="#5c3616" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M24 34L34 16M56 34L46 16" stroke="#5c3616" stroke-width="4" stroke-linecap="round"/>
        <rect x="10" y="30" width="60" height="8" rx="4" fill="#b67638" stroke="#5c3616" stroke-width="3"/>
        <line x1="28" y1="40" x2="30" y2="58" stroke="#8b5424" stroke-width="3" stroke-linecap="round"/>
        <line x1="40" y1="40" x2="40" y2="58" stroke="#8b5424" stroke-width="3" stroke-linecap="round"/>
        <line x1="52" y1="40" x2="50" y2="58" stroke="#8b5424" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    medal: (size = 86) => `
      <svg width="${size}" height="${size}" viewBox="0 0 90 90">
        <path d="M28 10L40 42L24 42L16 10Z" fill="#38a3e8" stroke="#5c3616" stroke-width="3"/>
        <path d="M62 10L50 42L66 42L74 10Z" fill="#ff6b6b" stroke="#5c3616" stroke-width="3"/>
        <circle cx="45" cy="56" r="25" fill="#ffd43b" stroke="#5c3616" stroke-width="4"/>
        <circle cx="45" cy="56" r="18" fill="#fab005" stroke="#d97706" stroke-width="2"/>
        <polygon points="45,42 49,51 59,51 51,57 54,67 45,61 36,67 39,57 31,51 41,51" fill="#fff9eb" stroke="#8b5424" stroke-width="2"/>
      </svg>`
  };

  function shopItemSvg(type, size = 56) {
    const map = {
      rice: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><path d="M12 34H52C52 46 43 54 32 54C21 54 12 46 12 34Z" fill="#38a3e8" stroke="#5c3616" stroke-width="3"/><path d="M16 34C16 24 23 18 32 18C41 18 48 24 48 34Z" fill="#fff9eb" stroke="#5c3616" stroke-width="3"/><circle cx="26" cy="27" r="2.5" fill="#ff922b"/><circle cx="36" cy="25" r="2.5" fill="#5cc14b"/><circle cx="33" cy="30" r="2.5" fill="#ff6b6b"/></svg>`,
      juice: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><path d="M20 22H44L40 54H24L20 22Z" fill="#ffa94d" stroke="#5c3616" stroke-width="3" stroke-linejoin="round"/><path d="M36 22L44 10" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="22" r="6" fill="#ffd43b" stroke="#5c3616" stroke-width="2.5"/></svg>`,
      bread: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><path d="M12 34C12 22 20 16 32 16C44 16 52 22 52 34V48H12V34Z" fill="#d49b54" stroke="#5c3616" stroke-width="3" stroke-linejoin="round"/><path d="M22 26L28 32M34 24L40 30" stroke="#8b5424" stroke-width="3" stroke-linecap="round"/></svg>`,
      milk: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><path d="M20 20L32 12L44 20V52H20V20Z" fill="#e7f5ff" stroke="#5c3616" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="30" width="24" height="14" fill="#38a3e8" stroke="#5c3616" stroke-width="2.5"/></svg>`,
      book: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="14" y="12" width="36" height="40" rx="5" fill="#51cf66" stroke="#5c3616" stroke-width="3"/><rect x="20" y="18" width="24" height="10" rx="2" fill="#fff9eb" stroke="#5c3616" stroke-width="2"/><line x1="14" y1="12" x2="14" y2="52" stroke="#2b8a3e" stroke-width="6"/></svg>`,
      pencil: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><polygon points="14,50 18,36 44,10 54,20 28,46" fill="#ffd43b" stroke="#5c3616" stroke-width="3" stroke-linejoin="round"/><polygon points="14,50 18,36 28,46" fill="#ffd8b4" stroke="#5c3616" stroke-width="2.5"/></svg>`,
      bag: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="16" y="20" width="32" height="34" rx="8" fill="#4dabf7" stroke="#5c3616" stroke-width="3"/><path d="M24 20C24 12 40 12 40 20" fill="none" stroke="#5c3616" stroke-width="3.5"/><rect x="22" y="34" width="20" height="12" rx="4" fill="#ffd43b" stroke="#5c3616" stroke-width="2.5"/></svg>`,
      bagGold: `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect x="14" y="18" width="36" height="36" rx="9" fill="#ff922b" stroke="#5c3616" stroke-width="3"/><path d="M23 18C23 10 41 10 41 18" fill="none" stroke="#5c3616" stroke-width="3.5"/><rect x="21" y="32" width="22" height="13" rx="4" fill="#fff9eb" stroke="#5c3616" stroke-width="2.5"/></svg>`
    };
    return map[type] || map.book;
  }

  function rupiahNoteSvg(label, color, width = 104) {
    const height = Math.round(width * 0.48);
    return `
      <svg width="${width}" height="${height}" viewBox="0 0 120 58" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="116" height="54" rx="8" fill="${color}" stroke="#4a2b13" stroke-width="3"/>
        <rect x="8" y="8" width="104" height="42" rx="5" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
        <circle cx="24" cy="29" r="11" fill="rgba(255,249,235,0.85)" />
        <text x="68" y="34" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#ffffff" stroke="#4a2b13" stroke-width="0.6">${label}</text>
      </svg>
    `;
  }

  function avatarPlaceholder(name) {
    const initials = (name || 'TP')
      .split(' ')
      .slice(0, 2)
      .map((s) => s[0])
      .join('')
      .toUpperCase();
    return `
      <svg width="78" height="78" viewBox="0 0 80 80">
        <rect width="80" height="80" fill="#fdf0d5"/>
        <circle cx="40" cy="30" r="14" fill="#ffd8b4" stroke="#8b5424" stroke-width="3"/>
        <path d="M18 70C18 54 28 48 40 48C52 48 62 54 62 70" fill="#5cc14b" stroke="#8b5424" stroke-width="3"/>
        <text x="40" y="35" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#5c3616">${initials}</text>
      </svg>
    `;
  }

  function formatRp(n) {
    return 'Rp' + Number(n || 0).toLocaleString('id-ID');
  }

  window.PBM_ICONS = {
    ...icons,
    shopItemSvg,
    rupiahNoteSvg,
    avatarPlaceholder,
    formatRp
  };
})();
