/* ==========================================================================
   DATA PEMBELAJARAN PATEN — PETUALANGAN BELAJAR MATEMATIKA
   Sumber Utama: Materi Pembelajaran Kelas V SD (Bilangan Cacah sampai 100.000)
   ========================================================================== */

window.PBM_DATA = {
  appTitle: 'PETUALANGAN BELAJAR MATEMATIKA',
  targetClass: 'Kelas V SD',

  /* Contoh Membaca Bilangan (8 contoh wajib) */
  readingExamples: [
    { num: '1.250', words: 'Seribu dua ratus lima puluh', hint: '1 ribuan + 2 ratusan + 5 puluhan' },
    { num: '5.400', words: 'Lima ribu empat ratus', hint: '5 ribuan + 4 ratusan' },
    { num: '12.350', words: 'Dua belas ribu tiga ratus lima puluh', hint: '12 ribuan + 3 ratusan + 5 puluhan' },
    { num: '25.600', words: 'Dua puluh lima ribu enam ratus', hint: '25 ribuan + 6 ratusan' },
    { num: '48.725', words: 'Empat puluh delapan ribu tujuh ratus dua puluh lima', hint: '48 ribuan + 7 ratusan + 2 puluhan + 5 satuan' },
    { num: '75.000', words: 'Tujuh puluh lima ribu', hint: '75 ribuan' },
    { num: '99.999', words: 'Sembilan puluh sembilan ribu sembilan ratus sembilan puluh sembilan', hint: 'Bilangan 5 angka terbesar' },
    { num: '100.000', words: 'Seratus ribu', hint: '1 ratus ribuan (bilangan 6 angka)' }
  ],

  /* Contoh Menuliskan Bilangan (5 contoh wajib) */
  writingExamples: [
    { words: 'Tiga ribu lima ratus', num: '3.500', parts: '3.000 + 500' },
    { words: 'Dua belas ribu empat ratus', num: '12.400', parts: '10.000 + 2.000 + 400' },
    { words: 'Tiga puluh lima ribu enam ratus dua puluh', num: '35.620', parts: '30.000 + 5.000 + 600 + 20' },
    { words: 'Enam puluh delapan ribu seratus lima', num: '68.105', parts: '60.000 + 8.000 + 100 + 5' },
    { words: 'Seratus ribu', num: '100.000', parts: '100.000' }
  ],

  /* 4 Topik Utama Materi */
  topics: [
    { id: 't1', shortTitle: 'Bilangan Cacah', fullTitle: 'Bilangan Cacah sampai 100.000', steps: 5 },
    { id: 't2', shortTitle: 'Penjumlahan', fullTitle: 'Penjumlahan Bilangan Cacah', steps: 4 },
    { id: 't3', shortTitle: 'Pengurangan', fullTitle: 'Pengurangan Bilangan Cacah', steps: 4 },
    { id: 't4', shortTitle: 'Penerapan Belanja', fullTitle: 'Penerapan dalam Kehidupan Sehari-hari', steps: 4 }
  ],

  /* 18 Video Pembelajaran Wajib (YouTube Embed + Fallback Link) */
  videos: [
    // Topik 1 (5 video)
    {
      id: 'v1', topicId: 't1', topicLabel: 'Bilangan Cacah sampai 100.000',
      title: 'Pengertian Bilangan Cacah',
      youtubeId: 'sqMbb8J3u9o',
      url: 'https://youtu.be/sqMbb8J3u9o?si=QrBIOHRXjTz3CXgn'
    },
    {
      id: 'v2', topicId: 't1', topicLabel: 'Bilangan Cacah sampai 100.000',
      title: 'Membaca Bilangan Cacah',
      youtubeId: 'PTk8rXpc-LQ',
      url: 'https://youtu.be/PTk8rXpc-LQ?si=jHfL_K1eqOnAtt0P'
    },
    {
      id: 'v3', topicId: 't1', topicLabel: 'Bilangan Cacah sampai 100.000',
      title: 'Menuliskan Bilangan Cacah',
      youtubeId: '1t5GW0j5ZWU',
      url: 'https://youtu.be/1t5GW0j5ZWU?si=1tYP2wSz76hHHnDn'
    },
    {
      id: 'v4', topicId: 't1', topicLabel: 'Bilangan Cacah sampai 100.000',
      title: 'Menentukan Nilai Tempat',
      youtubeId: '4Rgn2SiPwOU',
      url: 'https://youtu.be/4Rgn2SiPwOU?si=bXXbx5YFEfzjL2Bq'
    },
    {
      id: 'v5', topicId: 't1', topicLabel: 'Bilangan Cacah sampai 100.000',
      title: 'Menyusun dan Menguraikan Bilangan',
      youtubeId: 'gEnm17JI6xk',
      url: 'https://youtu.be/gEnm17JI6xk?si=49iL88Z7yh8mBGvv'
    },
    // Topik 2 (4 video)
    {
      id: 'v6', topicId: 't2', topicLabel: 'Penjumlahan Bilangan Cacah',
      title: 'Konsep Penjumlahan',
      youtubeId: 'HTMDCH_gmmE',
      url: 'https://youtu.be/HTMDCH_gmmE?si=KUmEKRLsSZ7HtkkX'
    },
    {
      id: 'v7', topicId: 't2', topicLabel: 'Penjumlahan Bilangan Cacah',
      title: 'Penjumlahan Berdasarkan Nilai Tempat',
      youtubeId: '2tSg0WEqeu4',
      url: 'https://youtu.be/2tSg0WEqeu4?si=4W9fmbpgixSzXbvd'
    },
    {
      id: 'v8', topicId: 't2', topicLabel: 'Penjumlahan Bilangan Cacah',
      title: 'Penjumlahan Bilangan Cacah sampai 100.000',
      youtubeId: 'Kegl7xJ3AAI',
      url: 'https://youtu.be/Kegl7xJ3AAI?si=SV3h_i6f3NgOmGX4'
    },
    {
      id: 'v9', topicId: 't2', topicLabel: 'Penjumlahan Bilangan Cacah',
      title: 'Penerapan Penjumlahan dalam Kehidupan Sehari-hari',
      youtubeId: 'ozVPHo4X0M0',
      url: 'https://youtu.be/ozVPHo4X0M0?si=k6HvWK3i343WBtlc'
    },
    // Topik 3 (4 video)
    {
      id: 'v10', topicId: 't3', topicLabel: 'Pengurangan Bilangan Cacah',
      title: 'Konsep Pengurangan',
      youtubeId: '4c1MbvEOudM',
      url: 'https://youtu.be/4c1MbvEOudM?si=8tYkzcDhzwBD_RDq'
    },
    {
      id: 'v11', topicId: 't3', topicLabel: 'Pengurangan Bilangan Cacah',
      title: 'Pengurangan Berdasarkan Nilai Tempat',
      youtubeId: 'yQFV5zdUL9s',
      url: 'https://youtu.be/yQFV5zdUL9s?si=4BK-hUtfl_pQgvYk'
    },
    {
      id: 'v12', topicId: 't3', topicLabel: 'Pengurangan Bilangan Cacah',
      title: 'Pengurangan Bilangan Cacah sampai 100.000',
      youtubeId: 'lTQCWny_U_k',
      url: 'https://youtu.be/lTQCWny_U_k?si=zS8sIIOIPpaICkL4'
    },
    {
      id: 'v13', topicId: 't3', topicLabel: 'Pengurangan Bilangan Cacah',
      title: 'Penerapan Pengurangan dalam Kehidupan Sehari-hari',
      youtubeId: 'Hb0k3UK1ZWU',
      url: 'https://youtu.be/Hb0k3UK1ZWU?si=sEBakdOfRU163hPt'
    },
    // Topik 4 (5 video)
    {
      id: 'v14', topicId: 't4', topicLabel: 'Penerapan dalam Kehidupan Sehari-hari',
      title: 'Membeli Makanan',
      youtubeId: 'ha89ESfSjIE',
      url: 'https://youtu.be/ha89ESfSjIE?si=NKA-VHcLoGqv4YOi'
    },
    {
      id: 'v15', topicId: 't4', topicLabel: 'Penerapan dalam Kehidupan Sehari-hari',
      title: 'Menghitung Total Belanja',
      youtubeId: '4jjOyAXxBPE',
      url: 'https://youtu.be/4jjOyAXxBPE?si=3P_YvO47wzG4aZnR'
    },
    {
      id: 'v16', topicId: 't4', topicLabel: 'Penerapan dalam Kehidupan Sehari-hari',
      title: 'Menghitung Jumlah Uang',
      youtubeId: 'm_Lx63Fz6kE',
      url: 'https://youtu.be/m_Lx63Fz6kE?si=SlRjeDw2aNY_l9uR'
    },
    {
      id: 'v17', topicId: 't4', topicLabel: 'Penerapan dalam Kehidupan Sehari-hari',
      title: 'Menentukan Uang Kembalian',
      youtubeId: 'fH0x2uSNVQ8',
      url: 'https://youtu.be/fH0x2uSNVQ8?si=vGOOm5V24D7Xa9V8'
    },
    {
      id: 'v18', topicId: 't4', topicLabel: 'Penerapan dalam Kehidupan Sehari-hari',
      title: 'Menentukan Kecukupan Uang',
      youtubeId: 'VRPd1s1EeAM',
      url: 'https://youtu.be/VRPd1s1EeAM?si=TEWu0vY8lRWva1XI'
    }
  ],

  /* 10 Soal Kuis Utama (Wajib Persis) */
  quizQuestions: [
    {
      id: 1,
      type: 'single',
      question: 'Bilangan 46.250 dibaca ....',
      options: [
        { key: 'A', text: 'Empat puluh enam ribu dua ratus lima puluh.' },
        { key: 'B', text: 'Empat puluh enam ribu dua puluh lima.' },
        { key: 'C', text: 'Empat ribu enam ratus dua puluh lima.' },
        { key: 'D', text: 'Empat puluh lima ribu dua ratus enam puluh.' },
        { key: 'E', text: 'Empat puluh enam ribu lima ratus dua puluh.' }
      ],
      answer: 'A',
      explanation: '46 menempati nilai ribuan (empat puluh enam ribu) dan 250 dibaca dua ratus lima puluh.'
    },
    {
      id: 2,
      type: 'single',
      question: 'Angka 7 pada bilangan 37.415 memiliki nilai ....',
      options: [
        { key: 'A', text: '7.' },
        { key: 'B', text: '70.' },
        { key: 'C', text: '700.' },
        { key: 'D', text: '7.000.' },
        { key: 'E', text: '70.000.' }
      ],
      answer: 'D',
      explanation: 'Pada bilangan 37.415, angka 7 berada di nilai tempat ribuan sehingga nilainya adalah 7.000.'
    },
    {
      id: 3,
      type: 'single',
      question: 'Bentuk uraian yang benar dari bilangan 52.684 adalah ....',
      options: [
        { key: 'A', text: '50.000 + 2.000 + 60 + 800 + 4.' },
        { key: 'B', text: '50.000 + 200 + 600 + 80 + 4.' },
        { key: 'C', text: '50.000 + 2.000 + 600 + 80 + 4.' },
        { key: 'D', text: '5.000 + 2.000 + 600 + 80 + 4.' },
        { key: 'E', text: '50.000 + 2.000 + 600 + 8 + 4.' }
      ],
      answer: 'C',
      explanation: '52.684 terdiri atas 5 puluh ribuan (50.000) + 2 ribuan (2.000) + 6 ratusan (600) + 8 puluhan (80) + 4 satuan (4).'
    },
    {
      id: 4,
      type: 'single',
      question: 'Hasil dari 24.350 + 13.425 adalah ....',
      options: [
        { key: 'A', text: '36.775.' },
        { key: 'B', text: '37.575.' },
        { key: 'C', text: '37.775.' },
        { key: 'D', text: '38.775.' },
        { key: 'E', text: '39.775.' }
      ],
      answer: 'C',
      explanation: '24.350 + 13.425: ribuan 24.000 + 13.000 = 37.000, ratusan 350 + 425 = 775, jadi hasilnya 37.775.'
    },
    {
      id: 5,
      type: 'single',
      question: 'Sebuah perpustakaan memiliki 65.000 buku. Sebanyak 27.500 buku dipindahkan ke perpustakaan lain. Berapa buku yang tersisa?',
      options: [
        { key: 'A', text: '37.500 buku.' },
        { key: 'B', text: '38.500 buku.' },
        { key: 'C', text: '42.500 buku.' },
        { key: 'D', text: '47.500 buku.' },
        { key: 'E', text: '52.500 buku.' }
      ],
      answer: 'A',
      explanation: '65.000 − 27.500 = 37.500 buku (menggunakan teknik meminjam pada ratusan dan ribuan).'
    },
    {
      id: 6,
      type: 'multi',
      question: 'Pilih semua bilangan yang nilainya lebih besar dari 45.000.',
      options: [
        { key: 'A', text: '45.500.' },
        { key: 'B', text: '44.900.' },
        { key: 'C', text: '50.000.' },
        { key: 'D', text: '40.500.' },
        { key: 'E', text: '35.000.' }
      ],
      answer: ['A', 'C'],
      explanation: 'Bilangan yang lebih besar dari 45.000 adalah 45.500 (A) dan 50.000 (C). Sedangkan 44.900, 40.500, dan 35.000 lebih kecil.'
    },
    {
      id: 7,
      type: 'boolean',
      question: 'Bilangan 80.000 dibaca delapan puluh ribu.',
      options: [
        { key: 'BENAR', text: 'BENAR' },
        { key: 'SALAH', text: 'SALAH' }
      ],
      answer: 'BENAR',
      explanation: 'Benar! 80 menempati nilai ribuan, sehingga 80.000 dibaca delapan puluh ribu.'
    },
    {
      id: 8,
      type: 'boolean',
      question: 'Hasil pengurangan 50.000 − 18.000 adalah 42.000.',
      options: [
        { key: 'BENAR', text: 'BENAR' },
        { key: 'SALAH', text: 'SALAH' }
      ],
      answer: 'SALAH',
      explanation: 'Hasil yang benar adalah 32.000, karena 50.000 − 18.000 = 32.000.'
    },
    {
      id: 9,
      type: 'single',
      question: 'Mira membeli nasi seharga Rp12.000 dan jus seharga Rp6.000. Berapa total belanja Mira?',
      options: [
        { key: 'A', text: 'Rp16.000.' },
        { key: 'B', text: 'Rp18.000.' },
        { key: 'C', text: 'Rp20.000.' },
        { key: 'D', text: 'Rp22.000.' },
        { key: 'E', text: 'Rp24.000.' }
      ],
      answer: 'B',
      explanation: 'Rp12.000 + Rp6.000 = Rp18.000.'
    },
    {
      id: 10,
      type: 'single',
      question: 'Riko memiliki uang Rp35.000. Ia ingin membeli tas seharga Rp42.000. Berapa tambahan uang yang dibutuhkan Riko?',
      options: [
        { key: 'A', text: 'Rp5.000.' },
        { key: 'B', text: 'Rp7.000.' },
        { key: 'C', text: 'Rp8.000.' },
        { key: 'D', text: 'Rp10.000.' },
        { key: 'E', text: 'Rp12.000.' }
      ],
      answer: 'B',
      explanation: 'Rp42.000 − Rp35.000 = Rp7.000. Riko membutuhkan tambahan Rp7.000.'
    }
  ],

  /* Barang Toko Game Edukasi */
  shopItems: [
    { id: 'nasi', name: 'Nasi Goreng', price: 12000, category: 'Makanan', icon: 'rice' },
    { id: 'jus', name: 'Jus Jeruk', price: 6000, category: 'Minuman', icon: 'juice' },
    { id: 'roti', name: 'Roti Cokelat', price: 5000, category: 'Makanan', icon: 'bread' },
    { id: 'susu', name: 'Susu Kotak', price: 7500, category: 'Minuman', icon: 'milk' },
    { id: 'buku', name: 'Buku Tulis', price: 12000, category: 'Alat Tulis', icon: 'book' },
    { id: 'pensil', name: 'Pensil Warna', price: 3000, category: 'Alat Tulis', icon: 'pencil' },
    { id: 'tas', name: 'Tas Petualang', price: 32000, category: 'Perlengkapan', icon: 'bag' },
    { id: 'tas_besar', name: 'Tas Sekolah Besar', price: 42000, category: 'Perlengkapan', icon: 'bagGold' }
  ],

  /* Pecahan Uang Rupiah */
  moneyDenominations: [
    { value: 1000, label: 'Rp1.000', color: '#a5b16d' },
    { value: 2000, label: 'Rp2.000', color: '#9ea3a8' },
    { value: 5000, label: 'Rp5.000', color: '#d49b54' },
    { value: 10000, label: 'Rp10.000', color: '#9c6ade' },
    { value: 20000, label: 'Rp20.000', color: '#40a86b' },
    { value: 50000, label: 'Rp50.000', color: '#3b82d6' }
  ],

  /* Misi Belanja di Game Edukasi */
  shopMissions: [
    {
      id: 'm1',
      title: 'Misi 1: Bekal Makan Siang Mira',
      desc: 'Masukkan 1 Nasi Goreng (Rp12.000) dan 1 Jus Jeruk (Rp6.000), lalu bayar dengan Rp50.000!',
      required: { nasi: 1, jus: 1 },
      budgetHint: 50000
    },
    {
      id: 'm2',
      title: 'Misi 2: Alat Tulis Rina',
      desc: 'Bantu Rina membeli 1 Buku Tulis (Rp12.000) dan 1 Pensil Warna (Rp3.000), lalu hitung totalnya!',
      required: { buku: 1, pensil: 1 },
      budgetHint: 20000
    },
    {
      id: 'm3',
      title: 'Misi 3: Tas Baru Doni',
      desc: 'Pilih 1 Tas Petualang (Rp32.000) dan bayar menggunakan uang Rp50.000 untuk melihat kembaliannya!',
      required: { tas: 1 },
      budgetHint: 50000
    },
    {
      id: 'free',
      title: 'Mode Bebas: Toko Petualangan',
      desc: 'Pilih barang sesukamu, masukkan ke keranjang, atur uang bayar, dan periksa kembalian atau kekurangannya!',
      required: null,
      budgetHint: 0
    }
  ],

  /* Tim Pengembang Media (5 Anggota Wajib) */
  developers: [
    { name: 'Azzahra Viola Agustin', nim: '25112104018', role: 'Pengembang Materi & Desain Media', photo: 'assets/images/team-1.jpg' },
    { name: 'Marcela Elvita Putri', nim: '25112104021', role: 'Desain UI/UX & Ilustrasi', photo: 'assets/images/team-2.jpg' },
    { name: 'Selvina Ayu Monica', nim: '25112104030', role: 'Pengembang Kuis & Evaluasi', photo: 'assets/images/team-3.jpg' },
    { name: 'Havi Ayuning Tyas', nim: '25112104031', role: 'Kurasi Video & Audio Narasi', photo: 'assets/images/team-4.jpg' },
    { name: 'Aditya Nova Nugraha', nim: '25112104087', role: 'Pengembang Interaktivitas & Game', photo: 'assets/images/team-5.jpg' }
  ],
  developerOrg: 'Dikembangkan oleh mahasiswa Program Studi S1 Teknologi Pendidikan, Universitas Negeri Surabaya.',

  /* 4 Pertanyaan Refleksi Wajib */
  reflectionQuestions: [
    {
      id: 'r1',
      question: 'Apakah kamu sudah memahami cara membaca dan menulis bilangan cacah sampai 100.000?',
      type: 'choice-note',
      choices: ['Sangat Paham', 'Cukup Paham', 'Masih Perlu Belajar Lagi'],
      placeholder: 'Ceritakan sedikit contoh bilangan yang sudah kamu pahami (opsional)...'
    },
    {
      id: 'r2',
      question: 'Apakah kamu dapat menyelesaikan soal penjumlahan dan pengurangan dengan benar?',
      type: 'choice-note',
      choices: ['Ya, Sudah Bisa', 'Bisa dengan Bantuan', 'Masih Bingung Teknik Meminjam/Menyimpan'],
      placeholder: 'Tulis bagian yang paling kamu sukai atau ingin dilatih lagi (opsional)...'
    },
    {
      id: 'r3',
      question: 'Apakah kamu dapat menerapkan penjumlahan dan pengurangan dalam kegiatan berbelanja?',
      type: 'choice-note',
      choices: ['Ya, Sangat Bisa', 'Cukup Bisa', 'Masih Perlu Latihan'],
      placeholder: 'Contoh pengalaman belanjamu (opsional)...'
    },
    {
      id: 'r4',
      question: 'Bagian materi apa yang masih sulit kamu pahami?',
      type: 'text-chips',
      chips: [
        'Membaca & menulis bilangan',
        'Menentukan nilai tempat',
        'Penjumlahan bersusun',
        'Pengurangan teknik meminjam',
        'Menghitung kembalian belanja',
        'Semua sudah paham!'
      ],
      placeholder: 'Tuliskan bagian materi yang menurutmu masih sulit, atau ceritakan perasaanmu setelah belajar...'
    }
  ],

  /* Slot Narasi Audio (Prinsip Mayer: Modality & Voice)
     Jika file MP3 tersedia di folder assets/audio/, sistem otomatis memutarnya;
     jika belum tersedia, otomatis menggunakan suara sintesis bahasa Indonesia (id-ID). */
  narrationScripts: {
    title: {
      audioSrc: 'assets/audio/narasi-judul.mp3',
      text: 'Halo, teman-teman! Selamat datang di Petualangan Belajar Matematika! Ayo tekan tombol Ayo Belajar!'
    },
    identity: {
      audioSrc: 'assets/audio/narasi-identitas.mp3',
      text: 'Kenalan dulu yuk! Kami teman penjelajah belajarmu. Tulis nama dan kelasmu terlebih dahulu ya, lalu tekan Play!'
    },
    menu: {
      audioSrc: 'assets/audio/narasi-menu.mp3',
      text: 'Ini dia Menu Petualangan! Kamu bisa memilih Pendahuluan, Tujuan Pembelajaran, Materi, Kuis, Video, Profil Pengembang, atau Refleksi.'
    },
    intro: {
      audioSrc: 'assets/audio/narasi-pendahuluan.mp3',
      text: 'Halo! Dalam petualangan ini kita akan belajar bilangan cacah sampai seratus ribu, penjumlahan, pengurangan, dan menerapkannya saat berbelanja!'
    },
    objectives: {
      audioSrc: 'assets/audio/narasi-tujuan.mp3',
      text: 'Ada dua tujuan pembelajaran utama kita hari ini. Pertama, memahami bilangan cacah sampai seratus ribu. Kedua, melakukan penjumlahan dan pengurangan dalam kehidupan sehari-hari.'
    },
    pemantik: {
      audioSrc: 'assets/audio/narasi-pemantik.mp3',
      text: 'Sebelum masuk ke materi, coba jawab pertanyaan pemantik dari kami dulu ya!'
    }
  }
};
