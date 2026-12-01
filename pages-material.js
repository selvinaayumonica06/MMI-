/* ==========================================================================
   HALAMAN MATERI PEMBELAJARAN (Scene 6 Pertanyaan Pemantik + Scene 7 Materi)
   Menerapkan seluruh 11 Prinsip Multimedia Learning Richard E. Mayer.
   ========================================================================== */

(function () {
  const { PBM_DATA, PBM_STATE, PBM_AUDIO, PBM_ICONS, PBM_BIMO } = window;

  let activeTopicIdx = 0;
  let activeSubStep = 0;

  /* ------------------------------------------------------------------------
     SCENE 6: PERTANYAAN PEMANTIK (Pre-training & Engagement)
     ------------------------------------------------------------------------ */
  function renderPemantik(root, nav) {
    root.classList.remove('is-fullbleed');
    const st = PBM_STATE.get();
    const chosen = st.starterAnswered;

    const options = [
      { id: '1', label: 'Total belanja Rp15.000 dan sisa uang Rp35.000', correct: true },
      { id: '2', label: 'Total belanja Rp18.000 dan sisa uang Rp32.000', correct: false },
      { id: '3', label: 'Total belanja Rp15.000 dan sisa uang Rp45.000', correct: false }
    ];

    root.innerHTML = `
      <div class="page-header">
        <div class="title-banner">MATERI PEMBELAJARAN • PEMANTIK</div>
      </div>
      <div class="two-col-stage">
        <div class="wood-panel" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <span style="background:var(--yellow-soft);border:2.5px solid var(--yellow-gold);color:var(--wood-dark);padding:6px 16px;border-radius:999px;font-weight:800;font-size:16px;">
              Pertanyaan Pemantik Sebelum Belajar
            </span>
            <button id="btn-narasi-pemantik" class="btn-green" type="button" style="font-size:16px;padding:8px 16px;">
              ${PBM_ICONS.audioOn(18)} Dengarkan Soal
            </button>
          </div>

          <div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:18px;align-items:center;">
            <div class="info-box" style="margin:0;">
              <p style="font-size:21px;font-weight:800;line-height:1.45;margin:0;color:var(--ink-dark);">
                Kamu membawa uang <strong>Rp50.000</strong> ke toko alat tulis.
                Lalu kamu membeli <strong>buku Rp12.000</strong> dan <strong>pensil Rp3.000</strong>.
                Berapa total belanjamu dan sisa uangmu sekarang?
              </p>
            </div>
            <div style="display:flex;justify-content:center;gap:10px;align-items:center;background:#fff;border:3px solid var(--cream-border);border-radius:18px;padding:10px;">
              ${PBM_ICONS.shopItemSvg('book', 54)}
              ${PBM_ICONS.shopItemSvg('pencil', 54)}
              ${PBM_ICONS.rupiahNoteSvg('Rp50.000', '#3b82d6', 92)}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${options
              .map((o) => {
                let cls = '';
                if (chosen === o.id) cls = o.correct ? 'is-correct' : 'is-wrong';
                return `
                  <button class="btn-answer-card ${cls}" data-pemantik="${o.id}" type="button">
                    <span class="answer-letter">${o.id}</span>
                    <span>${o.label}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div id="pemantik-feedback" style="display:${chosen ? 'flex' : 'none'};align-items:center;justify-content:space-between;gap:14px;background:${chosen === '1' ? 'var(--success-soft)' : 'var(--yellow-soft)'};border:3px solid ${chosen === '1' ? 'var(--success-main)' : 'var(--yellow-gold)'};border-radius:16px;padding:12px 18px;">
            <span style="font-size:18px;font-weight:800;">
              ${
                chosen === '1'
                  ? 'Hebat! Rp12.000 + Rp3.000 = Rp15.000, lalu Rp50.000 − Rp15.000 = Rp35.000. Yuk kita pelajari materinya!'
                  : 'Bagus sudah mencoba! Jawabannya adalah total Rp15.000 dan sisa Rp35.000. Ayo kita pelajari caranya di halaman Materi!'
              }
            </span>
            <button id="btn-go-materi" class="btn-wood" type="button" style="font-size:19px;padding:10px 22px;flex-shrink:0;">
              Masuk ke Materi ${PBM_ICONS.next(18)}
            </button>
          </div>
        </div>

        <div>
          ${PBM_EXPLORERS.render({
            character: 'boy',
            pose: chosen ? 'cheer' : 'think',
            height: 295,
            compact: true,
            bubble: chosen
              ? 'Keren! Sekarang ayo masuk ke materi untuk menguasai semua langkahnya!'
              : 'Coba tebak dulu jawaban yang paling tepat sebelum kita membuka materi!'
          })}
        </div>
      </div>
    `;

    document.getElementById('btn-narasi-pemantik').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_AUDIO.playNarration(PBM_DATA.narrationScripts.pemantik);
    });

    root.querySelectorAll('[data-pemantik]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pemantik');
        const isCorrect = id === '1';
        if (isCorrect) PBM_AUDIO.playCorrect();
        else PBM_AUDIO.playWrong();
        PBM_STATE.setStarterAnswer(id);
        renderPemantik(root, nav);
      });
    });

    const goBtn = document.getElementById('btn-go-materi');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        nav.go('material');
      });
    }
  }

  /* ------------------------------------------------------------------------
     SCENE 7: PENYAJIAN MATERI BERTAHAP (4 TOPIK)
     ------------------------------------------------------------------------ */
  function getTopicSteps(topicIdx) {
    if (topicIdx === 0) {
      return [
        {
          title: '1. Pengertian Bilangan Cacah',
          narration: 'Bilangan cacah adalah bilangan yang dimulai dari nol, lalu satu, dua, tiga, dan seterusnya berupa bilangan bulat positif.',
          render: () => `
            <div class="mayer-split">
              <div>
                <div class="info-box">
                  <h4 style="font-family:var(--font-display);font-size:23px;margin:0 0 8px;color:var(--sky-dark);">
                    Apa itu Bilangan Cacah?
                  </h4>
                  <p style="font-size:19px;line-height:1.5;margin:0;">
                    <strong>Bilangan cacah</strong> adalah bilangan yang dimulai dari <strong>0 (nol)</strong> dan dilanjutkan dengan bilangan bulat positif:
                  </p>
                  <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
                    ${['0', '1', '2', '3', '4', '...', '100.000']
                      .map(
                        (n, idx) =>
                          `<span style="padding:8px 14px;border-radius:14px;background:${idx === 0 ? 'var(--yellow-bright)' : 'var(--cream-warm)'};border:2.5px solid var(--wood-main);font-family:var(--font-display);font-size:22px;">${n}</span>`
                      )
                      .join('')}
                  </div>
                </div>
                <div class="info-box info-box-green" style="margin-bottom:0;">
                  <strong style="font-size:18px;color:var(--green-dark);">Ingat ya! (Pre-training):</strong>
                  <p style="margin:6px 0 0;font-size:18px;">
                    Bilangan cacah <strong>tidak memiliki angka negatif</strong> dan <strong>tidak berupa pecahan/desimal</strong>. Contohnya harga barang di toko seperti Rp12.000 atau jumlah buku 65.000!
                  </p>
                </div>
              </div>
              <div class="calc-board">
                <div style="font-family:var(--font-display);font-size:21px;color:var(--wood-dark);">
                  Contoh Bilangan Cacah di Sekitar Kita
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;">
                  <div style="background:var(--sky-soft);border:2.5px solid var(--sky-main);border-radius:16px;padding:12px;text-align:center;">
                    ${PBM_ICONS.shopItemSvg('rice', 54)}
                    <div style="font-weight:800;font-size:16px;">Harga Nasi</div>
                    <div style="font-family:var(--font-display);font-size:22px;color:var(--sky-dark);">Rp12.000</div>
                  </div>
                  <div style="background:var(--yellow-soft);border:2.5px solid var(--yellow-gold);border-radius:16px;padding:12px;text-align:center;">
                    ${PBM_ICONS.shopItemSvg('bag', 54)}
                    <div style="font-weight:800;font-size:16px;">Harga Tas</div>
                    <div style="font-family:var(--font-display);font-size:22px;color:var(--wood-dark);">Rp32.000</div>
                  </div>
                </div>
                <div style="font-size:16px;font-weight:700;color:var(--ink-muted);text-align:center;">
                  Mulai dari 0 sampai 100.000, titik (.) dipakai memisahkan ribuan.
                </div>
              </div>
            </div>
          `
        },
        {
          title: '2. Membaca Bilangan Cacah sampai 100.000',
          narration: 'Klik salah satu kartu bilangan untuk mendengar cara membacanya dengan benar!',
          render: () => `
            <div style="margin-bottom:10px;font-size:18px;font-weight:700;">
              Klik setiap kartu bilangan di bawah ini untuk melihat pengelompokan ribuan dan mendengarkan cara membacanya:
            </div>
            <div class="example-chip-grid">
              ${PBM_DATA.readingExamples
                .map(
                  (ex, i) => `
                  <button class="number-card" data-read-idx="${i}" type="button">
                    <div>
                      <div class="number-big">${ex.num}</div>
                      <div style="font-size:15px;font-weight:700;color:var(--sky-dark);">${ex.words}</div>
                      <div style="font-size:13px;font-weight:700;color:var(--ink-muted);">${ex.hint}</div>
                    </div>
                    <span class="btn-green" style="padding:8px 12px;font-size:14px;">
                      ${PBM_ICONS.audioOn(16)} Baca
                    </span>
                  </button>
                `
                )
                .join('')}
            </div>
          `,
          bind: (root) => {
            root.querySelectorAll('[data-read-idx]').forEach((btn) => {
              btn.addEventListener('click', () => {
                root.querySelectorAll('[data-read-idx]').forEach((b) => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                const ex = PBM_DATA.readingExamples[Number(btn.getAttribute('data-read-idx'))];
                PBM_AUDIO.playClick();
                PBM_AUDIO.playNarration(`Bilangan ${ex.num.replace(/\./g, '')} dibaca: ${ex.words}`);
              });
            });
          }
        },
        {
          title: '3. Menuliskan Bilangan Cacah',
          narration: 'Untuk menuliskan bilangan, kelompokkan bagian ribuan di depan titik, lalu tiga angka di belakang titik!',
          render: () => `
            <div class="mayer-split">
              <div>
                <div class="info-box info-box-yellow">
                  <strong style="font-size:19px;color:var(--wood-dark);">Aturan Menulis Bilangan Ribuan:</strong>
                  <p style="margin:6px 0 0;font-size:18px;line-height:1.45;">
                    Pisahkan <strong>3 angka dari kanan</strong> menggunakan tanda titik (<strong>.</strong>). Jika ada nilai yang kosong, isi dengan angka <strong>0</strong>!
                  </p>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${PBM_DATA.writingExamples
                    .map(
                      (ex) => `
                      <div style="background:#fff;border:2.5px solid var(--cream-border);border-radius:14px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
                        <div>
                          <div style="font-size:17px;font-weight:800;">${ex.words}</div>
                          <div style="font-size:14px;color:var(--ink-muted);font-weight:700;">Susunan: ${ex.parts}</div>
                        </div>
                        <div style="font-family:var(--font-display);font-size:26px;color:var(--green-dark);background:var(--green-soft);padding:4px 14px;border-radius:12px;border:2px solid var(--green-main);">
                          ${ex.num}
                        </div>
                      </div>
                    `
                    )
                    .join('')}
                </div>
              </div>
              <div class="calc-board">
                <div style="font-family:var(--font-display);font-size:21px;color:var(--wood-dark);">
                  Coba Uji Penulisanmu!
                </div>
                <p style="margin:0;font-size:17px;font-weight:700;text-align:center;">
                  Bagaimana menuliskan: <br/><span style="color:var(--sky-dark);font-size:20px;">"Enam puluh delapan ribu seratus lima"</span>?
                </p>
                <div style="display:flex;gap:8px;width:100%;justify-content:center;">
                  <input id="try-write-input" class="form-input" style="height:48px;width:190px;text-align:center;font-size:22px;" placeholder="Ketik angka..." />
                  <button id="btn-check-write" class="btn-wood" type="button" style="font-size:18px;padding:8px 18px;">Cek</button>
                </div>
                <div id="try-write-result" style="font-size:16px;font-weight:800;min-height:24px;text-align:center;"></div>
              </div>
            </div>
          `,
          bind: () => {
            const btn = document.getElementById('btn-check-write');
            const inp = document.getElementById('try-write-input');
            const res = document.getElementById('try-write-result');
            if (btn && inp && res) {
              btn.addEventListener('click', () => {
                const val = inp.value.trim().replace(/\s+/g, '');
                if (val === '68.105' || val === '68105') {
                  PBM_AUDIO.playCorrect();
                  res.style.color = 'var(--success-main)';
                  res.textContent = 'Benar sekali! 68.105 (angka 0 di puluhan tetap ditulis).';
                } else {
                  PBM_AUDIO.playWrong();
                  res.style.color = 'var(--danger-main)';
                  res.textContent = 'Belum tepat, ingat 68 ribuan + 1 ratusan + 0 puluhan + 5 satuan = 68.105.';
                }
              });
            }
          }
        },
        {
          title: '4. Menentukan Nilai Tempat (Contoh 37.415)',
          narration: 'Perhatikan bilangan 37.415! Angka 7 berada di kolom ribuan, sehingga nilainya adalah 7.000.',
          render: () => `
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="info-box">
                <span style="font-size:19px;font-weight:800;">
                  Klik salah satu angka pada tabel nilai tempat di bawah ini untuk melihat nilainya!
                </span>
              </div>
              <table class="place-table">
                <thead>
                  <tr>
                    <th class="col-rr">Ratus Ribuan</th>
                    <th class="col-pr">Puluh Ribuan</th>
                    <th class="col-r">Ribuan</th>
                    <th class="col-ra">Ratusan</th>
                    <th class="col-pu">Puluhan</th>
                    <th class="col-sa">Satuan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-pv="0" style="cursor:pointer;color:#adb5bd;">0</td>
                    <td data-pv="30000" data-pv-label="3 Puluh Ribuan = 30.000" style="cursor:pointer;">3</td>
                    <td data-pv="7000" data-pv-label="7 Ribuan = 7.000" class="is-highlight" style="cursor:pointer;">7</td>
                    <td data-pv="400" data-pv-label="4 Ratusan = 400" style="cursor:pointer;">4</td>
                    <td data-pv="10" data-pv-label="1 Puluhan = 10" style="cursor:pointer;">1</td>
                    <td data-pv="5" data-pv-label="5 Satuan = 5" style="cursor:pointer;">5</td>
                  </tr>
                </tbody>
              </table>
              <div id="pv-callout" class="info-box info-box-yellow" style="margin:0;text-align:center;font-size:21px;font-weight:800;">
                Pada bilangan <span style="color:var(--wood-dark);font-size:25px;">37.415</span>, angka <strong>7</strong> menempati nilai tempat <strong>Ribuan</strong> sehingga nilainya adalah <span style="color:var(--danger-main);font-size:25px;">7.000</span>.
              </div>
            </div>
          `,
          bind: (root) => {
            const callout = document.getElementById('pv-callout');
            root.querySelectorAll('[data-pv-label]').forEach((cell) => {
              cell.addEventListener('click', () => {
                PBM_AUDIO.playClick();
                root.querySelectorAll('[data-pv]').forEach((c) => c.classList.remove('is-highlight'));
                cell.classList.add('is-highlight');
                const lbl = cell.getAttribute('data-pv-label');
                callout.innerHTML = `Angka <strong>${cell.textContent}</strong> pada bilangan 37.415 bernilai <span style="color:var(--sky-dark);font-size:24px;">${lbl}</span>!`;
              });
            });
          }
        },
        {
          title: '5. Menyusun & Menguraikan Bilangan (52.684)',
          narration: 'Bilangan 52.684 dapat diuraikan menjadi 50.000 ditambah 2.000 ditambah 600 ditambah 80 ditambah 4.',
          render: () => `
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="calc-board">
                <div style="font-size:19px;font-weight:800;color:var(--ink-muted);">Bentuk Penguraian Bilangan:</div>
                <div style="font-family:var(--font-display);font-size:48px;color:var(--wood-dark);">52.684</div>
                <div style="font-size:26px;font-weight:900;color:var(--green-dark);">=</div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;">
                  <span style="padding:10px 16px;border-radius:16px;background:#e7f5ff;border:3px solid #1d7ec2;font-family:var(--font-display);font-size:26px;">50.000</span>
                  <span style="font-size:24px;font-weight:900;">+</span>
                  <span style="padding:10px 16px;border-radius:16px;background:#e6f7ea;border:3px solid #2b8a3e;font-family:var(--font-display);font-size:26px;">2.000</span>
                  <span style="font-size:24px;font-weight:900;">+</span>
                  <span style="padding:10px 16px;border-radius:16px;background:#fff6cc;border:3px solid #f59f00;font-family:var(--font-display);font-size:26px;">600</span>
                  <span style="font-size:24px;font-weight:900;">+</span>
                  <span style="padding:10px 16px;border-radius:16px;background:#fff0e6;border:3px solid #e8590c;font-family:var(--font-display);font-size:26px;">80</span>
                  <span style="font-size:24px;font-weight:900;">+</span>
                  <span style="padding:10px 16px;border-radius:16px;background:#fde8e6;border:3px solid #d9483b;font-family:var(--font-display);font-size:26px;">4</span>
                </div>
              </div>
              <div class="info-box info-box-green" style="margin:0;">
                <strong style="font-size:18px;color:var(--green-dark);">Menyusun Kembali:</strong>
                <span style="font-size:18px;"> Jika kamu menyusun <strong>50.000 + 2.000 + 600 + 80 + 4</strong>, maka hasilnya kembali menjadi <strong>52.684</strong>!</span>
              </div>
            </div>
          `
        }
      ];
    }

    if (topicIdx === 1) {
      return [
        {
          title: '1. Konsep Penjumlahan Bilangan Cacah',
          narration: 'Penjumlahan adalah operasi menggabungkan dua atau lebih jumlah bilangan menjadi satu jumlah total.',
          render: () => `
            <div class="mayer-split">
              <div class="info-box">
                <h4 style="font-family:var(--font-display);font-size:24px;margin:0 0 8px;color:var(--sky-dark);">
                  Apa itu Penjumlahan?
                </h4>
                <p style="font-size:19px;line-height:1.5;margin:0;">
                  <strong>Penjumlahan (+)</strong> berarti menggabungkan dua kelompok bilangan atau lebih untuk mengetahui <strong>jumlah total</strong> seluruhnya.
                </p>
                <p style="font-size:18px;margin:10px 0 0;color:var(--green-dark);font-weight:800;">
                  Kata kunci soal cerita: "jumlah seluruhnya", "total belanja", "digabung", "ditambah".
                </p>
              </div>
              <div class="calc-board">
                <div style="font-weight:800;font-size:18px;color:var(--wood-dark);">Contoh Sederhana:</div>
                <div style="display:flex;align-items:center;gap:14px;font-family:var(--font-display);font-size:32px;">
                  <span style="background:var(--sky-soft);padding:10px 16px;border-radius:14px;border:3px solid var(--sky-main);">12.000</span>
                  <span>+</span>
                  <span style="background:var(--yellow-soft);padding:10px 16px;border-radius:14px;border:3px solid var(--yellow-gold);">6.000</span>
                  <span>=</span>
                  <span style="background:var(--green-soft);padding:10px 16px;border-radius:14px;border:3px solid var(--green-main);color:var(--green-dark);">18.000</span>
                </div>
              </div>
            </div>
          `
        },
        {
          title: '2. Penjumlahan Berdasarkan Nilai Tempat (12.000 + 6.000)',
          narration: 'Susun angka lurus sesuai nilai tempatnya! Satuan lurus satuan, ribuan lurus ribuan.',
          render: () => buildColumnMathHtml({
            op: '+',
            top: ['1', '2', '0', '0', '0'],
            bottom: ['', '6', '0', '0', '0'],
            result: ['1', '8', '0', '0', '0'],
            activeCols: [1, 2, 3, 4],
            caption: 'Sejajarkan nilai tempat: 2 ribuan + 6 ribuan = 8 ribuan, sehingga 12.000 + 6.000 = 18.000.'
          })
        },
        {
          title: '3. Penjumlahan sampai 100.000 (24.350 + 13.425)',
          narration: 'Mari hitung 24.350 ditambah 13.425 bertahap mulai dari kolom satuan di paling kanan!',
          render: () => `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div id="add-step-container"></div>
              <div style="display:flex;justify-content:center;gap:10px;">
                <button id="btn-add-step-prev" class="btn-green" type="button" style="font-size:17px;">Langkah Sebelumnya</button>
                <button id="btn-add-step-next" class="btn-wood" type="button" style="font-size:17px;">Langkah Berikutnya</button>
              </div>
            </div>
          `,
          bind: () => {
            let step = 0;
            const steps = [
              { col: 4, note: 'Langkah 1 (Satuan): 0 + 5 = 5' },
              { col: 3, note: 'Langkah 2 (Puluhan): 5 + 2 = 7' },
              { col: 2, note: 'Langkah 3 (Ratusan): 3 + 4 = 7' },
              { col: 1, note: 'Langkah 4 (Ribuan): 4 + 3 = 7' },
              { col: 0, note: 'Langkah 5 (Puluh Ribuan): 2 + 1 = 3 → Hasil akhir: 37.775!' }
            ];
            const renderStep = () => {
              const cur = steps[step];
              const resArr = ['3', '7', '7', '7', '5'].map((d, i) => (i >= cur.col ? d : '?'));
              document.getElementById('add-step-container').innerHTML = buildColumnMathHtml({
                op: '+',
                top: ['2', '4', '3', '5', '0'],
                bottom: ['1', '3', '4', '2', '5'],
                result: resArr,
                activeCols: [cur.col],
                caption: cur.note
              });
            };
            renderStep();
            document.getElementById('btn-add-step-next').addEventListener('click', () => {
              PBM_AUDIO.playClick();
              step = Math.min(steps.length - 1, step + 1);
              renderStep();
            });
            document.getElementById('btn-add-step-prev').addEventListener('click', () => {
              PBM_AUDIO.playClick();
              step = Math.max(0, step - 1);
              renderStep();
            });
          }
        },
        {
          title: '4. Penerapan Penjumlahan (Belanja Rina)',
          narration: 'Rina membeli buku seharga Rp12.000 dan pensil seharga Rp3.000. Jadi total belanjanya Rp15.000.',
          render: () => `
            <div class="mayer-split">
              <div class="info-box info-box-yellow" style="margin:0;">
                <h4 style="font-family:var(--font-display);font-size:23px;margin:0 0 8px;color:var(--wood-dark);">
                  Cerita Belanja Rina
                </h4>
                <p style="font-size:19px;line-height:1.5;margin:0 0 12px;">
                  Rina pergi ke toko alat tulis. Ia membeli sebuah <strong>buku seharga Rp12.000</strong> dan sebuah <strong>pensil seharga Rp3.000</strong>. Berapa total belanja Rina?
                </p>
                <div style="display:flex;gap:14px;align-items:center;background:#fff;padding:12px;border-radius:16px;border:2.5px solid var(--cream-border);">
                  <div style="text-align:center;">${PBM_ICONS.shopItemSvg('book', 56)}<div style="font-weight:800;">Rp12.000</div></div>
                  <span style="font-size:28px;font-weight:900;">+</span>
                  <div style="text-align:center;">${PBM_ICONS.shopItemSvg('pencil', 56)}<div style="font-weight:800;">Rp3.000</div></div>
                  <span style="font-size:28px;font-weight:900;">=</span>
                  <div style="text-align:center;">${PBM_ICONS.basket(56)}<div style="font-weight:900;color:var(--green-dark);font-size:20px;">Rp15.000</div></div>
                </div>
              </div>
              <div>
                ${buildColumnMathHtml({
                  op: '+',
                  top: ['1', '2', '0', '0', '0'],
                  bottom: ['', '3', '0', '0', '0'],
                  result: ['1', '5', '0', '0', '0'],
                  activeCols: [1],
                  caption: 'Total belanja Rina adalah Rp15.000.'
                })}
              </div>
            </div>
          `
        }
      ];
    }

    if (topicIdx === 2) {
      return [
        {
          title: '1. Konsep Pengurangan Bilangan Cacah',
          narration: 'Pengurangan digunakan untuk mengetahui selisih atau sisa suatu jumlah setelah diambil.',
          render: () => `
            <div class="mayer-split">
              <div class="info-box">
                <h4 style="font-family:var(--font-display);font-size:24px;margin:0 0 8px;color:var(--danger-main);">
                  Apa itu Pengurangan?
                </h4>
                <p style="font-size:19px;line-height:1.5;margin:0;">
                  <strong>Pengurangan (−)</strong> digunakan untuk mengetahui <strong>selisih</strong> antara dua bilangan atau mengetahui <strong>sisa</strong> suatu jumlah setelah dikurangi.
                </p>
                <p style="font-size:18px;margin:10px 0 0;color:var(--wood-dark);font-weight:800;">
                  Kata kunci soal cerita: "sisa uang", "selisih", "kembalian", "dipindahkan".
                </p>
              </div>
              <div class="calc-board">
                <div style="font-weight:800;font-size:18px;color:var(--wood-dark);">Contoh Dasar:</div>
                <div style="display:flex;align-items:center;gap:12px;font-family:var(--font-display);font-size:30px;">
                  <span style="background:var(--sky-soft);padding:10px 14px;border-radius:14px;border:3px solid var(--sky-main);">15.000</span>
                  <span>−</span>
                  <span style="background:var(--danger-soft);padding:10px 14px;border-radius:14px;border:3px solid var(--danger-main);">5.000</span>
                  <span>=</span>
                  <span style="background:var(--green-soft);padding:10px 14px;border-radius:14px;border:3px solid var(--green-main);color:var(--green-dark);">10.000</span>
                </div>
              </div>
            </div>
          `
        },
        {
          title: '2. Pengurangan Berdasarkan Nilai Tempat (15.000 − 5.000)',
          narration: 'Sejajarkan angka sesuai nilai tempat, lalu kurangkan dari kanan ke kiri.',
          render: () => buildColumnMathHtml({
            op: '−',
            top: ['1', '5', '0', '0', '0'],
            bottom: ['', '5', '0', '0', '0'],
            result: ['1', '0', '0', '0', '0'],
            activeCols: [1],
            caption: 'Pada kolom ribuan: 5 − 5 = 0. Jadi 15.000 − 5.000 = 10.000.'
          })
        },
        {
          title: '3. Pengurangan Teknik Meminjam (65.000 − 27.500)',
          narration: 'Jika angka atas lebih kecil dari angka bawah, kita gunakan teknik meminjam dari nilai tempat di sebelah kirinya!',
          render: () => `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div id="sub-step-container"></div>
              <div style="display:flex;justify-content:center;gap:10px;">
                <button id="btn-sub-step-prev" class="btn-green" type="button" style="font-size:17px;">Langkah Sebelumnya</button>
                <button id="btn-sub-step-next" class="btn-wood" type="button" style="font-size:17px;">Langkah Berikutnya</button>
              </div>
            </div>
          `,
          bind: () => {
            let step = 0;
            const steps = [
              { col: 4, borrowCols: [], note: 'Langkah 1 (Satuan & Puluhan): 0 − 0 = 0 dan 0 − 0 = 0.' },
              { col: 2, borrowCols: [1, 2], badges: { 1: '4', 2: '10' }, note: 'Langkah 2 (Ratusan): 0 tidak cukup dikurangi 5! Pinjam 1 ribuan dari 5 (sisa 4), sehingga 0 menjadi 10 → 10 − 5 = 5.' },
              { col: 1, borrowCols: [0, 1], badges: { 0: '5', 1: '14' }, note: 'Langkah 3 (Ribuan): 4 tidak cukup dikurangi 7! Pinjam 1 dari 6 (sisa 5), sehingga 4 menjadi 14 → 14 − 7 = 7.' },
              { col: 0, borrowCols: [0], badges: { 0: '5' }, note: 'Langkah 4 (Puluh Ribuan): 5 − 2 = 3 → Hasil akhir: 37.500!' }
            ];
            const renderStep = () => {
              const cur = steps[step];
              const resArr = ['3', '7', '5', '0', '0'].map((d, i) => {
                if (step === 0 && i >= 3) return d;
                if (step === 1 && i >= 2) return d;
                if (step === 2 && i >= 1) return d;
                if (step === 3) return d;
                return '?';
              });
              document.getElementById('sub-step-container').innerHTML = buildColumnMathHtml({
                op: '−',
                top: ['6', '5', '0', '0', '0'],
                bottom: ['2', '7', '5', '0', '0'],
                result: resArr,
                activeCols: [cur.col],
                borrowCols: cur.borrowCols,
                badges: cur.badges || {},
                caption: cur.note
              });
            };
            renderStep();
            document.getElementById('btn-sub-step-next').addEventListener('click', () => {
              PBM_AUDIO.playClick();
              step = Math.min(steps.length - 1, step + 1);
              renderStep();
            });
            document.getElementById('btn-sub-step-prev').addEventListener('click', () => {
              PBM_AUDIO.playClick();
              step = Math.max(0, step - 1);
              renderStep();
            });
          }
        },
        {
          title: '4. Penerapan Pengurangan (Uang Doni)',
          narration: 'Doni memiliki uang Rp50.000 dan membeli tas seharga Rp32.000. Sisa uang Doni adalah Rp18.000.',
          render: () => `
            <div class="mayer-split">
              <div class="info-box info-box-yellow" style="margin:0;">
                <h4 style="font-family:var(--font-display);font-size:23px;margin:0 0 8px;color:var(--wood-dark);">
                  Cerita Belanja Doni
                </h4>
                <p style="font-size:19px;line-height:1.5;margin:0 0 12px;">
                  Doni memiliki uang <strong>Rp50.000</strong>. Ia membeli sebuah <strong>tas seharga Rp32.000</strong>. Berapa sisa uang Doni sekarang?
                </p>
                <div style="display:flex;gap:12px;align-items:center;justify-content:center;background:#fff;padding:12px;border-radius:16px;border:2.5px solid var(--cream-border);">
                  <div>${PBM_ICONS.rupiahNoteSvg('Rp50.000', '#3b82d6', 96)}</div>
                  <span style="font-size:28px;font-weight:900;">−</span>
                  <div style="text-align:center;">${PBM_ICONS.shopItemSvg('bag', 54)}<div style="font-weight:800;">Rp32.000</div></div>
                  <span style="font-size:28px;font-weight:900;">=</span>
                  <div style="font-weight:900;color:var(--green-dark);font-size:22px;">Rp18.000</div>
                </div>
              </div>
              <div>
                ${buildColumnMathHtml({
                  op: '−',
                  top: ['5', '0', '0', '0', '0'],
                  bottom: ['3', '2', '0', '0', '0'],
                  result: ['1', '8', '0', '0', '0'],
                  activeCols: [0, 1],
                  borrowCols: [0, 1],
                  badges: { 0: '4', 1: '10' },
                  caption: 'Pinjam 1 dari 5 menjadi 10 − 2 = 8, lalu 4 − 3 = 1. Sisa uang Doni Rp18.000!'
                })}
              </div>
            </div>
          `
        }
      ];
    }

    // Topik 4: Penerapan dalam Kehidupan Sehari-hari (5 pembahasan wajib)
    return [
      {
        title: '1 & 2. Membeli Makanan & Menghitung Total Belanja (Mira)',
        narration: 'Mira membeli nasi Rp12.000 dan jus Rp6.000. Jadi total belanja Mira adalah Rp18.000.',
        render: () => `
          <div class="mayer-split">
            <div class="info-box">
              <h4 style="font-family:var(--font-display);font-size:23px;margin:0 0 8px;color:var(--sky-dark);">
                Membeli Makanan &amp; Menghitung Total Belanja
              </h4>
              <p style="font-size:19px;line-height:1.5;margin:0 0 10px;">
                Saat membeli beberapa makanan atau barang, kita <strong>menjumlahkan seluruh harga barang</strong> untuk mengetahui total belanja.
              </p>
              <div class="info-box info-box-yellow" style="margin:0;">
                <strong>Contoh Mira:</strong><br/>
                Mira membeli <strong>nasi Rp12.000</strong> dan <strong>jus Rp6.000</strong>.<br/>
                Total belanja = Rp12.000 + Rp6.000 = <strong style="color:var(--green-dark);font-size:22px;">Rp18.000</strong>.
              </div>
            </div>
            <div class="calc-board">
              <div style="display:flex;gap:14px;align-items:center;">
                <div style="text-align:center;">${PBM_ICONS.shopItemSvg('rice', 64)}<div style="font-weight:800;">Nasi Rp12.000</div></div>
                <span style="font-size:28px;font-weight:900;">+</span>
                <div style="text-align:center;">${PBM_ICONS.shopItemSvg('juice', 64)}<div style="font-weight:800;">Jus Rp6.000</div></div>
              </div>
              <div style="width:100%;border-top:2.5px dashed var(--cream-border);padding-top:10px;text-align:center;font-family:var(--font-display);font-size:28px;color:var(--green-dark);">
                Total = Rp18.000
              </div>
            </div>
          </div>
        `
      },
      {
        title: '3. Menghitung Jumlah Uang',
        narration: 'Klik pecahan uang Rupiah di bawah ini untuk berlatih menghitung jumlah uang di dompetmu!',
        render: () => `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="info-box" style="margin:0;">
              <strong>Menghitung Jumlah Uang:</strong> Jumlahkan nilai setiap lembar uang yang kamu miliki. Klik lembar uang untuk menambahkannya ke dompet latihan!
            </div>
            <div style="display:grid;grid-template-columns:1.2fr 0.8fr;gap:16px;align-items:center;">
              <div class="money-grid">
                ${PBM_DATA.moneyDenominations
                  .map(
                    (m) => `
                    <button class="money-bill-btn" data-add-money="${m.value}" type="button">
                      ${PBM_ICONS.rupiahNoteSvg(m.label, m.color, 110)}
                      <span>+ ${m.label}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
              <div class="calc-board">
                <div style="font-weight:800;font-size:17px;color:var(--ink-muted);">Total Uang di Dompet:</div>
                <div id="money-counter-val" style="font-family:var(--font-display);font-size:38px;color:var(--green-dark);">Rp0</div>
                <button id="btn-reset-money" class="btn-green" type="button" style="font-size:16px;padding:8px 18px;">Ulangi Hitung</button>
              </div>
            </div>
          </div>
        `,
        bind: (root) => {
          let total = 0;
          const out = document.getElementById('money-counter-val');
          root.querySelectorAll('[data-add-money]').forEach((btn) => {
            btn.addEventListener('click', () => {
              PBM_AUDIO.playCoin();
              total += Number(btn.getAttribute('data-add-money'));
              if (out) out.textContent = PBM_ICONS.formatRp(total);
            });
          });
          const rst = document.getElementById('btn-reset-money');
          if (rst) {
            rst.addEventListener('click', () => {
              PBM_AUDIO.playClick();
              total = 0;
              if (out) out.textContent = 'Rp0';
            });
          }
        }
      },
      {
        title: '4. Menentukan Uang Kembalian (Rani)',
        narration: 'Rani membayar belanja Rp18.000 dengan uang Rp50.000, sehingga ia memperoleh kembalian Rp32.000.',
        render: () => `
          <div class="mayer-split">
            <div class="info-box info-box-green" style="margin:0;">
              <h4 style="font-family:var(--font-display);font-size:23px;margin:0 0 8px;color:var(--green-dark);">
                Rumus Uang Kembalian
              </h4>
              <p style="font-size:20px;font-weight:800;background:#fff;padding:10px 14px;border-radius:14px;border:2.5px solid var(--green-main);text-align:center;">
                Kembalian = Uang Dibayar − Total Belanja
              </p>
              <p style="font-size:19px;line-height:1.5;margin:10px 0 0;">
                <strong>Contoh Rani:</strong><br/>
                Rani membayar belanja <strong>Rp18.000</strong> dengan uang <strong>Rp50.000</strong>.<br/>
                Kembalian = Rp50.000 − Rp18.000 = <strong style="color:var(--green-dark);font-size:22px;">Rp32.000</strong>.
              </p>
            </div>
            <div>
              ${buildColumnMathHtml({
                op: '−',
                top: ['5', '0', '0', '0', '0'],
                bottom: ['1', '8', '0', '0', '0'],
                result: ['3', '2', '0', '0', '0'],
                activeCols: [0, 1],
                borrowCols: [0, 1],
                badges: { 0: '4', 1: '10' },
                caption: 'Uang kembalian yang diterima Rani adalah Rp32.000.'
              })}
            </div>
          </div>
        `
      },
      {
        title: '5. Menentukan Kecukupan Uang (Riko)',
        narration: 'Riko memiliki uang Rp35.000, sedangkan harga tas Rp42.000. Riko masih membutuhkan tambahan uang Rp7.000.',
        render: () => `
          <div class="mayer-split">
            <div class="info-box info-box-yellow" style="margin:0;">
              <h4 style="font-family:var(--font-display);font-size:23px;margin:0 0 8px;color:var(--wood-dark);">
                Menentukan Kecukupan Uang
              </h4>
              <p style="font-size:18px;line-height:1.45;margin:0 0 10px;">
                • Jika <strong>Uang ≥ Harga</strong>, uangmu <strong>Cukup</strong>!<br/>
                • Jika <strong>Uang &lt; Harga</strong>, uangmu <strong>Belum Cukup</strong>. Kekurangannya = <strong>Harga − Uang</strong>.
              </p>
              <div style="background:#fff;border:2.5px solid var(--danger-main);border-radius:14px;padding:12px;">
                <strong>Contoh Riko:</strong><br/>
                Riko memiliki uang <strong>Rp35.000</strong>, sedangkan harga tas <strong>Rp42.000</strong>.<br/>
                Tambahan uang yang dibutuhkan = Rp42.000 − Rp35.000 = <strong style="color:var(--danger-main);font-size:22px;">Rp7.000</strong>.
              </div>
            </div>
            <div class="calc-board">
              ${PBM_ICONS.shopItemSvg('bagGold', 68)}
              <div style="width:100%;">
                <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:4px;">
                  <span>Uang Riko: Rp35.000</span>
                  <span>Harga Tas: Rp42.000</span>
                </div>
                <div style="width:100%;height:26px;background:#fde8e6;border:3px solid var(--wood-dark);border-radius:999px;overflow:hidden;display:flex;">
                  <div style="width:83.3%;background:var(--sky-main);"></div>
                  <div style="width:16.7%;background:var(--danger-main);"></div>
                </div>
                <div style="margin-top:8px;text-align:center;font-weight:800;color:var(--danger-main);font-size:18px;">
                  Masih kurang Rp7.000 untuk membeli tas!
                </div>
              </div>
            </div>
          </div>
        `
      }
    ];
  }

  function buildColumnMathHtml({ op, top, bottom, result, activeCols, borrowCols, badges, caption }) {
    const headers = ['PR', 'R', 'Ra', 'P', 'S'];
    const actSet = new Set(activeCols || []);
    const borSet = new Set(borrowCols || []);
    const badgeMap = badges || {};

    const cell = (val, colIdx, isTop) => {
      const cls = ['calc-cell'];
      if (actSet.has(colIdx)) cls.push('is-active-col');
      if (borSet.has(colIdx) && isTop) cls.push('is-borrow');
      const bdg = isTop && badgeMap[colIdx] ? `<span class="calc-carry-badge">${badgeMap[colIdx]}</span>` : '';
      return `<div class="${cls.join(' ')}">${bdg}${val || ''}</div>`;
    };

    return `
      <div class="calc-board">
        <div class="calc-grid">
          <div></div>
          ${headers.map((h) => `<div style="font-size:13px;font-weight:800;color:var(--ink-muted);">${h}</div>`).join('')}
          <div></div>
          ${top.map((d, i) => cell(d, i, true)).join('')}
          <div style="font-size:32px;color:var(--wood-dark);">${op}</div>
          ${bottom.map((d, i) => cell(d, i, false)).join('')}
          <div class="calc-divider"></div>
          <div></div>
          ${result.map((d, i) => cell(d, i, false)).join('')}
        </div>
        <div style="background:var(--yellow-soft);border:2.5px solid var(--yellow-gold);border-radius:14px;padding:10px 16px;font-size:17px;font-weight:800;text-align:center;width:100%;">
          ${caption}
        </div>
      </div>
    `;
  }

  function renderMaterial(root, nav, params) {
    root.classList.remove('is-fullbleed');
    if (params && typeof params.topicIdx === 'number') {
      activeTopicIdx = params.topicIdx;
      activeSubStep = params.subStep || 0;
    }

    const topic = PBM_DATA.topics[activeTopicIdx];
    PBM_STATE.markTopicVisited(topic.id);
    const steps = getTopicSteps(activeTopicIdx);
    if (activeSubStep >= steps.length) activeSubStep = 0;
    const currentStep = steps[activeSubStep];

    root.innerHTML = `
      <div class="page-header" style="margin-bottom:10px;">
        <div class="title-banner" style="font-size:32px;padding:8px 32px;">MATERI: ${topic.fullTitle.toUpperCase()}</div>
      </div>

      <div class="material-shell">
        <div class="topic-tabs">
          ${PBM_DATA.topics
            .map(
              (t, idx) => `
              <button class="topic-tab ${idx === activeTopicIdx ? 'is-active' : ''}" data-topic-idx="${idx}" type="button">
                <span class="topic-tab-num">${idx + 1}</span>
                <span>${t.shortTitle}</span>
              </button>
            `
            )
            .join('')}
        </div>

        <div class="material-workspace">
          <div class="wood-panel material-card">
            <div class="material-card-top">
              <h3 class="material-sub-title">${currentStep.title}</h3>
              <div style="display:flex;gap:8px;align-items:center;">
                <button id="btn-step-voice" class="btn-green" type="button" style="font-size:15px;padding:8px 14px;">
                  ${PBM_ICONS.audioOn(17)} Narasi
                </button>
                <button id="btn-topic-video" class="btn-wood" type="button" style="font-size:15px;padding:8px 14px;">
                  ${PBM_ICONS.play(16)} Video Topik
                </button>
              </div>
            </div>

            <div class="material-scroll">
              ${currentStep.render()}
            </div>

            <div class="material-footer">
              <button id="btn-sub-prev" class="btn-green" type="button" ${activeTopicIdx === 0 && activeSubStep === 0 ? 'disabled' : ''}>
                ${PBM_ICONS.back(18)} Sebelumnya
              </button>

              <div class="step-dots">
                ${steps
                  .map(
                    (_, i) =>
                      `<button class="step-dot ${i === activeSubStep ? 'is-active' : ''}" data-dot-idx="${i}" aria-label="Bagian ${i + 1}" type="button"></button>`
                  )
                  .join('')}
              </div>

              <button id="btn-sub-next" class="btn-wood" type="button" style="font-size:20px;padding:10px 24px;">
                ${activeTopicIdx === PBM_DATA.topics.length - 1 && activeSubStep === steps.length - 1 ? 'Lanjut ke Kuis' : 'Selanjutnya'} ${PBM_ICONS.next(18)}
              </button>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
            ${PBM_EXPLORERS.render({
              character: activeTopicIdx < 2 ? 'girl' : 'boy',
              pose: activeTopicIdx < 2 ? 'explain' : activeTopicIdx === 2 ? 'think' : 'welcome',
              height: 270,
              compact: true,
              bubble: currentStep.narration
            })}
            <button id="btn-back-pemantik" class="btn-green" type="button" style="font-size:15px;padding:8px 14px;">
              Ulang Pertanyaan Pemantik
            </button>
          </div>
        </div>
      </div>
    `;

    if (typeof currentStep.bind === 'function') {
      currentStep.bind(root);
    }

    root.querySelectorAll('[data-topic-idx]').forEach((tab) => {
      tab.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        activeTopicIdx = Number(tab.getAttribute('data-topic-idx'));
        activeSubStep = 0;
        renderMaterial(root, nav);
      });
    });

    root.querySelectorAll('[data-dot-idx]').forEach((dot) => {
      dot.addEventListener('click', () => {
        PBM_AUDIO.playClick();
        activeSubStep = Number(dot.getAttribute('data-dot-idx'));
        renderMaterial(root, nav);
      });
    });

    document.getElementById('btn-step-voice').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      PBM_AUDIO.playNarration(currentStep.narration);
    });

    document.getElementById('btn-topic-video').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('video', { topicId: topic.id });
    });

    document.getElementById('btn-back-pemantik').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      nav.go('materi-pemantik');
    });

    document.getElementById('btn-sub-prev').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      if (activeSubStep > 0) {
        activeSubStep -= 1;
        renderMaterial(root, nav);
      } else if (activeTopicIdx > 0) {
        activeTopicIdx -= 1;
        activeSubStep = getTopicSteps(activeTopicIdx).length - 1;
        renderMaterial(root, nav);
      }
    });

    document.getElementById('btn-sub-next').addEventListener('click', () => {
      PBM_AUDIO.playClick();
      if (activeSubStep < steps.length - 1) {
        activeSubStep += 1;
        renderMaterial(root, nav);
      } else if (activeTopicIdx < PBM_DATA.topics.length - 1) {
        activeTopicIdx += 1;
        activeSubStep = 0;
        renderMaterial(root, nav);
      } else {
        nav.go('quiz-hub');
      }
    });
  }

  window.PBM_PAGES_MATERIAL = {
    renderPemantik,
    renderMaterial
  };
})();
