/* Prediksi skema UAS + simulasi soal + latihan membaca output */
window.PREDIKSI_HTML = `
<section class="blok">
<h2>1. Masalahnya</h2>
<p>UAS berbentuk <b>praktikum langsung</b> (ngoding di Colab) dan ada <b>soal pemahaman dari output</b>. Tidak ada kisi-kisi resmi atau contoh UAS lama di berkas yang diunggah, jadi prediksi di bawah adalah <b>dugaan berbasis bukti dari struktur modul</b>, bukan bocoran.</p>
</section>

<section class="blok">
<h2>2. Fakta dari berkas (bisa dicek)</h2>
<ul class="fakta">
<li><b>Pola P4–P7 selalu sama:</b> latihan terbimbing pakai dataset A, tugas mandiri pakai dataset B yang <i>sengaja berbeda</i> (stasiun lain, ada NaN, function harus dimodifikasi, window/lag harus dipilih sendiri). Modul P5 menulis judul “Mengapa tugas tidak cukup dengan copy-paste?”.</li>
<li><b>Rubrik menilai lebih dari kode:</b> P5 = pemeriksaan & pengolahan data 30%, modifikasi function 25%, analisis & visualisasi 25%, interpretasi 20%. P6 = data quality 20%, statistik 20%, visualisasi & windrose 25%, function 15%, interpretasi 20%. P7 = pertanyaan teknik 15%, checking 15%, analisis 20%, function 15%, visualisasi 15%, interpretasi 15%, kesimpulan 5%.</li>
<li><b>Modul kuliah 02/03/04/07</b> berlabel “Bagian Python (pasca-UTS)” dan latihannya berbentuk sel <code>TODO</code> yang dicek otomatis dengan fungsi <code>cek()</code>.</li>
<li><b>P7 disebut “tahap integrasi”</b>: membaca, membersihkan, statistik, deret waktu, function, visualisasi, interpretasi.</li>
<li>Semua dataset praktikum P4, P6, P7 adalah <b>data sintetis</b>; P5 adalah subset data USGS.</li>
</ul>
</section>

<section class="blok">
<h2>3. Hipotesis utama</h2>
<p class="hipo">UAS kemungkinan besar memberi <b>satu dataset (baru atau varian dataset praktikum)</b> lalu meminta alur P4→P7: periksa data → statistik → NaN/outlier → analisis waktu <i>atau</i> kelompok → korelasi → function → grafik berlabel → <b>interpretasi dari angka output</b>.</p>
<h3>Tiga skenario</h3>
<div class="skenario">
  <div><h4>A · Studi kasus data</h4><p class="lvl tinggi">Paling mungkin</p><p>Mirip tugas mandiri P5/P6/P7. 6–10 sub-soal bertahap. Butuh notebook K1–K6.</p><p class="why">Alasan: 4 dari 7 praktikum adalah analisis data dan rubriknya konsisten.</p></div>
  <div><h4>B · Soal numerik kuliah</h4><p class="lvl sedang">Mungkin</p><p>Lengkapi sel TODO seperti Latihan 2.1–7.3 (Newton, bisection, RK4, Ax=b). Butuh K7.</p><p class="why">Alasan: modul kuliah pasca-UTS berbentuk notebook dengan sel cek otomatis.</p></div>
  <div><h4>C · Campuran</h4><p class="lvl sedang">Mungkin</p><p>1 studi kasus data + 1–2 soal numerik pendek + pertanyaan “apa arti output ini?”.</p><p class="why">Alasan: “praktikum + soal pemahaman output” cocok dengan format campuran.</p></div>
</div>
</section>

<section class="blok">
<h2>4. Waspada bias saat menebak soal</h2>
<ul>
<li><b>Availability bias:</b> menganggap UAS = P7 karena itu yang terakhir diingat. Siapkan juga P4–P6 dan numerik.</li>
<li><b>Anchoring bias:</b> terpaku pada nama kolom dataset latihan. Di UAS nama kolom bisa beda → selalu jalankan <code>df.columns</code> dan ganti nama di satu tempat (variabel <code>KOL</code>).</li>
<li><b>Confirmation bias:</b> memaksa kesimpulan sesuai dugaan. Contoh nyata: di dataset lalu lintas, <i>weekend justru lebih ramai</i> (509,8 vs 393,4 kend/jam). Tulis apa yang data katakan.</li>
<li><b>Survivorship bias:</b> membuang outlier lalu menyimpulkan data “stabil”. Outlier = kandidat, periksa dulu.</li>
</ul>
</section>

<section class="blok">
<h2>5. Strategi waktu (misal 100–120 menit)</h2>
<ol class="waktu">
<li><b>0–5’</b> Baca semua soal, tandai yang berisi kata kunci: <i>resample, rolling, lag, groupby, windrose, outlier, P90, function, bracket, Newton, Ax=b</i>.</li>
<li><b>5–15’</b> Cell 1 import, Cell 2 baca + <code>shape/info/isna/describe</code>. Tulis jawaban data-check segera.</li>
<li><b>15–60’</b> Kerjakan soal hitung berurutan; tiap hasil langsung tulis 1–2 kalimat interpretasi di Markdown (angka + satuan + makna).</li>
<li><b>60–90’</b> Grafik: judul, label, satuan, legenda. Function: tunjukkan dipakai ≥2 kali.</li>
<li><b>Sisa</b> Runtime → Restart and run all, pastikan tanpa error, unduh .ipynb.</li>
</ol>
</section>

<section class="blok">
<h2>6. Simulasi UAS 1 — Energi bangunan (studi kasus data)</h2>
<p class="kecil">Dataset: <code>dataset_pilihan_3_energi_bangunan.csv</code>. Kunci jawaban dari menjalankan notebook K6c.</p>
<ol class="sim">
<li>Baca data dan laporkan ukuran, tipe, NaN, rentang waktu. <details><summary>Kunci</summary>(720, 5); datetime per jam 1–30 Nov 2025; 0 NaN; selisih waktu semua 1 jam; is_weekend bertipe bool.</details></li>
<li>Hitung mean, median, std, P90 <code>electricity_kWh</code>. <details><summary>Kunci</summary>3,70; 3,34; 1,18; 5,65 kWh. Mean > median → sedikit menceng kanan (jam-jam puncak).</details></li>
<li>Bandingkan weekday vs weekend dengan groupby. <details><summary>Kunci</summary>Weekday mean 4,10 kWh (std 1,21), weekend 2,89 (std 0,49); total 1968,6 vs 692,7 kWh.</details></li>
<li>Tentukan jam beban puncak weekday dan buat grafik profil per jam. <details><summary>Kunci</summary>Jam 13 (6,12 kWh). pivot_table(index='jam', columns='jenis_hari', ...) lalu .plot(marker='o').</details></li>
<li>Faktor apa yang paling terkait dengan konsumsi energi? Buktikan. <details><summary>Kunci</summary>occupancy_proxy r = 0,934 (kuat); suhu luar r = −0,088 (sangat lemah). Garis tren kWh ≈ 4,51·occ + 2,25. Korelasi ≠ sebab-akibat.</details></li>
<li>Buat function ringkas(x) dan pakai untuk dua kelompok. <details><summary>Kunci</summary>Lihat K6c Cell 3: <code>df.groupby('jenis_hari')['electricity_kWh'].apply(ringkas).unstack()</code>.</details></li>
<li>Perkirakan base load dan tafsirkan. <details><summary>Kunci</summary>occupancy < 0,1 → 2,54 kWh/jam ≈ 69% rata-rata → konsumsi saat gedung hampir kosong besar → peluang hemat.</details></li>
<li>Tulis kesimpulan + keterbatasan. <details><summary>Kunci</summary>Lihat markdown akhir K6c; sebut: 30 hari, sintetis, occupancy hanya proxy.</details></li>
</ol>
</section>

<section class="blok">
<h2>7. Simulasi UAS 2 — Deret waktu Little Falls (kolom yang belum dipakai di latihan)</h2>
<p class="kecil">Dataset Potomac, kolom <code>debit_little_falls_cfs</code>. Angka di kunci dihitung dengan kode K2 (kolom diganti).</p>
<ol class="sim">
<li>Datetime index & cek kontinuitas. <details><summary>Kunci</summary>121 hari, 1 Des 2025–31 Mar 2026, '1 days 120', tanpa NaN.</details></li>
<li>Statistik + CV + P90. <details><summary>Kunci</summary>mean 5904,7; median 2520; std 6077,0; min 643 (27 Jan 2026); max 31 600 (22 Feb 2026); CV 102,9%; P90 14 100 cfs.</details></li>
<li>Resample bulanan mean & max; apakah bulan mean tertinggi = bulan max tertinggi? <details><summary>Kunci</summary>Mean tertinggi Maret (11 255,5); max tertinggi Februari (31 600) → tidak sama.</details></li>
<li>Kandidat outlier IQR. <details><summary>Kunci</summary>Q1 1850, Q3 9150, IQR 7300, batas atas 20 100 → 4 hari kandidat (puncak banjir Februari) — kejadian nyata, jangan dihapus.</details></li>
<li>Lag 1/3/7 dan korelasinya. <details><summary>Kunci</summary>0,963; 0,776; 0,472 → menurun seiring lag.</details></li>
<li>MA 7 tertinggi kapan? <details><summary>Kunci</summary>21 971 cfs pada 26 Feb 2026 (lebih rendah dari puncak harian 31 600 karena rata-rata meredam puncak).</details></li>
</ol>
</section>

<section class="blok">
<h2>8. Simulasi UAS 3 — Numerik (sel TODO)</h2>
<ol class="sim">
<li>Bisection f(x)=x³−x−2 di [1,2], tol 1e−8: akar, prediksi & aktual iterasi. <details><summary>Kunci</summary>1,52137970; 27; 27.</details></li>
<li>Kemiringan folium x³+y³−9xy=0 di (2,4). <details><summary>Kunci</summary>F_x = −24, F_y = 30, m = 0,8.</details></li>
<li>Newton y>0 untuk eˣ+y²−4=0, x=0,5. <details><summary>Kunci</summary>1,533387990464.</details></li>
<li>Klasifikasi [[1,1],[2,2]], b=[5,10]. <details><summary>Kunci</summary>rank A = rank[A|b] = 1 < 2 → tak hingga solusi (garis berimpit).</details></li>
<li>FTCS dengan r = 0,6: apa yang terjadi? <details><summary>Kunci</summary>Tidak stabil (r > 0,5); galat maks 3,59e+2, pola gigi gergaji.</details></li>
<li>Orde RK4 dari galat h=0,1 dan h=0,05. <details><summary>Kunci</summary>log₂(rasio) ≈ 3,98 ≈ 4.</details></li>
</ol>
</section>
`;

/* Latihan membaca output: tampilkan output asli, tanya artinya */
window.BACA_OUTPUT = [
  { out: "tanggal\n1 days    120\nName: count, dtype: int64", q: "Apa arti output kontinuitas ini (121 baris)?", a: "Ada 120 selisih antartanggal dan semuanya 1 hari → tanggal berurutan, tidak ada tanggal yang hilang." },
  { out: "Mean    : 5.01\nMedian  : 0.0\nP90     : 14.25", q: "Apa yang bisa disimpulkan tentang distribusi hujan?", a: "Lebih dari separuh hari tidak hujan (median 0); mean ditarik ke atas oleh sedikit hari hujan deras → menceng kanan. Hanya ~10% hari hujannya > 14,25 mm." },
  { out: "IQR = 6.1 | batas bawah = -9.15 | batas atas = 15.25\nJumlah kandidat outlier: 34", q: "Haruskah 34 data itu dihapus?", a: "Tidak otomatis. Itu kandidat ekstrem (hujan > 15,25 mm) yang bisa merupakan kejadian nyata; batas bawah negatif tidak bermakna karena hujan ≥ 0." },
  { out: "MA_7     36\nMA_14    57\nMA_30    89\nMA_7_minp 16", q: "Kenapa jumlah NaN bertambah dengan window?", a: "Rolling default butuh window penuh; NaN awal = window−1, dan setiap NaN data merusak semua jendela yang memuatnya. min_periods=4 mengurangi lubang." },
  { out: "       r  n_pasangan\nlag\n1  0.455   102\n3  0.343    95\n7  0.088    90", q: "Lag mana terbaik dan kenapa n berbeda?", a: "Lag 1 (|r| terbesar 0,455). n turun karena shift membuang k baris awal dan NaN merusak pasangan (sebagai nilai hari ini maupun lag)." },
  { out: "temp_avg_C vs relative_humidity_pct: -0.561", q: "Tulis kalimat interpretasi yang benar.", a: "Korelasi negatif sedang: hari lebih panas cenderung berkelembapan lebih rendah, tetapi korelasi tidak membuktikan sebab-akibat." },
  { out: "Frekuensi arah (%):\nNNW 9.7\nSE  9.7\nWNW 9.4\nE   9.4", q: "Apakah angin Jakarta terkonsentrasi pada satu arah?", a: "Tidak; sektor teratas hanya ~9,7% dan beberapa sektor hampir sama → arah angin tersebar." },
  { out: "Hilir  DO mean 5.786\nHulu   DO mean 7.728\nTengah DO mean 6.763", q: "Apa pola spasial DO?", a: "DO menurun dari hulu ke hilir (7,73 → 6,76 → 5,79 mg/L; −25%), mengindikasikan beban pencemar organik meningkat ke hilir." },
  { out: "Korelasi Pearson (semua stasiun) = -0.353\n  Hulu: r = -0.586\n  Tengah: r = -0.613\n  Hilir: r = -0.656", q: "Kenapa per stasiun lebih kuat?", a: "Data gabungan mencampur perbedaan level DO antarstasiun yang bukan disebabkan suhu, sehingga hubungan suhu–DO tampak lebih lemah. Analisis per kelompok lebih tepat." },
  { out: "Baris dengan PM2.5 > PM10: 11", q: "Mengapa ini penting?", a: "PM2.5 adalah bagian dari PM10, jadi secara fisik PM2.5 ≤ PM10. 11 baris janggal → kemungkinan galat sensor; tandai & laporkan, jangan diam-diam dihapus." },
  { out: "strain_microstrain  15.1\nacceleration_g     167.6   (% kenaikan saat event)", q: "Apa artinya bagi jembatan?", a: "Event lalu lintas menaikkan strain rata-rata 15% dan percepatan hampir 2,7×; respons dinamis jauh lebih peka terhadap lalu lintas daripada regangan." },
  { out: "Prediksi iterasi = 34; iterasi aktual = 34", q: "Mengapa bisection bisa diprediksi?", a: "Tiap iterasi membagi dua interval, galat ≤ (b−a)/2ⁿ, sehingga n ≥ log₂((b−a)/tol) = log₂(1/1e−10) → 34." },
  { out: "r=0.4: galat maks = 2.17e-04\nr=0.6: galat maks = 3.59e+02", q: "Jelaskan perbedaan ini.", a: "FTCS stabil hanya bila r ≤ 0,5. Dengan r = 0,6 faktor amplifikasi mode tertinggi |1−4r| = 1,4 > 1, galat tumbuh tiap langkah sampai meledak." },
  { out: "cond(A) = 3.85", q: "Apa artinya?", a: "Bilangan kondisi kecil → sistem 'sehat'; galat relatif data hanya diperbesar maksimal ≈3,85× (kehilangan < 1 digit akurasi)." }
];
