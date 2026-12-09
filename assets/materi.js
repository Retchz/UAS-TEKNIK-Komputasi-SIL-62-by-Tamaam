/* Materi per pertemuan — bahasa bayi. Sumber: modul praktikum P1–P7 & modul kuliah 02/03/04/07 + Pengantar Colab. */
window.MATERI = [
/* ===================== PRAKTIKUM ===================== */
{
  id: "p1", grup: "praktikum", no: "P1", judul: "Python & Google Colab dari nol",
  sumber: "Modul Praktikum Pertemuan 1 + slide Pengantar Python di Google Colab",
  bayi: "Google Colab itu seperti <b>buku tulis ajaib</b> di internet. Ada dua jenis halaman: <b>halaman cerita</b> (Text/Markdown) untuk menulis penjelasan, dan <b>halaman hitung</b> (Code) yang bisa disuruh menghitung. Python adalah bahasa yang dimengerti buku ajaib itu. Variabel = <b>kotak berlabel</b> untuk menyimpan angka atau tulisan.",
  tujuan: ["Membuka Colab & membuat notebook", "Membedakan text cell dan code cell", "Memakai print(), komentar, variabel, tipe data, operator, input()", "Menghitung debit saluran sederhana dan mengunduh .ipynb"],
  konsep: [
    { h: "Sel (cell)", p: "<b>+ Code</b> menambah sel kode, <b>+ Text</b> menambah sel Markdown. Jalankan sel dengan tombol ▶ atau <kbd>Shift</kbd>+<kbd>Enter</kbd>. Hasil muncul tepat di bawah sel." },
    { h: "Urutan eksekusi itu penting", p: "Colab mengingat variabel menurut <b>urutan sel dijalankan</b>, bukan urutan tampilannya. Kalau runtime putus/restart, semua variabel hilang → jalankan lagi dari atas (<i>Runtime → Run all</i>)." },
    { h: "Tipe data", p: "<code>int</code> bilangan bulat (3), <code>float</code> desimal (1.5), <code>str</code> teks (\"halo\"), <code>bool</code> benar/salah (True/False). Cek dengan <code>type(x)</code>." },
    { h: "Operator", p: "<code>+ - * /</code>, pangkat <code>**</code>. Hasil <code>7/2</code> = 3.5 (selalu float). Python <b>peka huruf besar-kecil</b>: <code>Print</code> ≠ <code>print</code>." },
    { h: "input() selalu menghasilkan teks", p: "Untuk menghitung, ubah dulu: <code>float(input(...))</code>. Kalau lupa, <code>\"2\" * 3</code> malah jadi <code>\"222\"</code>." },
    { h: "Simpan & ekspor", p: "Notebook tersimpan di Google Drive. Unduh lewat <i>File → Download → .ipynb</i>. Grafik: <code>plt.savefig(...)</code> lalu <code>files.download(...)</code>." }
  ],
  kode: [
    { c: 'print("Halo, selamat datang!")', k: "Menampilkan teks ke layar." },
    { c: "# ini komentar", k: "Catatan untuk manusia; tidak dijalankan Python." },
    { c: "panjang = 10\nlebar = 5\nluas = panjang * lebar", k: "Menyimpan nilai di variabel lalu menghitung dengannya." },
    { c: "print(type(jumlah), type(kecepatan))", k: "Menampilkan tipe data (int, float, str, bool)." },
    { c: 'lebar = float(input("Lebar saluran (m): "))', k: "Meminta input dari pengguna dan mengubahnya menjadi angka desimal." },
    { c: "debit = lebar * kedalaman * kecepatan", k: "Rumus debit saluran persegi: Q = A × V, dengan A = lebar × kedalaman." },
    { c: 'print(f"Luas = {luas} m^2")', k: "f-string: menyisipkan nilai variabel ke dalam teks." }
  ],
  output: ["<code>&lt;class 'int'&gt; &lt;class 'float'&gt; &lt;class 'str'&gt; &lt;class 'bool'&gt;</code> = tipe tiap variabel.", "Contoh 5 modul: lebar 2,0 × kedalaman 0,8 = luas 1,6 m²; debit = 1,6 × 1,5 = <b>2,4 m³/s</b>.", "<code>NameError: name 'Print' is not defined</code> → salah ketik huruf kapital."],
  jebakan: ["Menjalankan sel bawah sebelum sel atas → NameError.", "Lupa <code>float()</code> pada input → hasil aneh/TypeError.", "Menulis satuan tidak konsisten (cm vs m)."],
  refleksi: [
    { q: "Apa beda text cell dan code cell?", a: "Text cell (Markdown) untuk penjelasan/judul/rumus; code cell berisi perintah Python yang dijalankan dan menghasilkan output." },
    { q: "Kenapa variabel bisa 'hilang' di Colab?", a: "Runtime terputus atau di-restart sehingga memori dikosongkan; jalankan ulang sel dari atas." }
  ]
},
{
  id: "p2", grup: "praktikum", no: "P2", judul: "List, if-elif-else, for/while, fungsi",
  sumber: "Modul Praktikum Pertemuan 2",
  bayi: "<b>List</b> = kereta dengan gerbong bernomor, nomornya mulai dari <b>0</b>. <b>if</b> = satpam yang memilih jalan berdasarkan syarat. <b>for</b> = mengunjungi tiap gerbong satu per satu. <b>while</b> = terus mengulang <i>sampai</i> syarat berhenti terpenuhi. <b>Fungsi</b> = mesin juice: masukkan bahan (parameter), keluar hasil (<code>return</code>).",
  tujuan: ["List untuk data numerik", "Percabangan if/elif/else", "Perulangan for & while", "Fungsi dengan parameter & return"],
  konsep: [
    { h: "Indeks list", p: "<code>data[0]</code> elemen pertama, <code>data[-1]</code> terakhir, <code>data[:3]</code> tiga pertama (indeks 0,1,2). <code>len(data)</code> = banyak elemen." },
    { h: "if–elif–else", p: "Diperiksa dari atas; <b>yang pertama benar</b> yang dijalankan. Wajib titik dua <code>:</code> dan indentasi 4 spasi." },
    { h: "for vs while", p: "<b>for</b>: jumlah ulangan sudah jelas (tiap elemen list). <b>while</b>: jumlah ulangan belum diketahui, berhenti saat kondisi salah — <b>wajib ada kriteria berhenti</b> supaya tidak berputar selamanya." },
    { h: "print vs return", p: "<code>print</code> hanya <i>menampilkan</i>. <code>return</code> <i>mengembalikan</i> nilai supaya bisa disimpan/dipakai lagi (<code>Q = debit_rasional(...)</code>)." },
    { h: "Metode rasional", p: "<code>Q = 0.00278 × C × I × A</code> (C tanpa satuan, I mm/jam, A ha, Q m³/s). Contoh modul: C=0,7; I=100; A=25 → <b>Q ≈ 4,865 m³/s</b>." }
  ],
  kode: [
    { c: "curah_hujan = [12.0, 0.0, 35.5, 80.2, 5.1, 0.0, 60.0]", k: "Membuat list." },
    { c: "curah_hujan[0], curah_hujan[-1], curah_hujan[:3]", k: "Elemen pertama, terakhir, dan tiga pertama." },
    { c: "if hujan == 0:\n    kategori = \"kering\"\nelif hujan < 50:\n    kategori = \"ringan-sedang\"\nelse:\n    kategori = \"lebat\"", k: "Klasifikasi dengan percabangan." },
    { c: "for i, h in enumerate(curah_hujan, start=1):\n    total += h", k: "enumerate memberi nomor (i) dan nilai (h) sekaligus." },
    { c: "while nilai >= 0.001:\n    nilai = nilai / 2\n    iterasi += 1", k: "Ulangi sampai kondisi tidak terpenuhi." },
    { c: "def debit_rasional(C, I, A):\n    return 0.00278 * C * I * A", k: "Mendefinisikan fungsi yang mengembalikan nilai." },
    { c: "x_baru = (x + 2/x) / 2   # iterasi akar 2\nif abs(x_baru - x) < 1e-10: break", k: "Kriteria berhenti: perubahan sudah sangat kecil." }
  ],
  output: ["Contoh 3: total hujan = 192.8 mm, rata-rata 27.54 mm/hari, 5 hari hujan.", "Contoh 4 (while membagi 2 dari 1.0 sampai < 0.001): <b>10 iterasi</b>, nilai akhir 0.0009765625.", "Latihan 1: tinggi air maks 2.0, min 1.2, rata-rata 1.5667 m.", "Latihan 3: <code>luas_trapesium(3, 1.5, 2)</code> = (3 + 1,5×2)×2 = <b>12 m²</b>.", "Latihan 4: (x + 2/x)/2 dari x=1 menuju √2 = 1.414213562373 dalam <b>5 iterasi</b>."],
  jebakan: ["Lupa titik dua atau indentasi → SyntaxError/IndentationError.", "Memakai <code>=</code> (memberi nilai) padahal maksudnya <code>==</code> (membandingkan).", "Fungsi tanpa <code>return</code> mengembalikan <code>None</code>."],
  refleksi: [
    { q: "Apa perbedaan for dan while?", a: "for untuk ulangan sebanyak elemen/rentang yang sudah diketahui; while untuk ulangan yang berhenti saat suatu kondisi tercapai (jumlah iterasi belum diketahui)." },
    { q: "Mengapa indeks pertama list adalah 0?", a: "Python menghitung posisi sebagai jarak (offset) dari elemen pertama; elemen pertama berjarak 0." },
    { q: "Apa beda print() dan return?", a: "print hanya menampilkan ke layar; return mengirim nilai keluar dari fungsi sehingga bisa disimpan di variabel dan dipakai perhitungan lain." },
    { q: "Mengapa while butuh kriteria berhenti?", a: "Tanpa itu kondisi bisa selalu benar dan program berputar tanpa akhir (infinite loop)." }
  ]
},
{
  id: "p3", grup: "praktikum", no: "P3", judul: "NumPy, boolean mask, grafik Matplotlib, debugging",
  sumber: "Modul Praktikum Pertemuan 3",
  bayi: "List biasa itu seperti menghitung satu per satu pakai jari. <b>Array NumPy</b> seperti kalkulator ajaib yang menghitung <b>semua sekaligus</b> (vektorisasi). <b>Boolean mask</b> = saringan: hanya angka yang lolos syarat yang diambil. <b>Matplotlib</b> = kuas untuk melukis grafik.",
  tujuan: ["Membuat array & deret (linspace/arange)", "Statistik array", "Boolean mask & np.where", "Grafik teknik lengkap (judul, label+satuan, legenda, grid) & savefig", "Membaca error"],
  konsep: [
    { h: "Vektorisasi", p: "<code>h * 2</code> mengalikan semua elemen sekaligus. Dengan list harus pakai loop." },
    { h: "linspace vs arange", p: "<code>np.linspace(0, 10, 6)</code> → <b>6 titik</b> berjarak sama termasuk ujung: 0,2,4,6,8,10. <code>np.arange(1, 8)</code> → mulai 1, <b>berhenti sebelum 8</b>: 1..7." },
    { h: "Boolean mask", p: "<code>h > 50</code> menghasilkan array True/False. <code>h[h > 50]</code> mengambil nilainya. <code>(h > 50).sum()</code> menghitung banyaknya (True = 1)." },
    { h: "np.where", p: "<code>np.where(c <= 50)[0][0]</code> = indeks <b>pertama</b> yang memenuhi syarat. Pakai indeks itu untuk mengambil waktu: <code>t[idx]</code>." },
    { h: "Grafik teknik yang benar", p: "Wajib: judul, label sumbu + <b>satuan</b>, legenda bila >1 seri, grid bila membantu. <code>twinx()</code> = sumbu-y kedua (misal harian vs kumulatif)." },
    { h: "Jenis error", p: "SyntaxError (kurung/titik dua), IndentationError, NameError (nama salah/belum ada), TypeError (tipe tak cocok, mis. str + float), IndexError (indeks di luar jangkauan), ZeroDivisionError. Baca <b>baris paling bawah</b> pesan error dulu." }
  ],
  kode: [
    { c: "import numpy as np\nimport matplotlib.pyplot as plt", k: "Impor pustaka dengan nama pendek np dan plt." },
    { c: "h = np.array(curah_hujan)", k: "List → array NumPy." },
    { c: "h.max(), h.argmax(), h.min(), h.mean(), h.sum(), h.std()", k: "Maksimum, POSISI maksimum, minimum, rata-rata, jumlah, simpangan baku (ddof=0 di NumPy!)." },
    { c: "np.cumsum(h)", k: "Jumlah kumulatif (berjalan)." },
    { c: "t = np.linspace(0, 5, 51)\nc = 100 * np.exp(-0.6 * t)", k: "Deret waktu 0–5 jam (51 titik) dan rumus peluruhan." },
    { c: "t_50 = t[np.where(c <= 50)[0][0]]", k: "Waktu pertama konsentrasi ≤ 50 mg/L." },
    { c: "fig, ax1 = plt.subplots(figsize=(8, 4))\nax1.bar(hari, h)\nax2 = ax1.twinx()\nax2.plot(hari, np.cumsum(h), 'o-')", k: "Grafik batang + garis kumulatif dengan dua sumbu-y." },
    { c: 'plt.savefig("polutan.png", dpi=300, bbox_inches="tight")', k: "Simpan grafik 300 dpi tanpa tepi terpotong." }
  ],
  output: ["Contoh 1: maks 80.2 di <b>indeks 3</b> (hari ke-4), min 0.0, rata-rata ≈27.54, jumlah 192.8.", "Latihan 1 (konsentrasi [12,15,11,18,20,16,14]): mean ≈15.14, maks 20, min 11, std NumPy ≈2.95 (ddof=0; pandas ddof=1 ≈3.18).", "Latihan 2: data > 15 mg/L = [18, 20, 16] → 3 data.", "Latihan 3: c ≤ 50 pertama kali pada <b>t = 1.2 jam</b> (teori ln2/0,6 = 1.155 jam; grid 0,1 jam membulatkan ke atas)."],
  jebakan: ["<code>h.std()</code> NumPy memakai ddof=0, sedangkan pandas <code>.std()</code> ddof=1 → angkanya beda sedikit!", "<code>argmax</code> memberi posisi, bukan nilai.", "<code>plt.show()</code> sebelum <code>savefig</code> → file kosong. Simpan dulu, baru show."],
  refleksi: [
    { q: "Keuntungan array NumPy dibanding list?", a: "Operasi vektorisasi (semua elemen sekaligus), lebih ringkas dan jauh lebih cepat, serta banyak fungsi statistik/matematika siap pakai." },
    { q: "Fungsi boolean mask?", a: "Memilih elemen yang memenuhi kondisi tanpa loop, misalnya h[h > 50]." },
    { q: "Mengapa grafik teknik wajib label & satuan?", a: "Agar pembaca tahu besaran dan skala yang ditampilkan; tanpa satuan angka tidak bisa ditafsirkan atau dibandingkan." },
    { q: "Beda NameError dan IndexError?", a: "NameError: nama variabel/fungsi belum didefinisikan atau salah ketik. IndexError: meminta posisi di luar panjang list/array." },
    { q: "Tiga kesalahan pada skrip debugging modul?", a: "(1) <code>def rata_rata(nilai)</code> kurang titik dua → SyntaxError; (2) <code>len(Nilai)</code> huruf N kapital → NameError; (3) <code>\"teks\" + rata_rata(debit)</code> menggabung str dengan float → TypeError (pakai koma di print atau str()/f-string). Hasil benar: 3.675." }
  ]
},
{
  id: "p4", grup: "praktikum", no: "P4", judul: "Baca file CSV & statistik deskriptif",
  sumber: "Modul Praktikum Pertemuan 4 (dataset debit sungai harian 2024 & curah hujan — keduanya sintetis)",
  bayi: "Kita jadi <b>dokter data</b>. Langkahnya: (1) <b>periksa badan</b> pasien: ukuran, tipe, ada yang kosong? (2) <b>ukur</b>: rata-rata, nilai tengah, sebaran. (3) <b>cari yang aneh</b> dengan pagar IQR. (4) <b>foto rontgen</b>: histogram, boxplot, grafik waktu. (5) <b>tulis surat hasil</b> ke CSV.",
  tujuan: ["pd.read_csv", "shape/columns/info/isna/describe", "mean, median, min, max, range, var, std, quantile", "CV", "Outlier IQR", "Histogram, boxplot, time series", "to_csv & savefig"],
  konsep: [
    { h: "Baris & kolom", p: "Baris = observasi (satu hari), kolom = variabel (tanggal, debit, hujan)." },
    { h: "0 ≠ NaN", p: "Hujan 0 mm = <b>memang tidak hujan</b> (data sah). NaN = <b>tidak tercatat</b>. Jangan pernah mengganti NaN dengan 0." },
    { h: "Mean vs median", p: "Mean ditarik oleh nilai ekstrem; median tidak. <b>Mean > median</b> → menceng kanan (ada beberapa nilai sangat besar)." },
    { h: "Varians & standar deviasi", p: "pandas memakai versi <b>sampel</b> (ddof=1). Varians satuannya kuadrat; std satuannya sama dengan data." },
    { h: "Kuartil & persentil", p: "Q1 = P25, median = P50, Q3 = P75. P90 = nilai yang hanya dilampaui ~10% data." },
    { h: "CV", p: "CV = std/mean × 100%. Variasi <i>relatif</i>. Hati-hati bila mean dekat nol (hujan banyak nol) → CV sangat besar/kurang informatif." },
    { h: "Outlier IQR", p: "IQR = Q3 − Q1. Pagar: Q1 − 1,5·IQR dan Q3 + 1,5·IQR. Di luar pagar = <b>kandidat</b> outlier, bukan otomatis salah (bisa banjir/hujan ekstrem nyata)." }
  ],
  kode: [
    { c: 'data = pd.read_csv("dataset.csv")\ndata.head()', k: "Baca CSV, lihat 5 baris awal." },
    { c: "data.shape; data.columns; data.info(); data.isna().sum(); data.describe()", k: "Lima pemeriksaan wajib." },
    { c: 'data["tanggal"] = pd.to_datetime(data["tanggal"])', k: "Ubah teks tanggal menjadi datetime." },
    { c: 'debit = data["debit_m3s"].dropna()', k: "Ambil nilai valid saja dari satu kolom." },
    { c: "debit.quantile(0.25); debit.quantile(0.90)", k: "Q1 dan P90." },
    { c: "cv = debit.std() / debit.mean() * 100", k: "Coefficient of variation (%)." },
    { c: 'kandidat = data[(data["debit_m3s"] < bawah) | (data["debit_m3s"] > atas)]', k: "Filter kandidat outlier; <code>|</code> = ATAU, tiap syarat dalam kurung." },
    { c: 'plt.hist(debit, bins=20, edgecolor="black")\nplt.boxplot(debit, vert=False)', k: "Histogram (bentuk distribusi) dan boxplot mendatar." },
    { c: 'ringkasan.to_csv("ringkasan_debit.csv", index=False)', k: "Simpan tabel ringkasan tanpa kolom index." }
  ],
  output: ["File <code>ringkasan_debit.csv</code> yang kamu lampirkan adalah contoh output langkah 10: mean 32,45; median 32,95; min 4,0; maks 92,78; range 88,78; varians 200,69; std 14,17; Q1 20,6; Q3 44,19; P90 49,83; CV 43,66%.", "Dari angka itu: IQR = 44,19 − 20,6 = 23,59 → pagar bawah 20,6 − 35,385 = −14,79; pagar atas 44,19 + 35,385 = <b>79,58</b>. Maks 92,78 > 79,58 → ada kandidat outlier di sisi atas.", "Mean ≈ median → distribusi debit itu hampir simetris; CV 43,7% = variasi sedang."],
  jebakan: ["Menghitung persentase hari hujan dibagi 365, padahal harus dibagi <b>data tersedia</b>.", "Menghapus outlier tanpa alasan.", "Lupa <code>index=False</code> → muncul kolom angka tak perlu di CSV."],
  refleksi: [
    { q: "Apakah debit tinggi selalu salah?", a: "Tidak. Bisa kejadian banjir nyata. Kandidat outlier harus dicek konteks (hujan, catatan alat) sebelum diputuskan dihapus." },
    { q: "Bandingkan mean & median, apa maknanya?", a: "Jika mean > median distribusi menceng kanan (ada nilai besar jarang); jika hampir sama distribusi relatif simetris." }
  ]
},
{
  id: "p5", grup: "praktikum", no: "P5", judul: "Deret waktu: datetime, resample, rolling, lag, korelasi, function",
  sumber: "Modul Praktikum Pertemuan 5 (USGS Potomac 2 stasiun = latihan; Anacostia dengan NaN = tugas)",
  bayi: "Deret waktu = <b>buku harian sungai</b>. <b>Index datetime</b> = nomor halaman berupa tanggal. <b>Resample</b> = merangkum buku harian jadi rapor bulanan. <b>Rolling</b> = kacamata yang menghaluskan gerigi (rata-rata jendela geser). <b>Cumsum</b> = celengan yang terus bertambah. <b>Lag</b> = mengintip catatan kemarin. <b>Korelasi</b> = seberapa kompak dua hal naik-turun bersama.",
  tujuan: ["to_datetime + set_index", "Cek kontinuitas tanggal & missing", "resample MS mean/max/min", "rolling 7/14", "cumsum + batasannya", "function berparameter", "shift lag 1/3/7 + corr", "scatter dua stasiun"],
  konsep: [
    { h: "DatetimeIndex wajib untuk resample", p: "Kalau index bukan datetime → <code>resample</code> error. Solusi: <code>pd.to_datetime</code> lalu <code>set_index</code>." },
    { h: "Kontinuitas tanggal", p: "<code>df.index.to_series().diff().value_counts()</code>. Semua '1 days' = urut tanpa lubang. Bedakan <b>tanggal hilang</b> (baris tidak ada) dengan <b>missing value</b> (baris ada, nilai NaN)." },
    { h: "Resampling vs rolling", p: "<b>Resample</b> mengubah frekuensi (harian → bulanan, jumlah baris berkurang). <b>Rolling</b> tetap harian, tiap hari diberi rata-rata N hari terakhir." },
    { h: "MA 7 vs MA 14", p: "Window lebih besar = lebih halus tapi lebih <b>telat</b> & meredam puncak. NaN di awal (window−1 baris) itu normal." },
    { h: "Cumsum ≠ volume", p: "Cumsum debit (cfs) bukan volume. Volume = ∑(debit × Δt) + konversi satuan (1 cfs ≈ 0,0283 m³/s; 1 hari = 86400 s)." },
    { h: "Lag & korelasi", p: "<code>shift(1)</code> = nilai kemarin. Korelasi Pearson −1…+1, hubungan <b>linear</b>, bukan sebab-akibat. Biasanya r(lag1) > r(lag3) > r(lag7): 'memori' sungai memudar." },
    { h: "Dampak NaN (tugas Anacostia)", p: "Rolling default butuh window penuh → satu NaN membuat seluruh jendela NaN (lubang membesar). Korelasi memakai pasangan yang <b>keduanya</b> ada → jumlah pasangan berkurang." }
  ],
  kode: [
    { c: 'df["tanggal"] = pd.to_datetime(df["tanggal"])\ndf = df.set_index("tanggal")', k: "Jadikan tanggal sebagai index waktu." },
    { c: 'df.resample("MS").mean()', k: "Rata-rata bulanan (label awal bulan). Ganti mean→max/min/sum." },
    { c: 'df["MA_7"] = df[kol].rolling(7).mean()', k: "Moving average 7 hari." },
    { c: 'df[kol].rolling(7, min_periods=4).mean()', k: "Tetap hitung bila minimal 4 data valid dalam jendela." },
    { c: 'df["cumsum_debit"] = df[kol].cumsum()', k: "Jumlah kumulatif." },
    { c: 'df["lag_1"] = df[kol].shift(1)', k: "Debit 1 hari sebelumnya." },
    { c: 'df[[kol, "lag_1", "lag_3", "lag_7"]].corr()', k: "Matriks korelasi Pearson." },
    { c: "def ringkasan_debit_lengkap(data, percentile=(10, 50, 90)):\n    x = data.dropna()\n    hasil = {f\"P{p}\": x.quantile(p/100) for p in percentile}\n    ...\n    return pd.Series(hasil)", k: "Function dengan parameter percentile (tugas 15.3)." }
  ],
  output: ["Potomac: '1 days 120' → 121 tanggal urut lengkap, tanpa NaN.", "Mean bulanan Point of Rocks: Des 1917, Jan 1946, <b>Feb 7175</b>, <b>Mar 9677</b> cfs; tetapi max tertinggi di <b>Februari</b> (28 100 cfs). Jadi bulan mean tertinggi (Maret) ≠ bulan max tertinggi (Februari).", "Korelasi Point of Rocks: lag1 0,950 · lag3 0,743 · lag7 0,421.", "Dua stasiun: r = 0,989; Little Falls rata-rata 1,15× Point of Rocks (ada tambahan aliran di antara stasiun).", "Anacostia: 15 NaN dari 121 (12,40%), mengumpul 25 Jan–9 Feb; lag terbaik = 1 (r 0,455; 102 pasangan)."],
  jebakan: ["Mengisi NaN dengan 0 → rata-rata turun palsu.", "Resample di DataFrame yang index-nya bukan datetime.", "Menyebut korelasi sebagai bukti sebab-akibat.", "Copy-paste latihan untuk tugas: tugas menuntut mean+max, percentile, window pilihan, lag terbaik."],
  refleksi: [
    { q: "Perbedaan resampling dan rolling?", a: "Resampling mengubah resolusi waktu (harian→bulanan) dengan agregasi per periode; rolling menghitung statistik jendela bergeser pada resolusi yang sama." },
    { q: "Mengapa missing values perlu diperiksa sebelum analisis time series?", a: "NaN memengaruhi resample (count berkurang), rolling (jendela jadi NaN), lag & korelasi (pasangan berkurang) dan bisa menyesatkan kesimpulan." },
    { q: "Keuntungan function berparameter?", a: "Logika yang sama dapat dipakai ulang untuk kolom/stasiun/percentile berbeda tanpa menulis ulang kode, sehingga lebih ringkas dan minim salah." },
    { q: "Mengapa MA 14 lebih halus daripada MA 7?", a: "Merata-ratakan lebih banyak hari sehingga fluktuasi harian teredam; trade-off-nya respon lebih lambat terhadap perubahan cepat." }
  ]
},
{
  id: "p6", grup: "praktikum", no: "P6", judul: "Klimatologi: distribusi, pola bulanan, korelasi, windrose",
  sumber: "Modul Praktikum Pertemuan 6 (Jakarta = latihan, Bandung = tugas; data sintetis)",
  bayi: "Kita membaca <b>cuaca setahun</b>. Hujan bulanan itu <b>dijumlah</b> seperti tabungan sebulan; suhu & angin <b>dirata-rata</b> seperti suhu badan. <b>Windrose</b> = bunga angin: kelopak paling panjang = arah asal angin yang <b>paling sering</b>, warnanya = kecepatan.",
  tujuan: ["Cek tipe, rentang tanggal, duplikat, NaN", "Statistik & persentil (P90/P95)", "Histogram/boxplot", "resample ME dengan agg berbeda per kolom", "Scatter + korelasi", "Windrose & interpretasi", "Function ringkasan_klimatologi"],
  konsep: [
    { h: "Alur 6 tahap", p: "Kenali data → distribusi → pola waktu → hubungan → angin → engineering insight (interpretasi berbasis bukti)." },
    { h: "Agregasi sesuai makna", p: "<code>agg({'rainfall_mm':'sum','temp_avg_C':'mean','wind_speed_ms':'mean'})</code>. Menjumlah suhu = salah kaprah." },
    { h: "Right-skewed", p: "Hujan: banyak hari ≈0 dan sedikit hari sangat besar → histogram berekor ke kanan, mean > median." },
    { h: "Arah angin itu sudut", p: "Jangan rata-rata aritmetika (rata-rata 350° dan 10° bukan 180°). Gunakan windrose/frekuensi sektor. 0°=N, 90°=E, 180°=S, 270°=W; arah = <b>dari mana</b> angin datang." },
    { h: "Batang panjang ≠ angin terkencang", p: "Panjang batang = frekuensi. Kecepatan dibaca dari warna/kelas." },
    { h: "Pola penulisan", p: "Temuan → bukti (angka/grafik) → interpretasi → jangan overclaim. Pakai kata 'mengindikasikan', 'memberi gambaran awal'." }
  ],
  kode: [
    { c: "df = pd.read_csv('file.csv', parse_dates=['date'])", k: "Baca + langsung jadikan kolom date datetime." },
    { c: "df['date'].duplicated().sum()", k: "Jumlah tanggal ganda." },
    { c: "df['rainfall_mm'].quantile([0.50, 0.90, 0.95])", k: "Beberapa persentil sekaligus." },
    { c: "monthly = df.set_index('date').resample('ME').agg({...})", k: "Ringkasan bulanan (ME = akhir bulan; pandas lama: 'M')." },
    { c: "monthly['rainfall_mm'].nlargest(3)", k: "3 bulan terbasah. nsmallest(2) untuk 2 bulan terdingin." },
    { c: "!pip -q install windrose\nfrom windrose import WindroseAxes", k: "Pasang & impor windrose." },
    { c: "ax = WindroseAxes.from_ax()\nax.bar(arah, kecepatan, normed=True, opening=0.8, edgecolor='white')\nax.set_legend()", k: "Gambar windrose (normed=True → persen)." },
    { c: "fig, ax = plt.subplots(2, 1, sharex=True)", k: "Dua grafik bertumpuk dengan sumbu-x sama." }
  ],
  output: ["Jakarta: hujan mean 5,01 mm, median 0, P90 14,25, P95 24,37, CV 214%. 3 bulan terbasah: Des (329,9 mm), Nov (315,8), Feb (256,4).", "Jakarta: suhu vs RH r = −0,561 (negatif sedang). Angin tersebar: NNW & SE masing-masing 9,7%.", "Bandung: 3 bulan terbasah Nov (474,8), Des (465,9), Feb (417,7); 2 bulan terdingin Jan (22,49 °C) & Feb (22,50 °C); P90 = 17,5 mm; sektor dominan E (8,1%) & W (7,8%)."],
  jebakan: ["Menjumlah suhu/angin saat resample.", "Menyebut sektor batang terpanjang sebagai 'angin terkencang'.", "Menyebut data sintetis sebagai data resmi BMKG.", "Total hujan bulanan dengan NaN sedikit lebih rendah dari kenyataan — sebutkan."],
  refleksi: [
    { q: "Beda informasi histogram, boxplot, time series?", a: "Histogram: bentuk sebaran/frekuensi; boxplot: median, kuartil, kandidat ekstrem secara ringkas & mudah dibandingkan; time series: perubahan terhadap waktu/musim." },
    { q: "Mengapa hujan bulanan dijumlah tapi suhu dirata-rata?", a: "Hujan adalah besaran akumulasi (total air yang jatuh), sedangkan suhu adalah besaran kondisi/keadaan yang tidak bisa ditambahkan." },
    { q: "Mengapa arah angin tidak boleh dirata-rata seperti suhu?", a: "Arah adalah besaran melingkar (0° = 360°); rata-rata aritmetika bisa menghasilkan arah yang berlawanan dengan kenyataan." }
  ]
},
{
  id: "p7", grup: "praktikum", no: "P7", judul: "Mini-project: dari pertanyaan teknik ke kesimpulan",
  sumber: "Modul Praktikum Pertemuan 7 (latihan kualitas air sungai + 4 pilihan dataset)",
  bayi: "Sekarang kamu jadi <b>detektif</b>. Mulai dari <b>pertanyaan</b> (\"apakah air hilir lebih kotor?\"), cari <b>barang bukti</b> (angka & grafik), lalu tulis <b>laporan</b> yang jujur termasuk apa yang <i>belum</i> bisa disimpulkan. Bukan lomba grafik terbanyak!",
  tujuan: ["Merumuskan pertanyaan teknik", "Data checking & keputusan cleaning", "groupby & agregasi", "Visualisasi sesuai tujuan", "Function berulang", "Korelasi tanpa klaim sebab-akibat", "Kesimpulan + keterbatasan"],
  konsep: [
    { h: "7 tahap", p: "Engineering question → data → data checking → analysis → visualization → interpretation → conclusion (+keterbatasan)." },
    { h: "groupby", p: "<code>data.groupby('station')[kolom].agg(['mean','median','std'])</code> = statistik per kelompok." },
    { h: "Pilih grafik sesuai tujuan", p: "Waktu → line plot · bandingkan distribusi antar kelompok → boxplot · distribusi satu variabel → histogram · hubungan dua numerik → scatter · bandingkan agregat → bar chart." },
    { h: "P90 sebagai ambang relatif", p: "P90 = 10% observasi tertinggi <b>dalam dataset ini</b>, bukan baku mutu resmi." },
    { h: "Syarat minimum mini-project", p: "Data checking (head/info/describe + NaN) · keputusan cleaning + alasan · ≥4 statistik · ≥2 analisis berbeda · ≥3 grafik berbeda tujuan · ≥1 function · interpretasi tiap temuan · kesimpulan + keterbatasan." }
  ],
  kode: [
    { c: "pd.set_option('display.max_columns', None)", k: "Tampilkan semua kolom." },
    { c: "data.describe(include='all')", k: "Ringkasan termasuk kolom teks (unique, top, freq)." },
    { c: "data.groupby('station')[cols].agg(['mean','median','std'])", k: "Statistik per stasiun." },
    { c: "for station in data['station'].unique():\n    subset = data[data['station'] == station]\n    plt.plot(subset['date'], subset['turbidity_NTU'], label=station)", k: "Satu garis per kelompok." },
    { c: "data.boxplot(column='DO_mg_L', by='station')\nplt.suptitle('')", k: "Boxplot per kelompok (hapus judul otomatis)." },
    { c: "r = x.corr(y)", k: "Korelasi Pearson dua Series." },
    { c: "df.pivot_table(index='jam', columns='jenis_hari', values='kolom', aggfunc='mean')", k: "Tabel pola jam × kelompok (diurnal)." },
    { c: "df['jam'] = df['datetime'].dt.hour", k: "Ambil jam dari datetime (.dt.day_name(), .dt.month juga ada)." }
  ],
  output: ["Kualitas air: DO turun Hulu 7,73 → Tengah 6,76 → Hilir 5,79 mg/L; turbidity naik 9,9 → 20,3 → 32,3 NTU (+226%, perubahan terbesar).", "Suhu–DO: gabungan r = −0,35, tapi per stasiun −0,59 s/d −0,66 → cek per kelompok!", "Turbidity > P90 (35,38 NTU): 55 kejadian, 43 Hilir, 12 Tengah, 0 Hulu.", "Pilihan dataset: lalu lintas (puncak jam 8 & 17; weekend lebih tinggi di data ini), udara (NO2 puncak jam 8, O3 jam 14; 11 baris PM2.5 > PM10), energi (occupancy r = 0,93), jembatan (strain +15%, percepatan +168% saat event)."],
  jebakan: ["Memakai semua variabel supaya terlihat banyak.", "Grafik tanpa tujuan.", "Kesimpulan lebih kuat dari bukti.", "Mengklaim data sintetis sebagai data lapangan."],
  refleksi: [
    { q: "Apa keputusan cleaning yang paling penting?", a: "Cara memperlakukan NaN & nilai ekstrem: dibiarkan/ditandai dengan alasan, bukan diganti nol atau dihapus tanpa dasar." },
    { q: "Apa yang belum dapat disimpulkan?", a: "Hubungan sebab-akibat, kepatuhan baku mutu resmi, dan kondisi di luar periode data (data sintetis dan periode pendek)." }
  ]
},
/* ===================== KULIAH ===================== */
{
  id: "m02", grup: "kuliah", no: "M02", judul: "Fungsi implisit: kontur, dy/dx, Newton",
  sumber: "Modul Kuliah 02 — Python untuk Fungsi Implisit (Kontrak: Pertemuan 9)",
  bayi: "Fungsi <b>eksplisit</b> = resep jelas: masukkan x, keluar y (y = 2x+1). Fungsi <b>implisit</b> = x dan y <b>terkunci bersama</b> dalam satu persamaan F(x,y)=0 (misal lingkaran x²+y²−25=0), y tidak bisa langsung 'dikeluarkan'. Cara melihatnya: hitung F di banyak titik peta (grid), lalu gambar <b>garis ketinggian nol</b> (kontur level 0). Cara menghitung y untuk x tertentu: <b>Newton</b> = tebak, perbaiki, tebak lagi.",
  tujuan: ["Membedakan eksplisit–implisit", "dy/dx = −F_x/F_y", "Kontur level-0 dengan meshgrid", "Newton skalar (pakai F_y) & Newton 2D (Jacobian)", "Studi kasus kedalaman normal Manning"],
  konsep: [
    { h: "Teorema fungsi implisit (praktis)", p: "Jika F(x₀,y₀)=0 dan <b>F_y ≠ 0</b>, di sekitar x₀ ada fungsi y(x) tunggal dengan dy/dx = −F_x/F_y. Titik F_y = 0 (mis. (±5,0) pada lingkaran) = kurva berbalik; Newton terhadap y bermasalah (bagi nol)." },
    { h: "Metode kontur", p: "<code>X, Y = np.meshgrid(g, g)</code> → <code>plt.contour(X, Y, F(X,Y), levels=[0])</code>. Kunci: <b>rentang grid harus mencakup seluruh kurva</b> (folium butuh ≈[−6,7], bukan [−3,3]) dan resolusi cukup." },
    { h: "Newton skalar untuk y", p: "y<sub>n+1</sub> = y<sub>n</sub> − F(x, y<sub>n</sub>)/F_y(x, y<sub>n</sub>). Ulangi untuk banyak x dengan <b>warm start</b> (hasil sebelumnya jadi tebakan)." },
    { h: "Newton 2D (titik potong)", p: "[x,y]<sub>n+1</sub> = [x,y]<sub>n</sub> − J⁻¹[F,G], J = [[F_x,F_y],[G_x,G_y]]. Di kode: <code>delta = np.linalg.solve(J, [F,G])</code>, bukan invers. Koreksi slide lama: vektor kanan = (F, G), bukan (F, F_y). <b>Tebakan awal menentukan titik mana yang ditemukan</b>." },
    { h: "Manning (implisit)", p: "Q = (1/n)·A·R<sup>2/3</sup>·S<sup>1/2</sup>, A=(b+my)y, P=b+2y√(1+m²), R=A/P. y tidak bisa diisolasi → selesaikan F(y)=Q<sub>Manning</sub>(y)−Q=0 (Newton dgn turunan beda tengah / <code>brentq</code>)." }
  ],
  kode: [
    { c: "g = np.linspace(-6, 6, 400)\nX, Y = np.meshgrid(g, g)\nplt.contour(X, Y, X**2 + Y**2 - 25, levels=[0])", k: "Gambar kurva implisit sebagai kontur level 0." },
    { c: "ax.set_aspect('equal')", k: "Skala x = y supaya lingkaran tidak terlihat lonjong." },
    { c: "import sympy as sp\nx, y = sp.symbols('x y')\ndydx = sp.simplify(-sp.diff(F, x) / sp.diff(F, y))", k: "Turunan implisit simbolik." },
    { c: "y_baru = y - F(x, y) / F_y(x, y)", k: "Satu langkah Newton untuk y." },
    { c: "delta = np.linalg.solve(jacobian(v), fungsi(v))\nv = v - delta", k: "Satu langkah Newton 2D." },
    { c: "from scipy.optimize import brentq\nyn = brentq(lambda y: debit(y) - Q, 1e-6, 10)", k: "Pencari akar terkurung (bracket) sebagai pembanding." }
  ],
  output: ["Lingkaran: dy/dx = −x/y; di (3,4) = −0,75 (cocok dengan beda hingga). Titik F_y=0: (−5,0), (5,0).", "Newton 2D lingkaran & y=x+1: tebakan [4,2] → (3,4) dalam 5 iterasi; [−5,−2] → (−4,−3) dalam 4 iterasi.", "Manning b=3, m=1,5, n=0,025, S=0,0008, Q=12 → y<sub>n</sub> = <b>1,783163 m</b> (6 iterasi), V = 1,186 m/s.", "Latihan 2.2: F_x = 3x²−9y = −24; F_y = 3y²−9x = 30 → m = <b>0,8</b>. Latihan 2.3: y = √(4−e<sup>0,5</sup>) = <b>1,533388</b>."],
  jebakan: ["Rentang grid terlalu sempit → kurva terpotong.", "Tebakan awal di titik det J = 0 → Jacobian singular.", "Kedalaman negatif saat iterasi → kode menjaga y_baru > 0."],
  refleksi: [
    { q: "Mengapa strategi 'grafik dulu, Newton kemudian' lebih andal?", a: "Grafik kontur memberi perkiraan letak & jumlah solusi, sehingga tebakan awal dekat akar yang benar dan semua titik potong bisa ditemukan." },
    { q: "Apa pengaruh kekasaran n terhadap kedalaman normal?", a: "n lebih besar (saluran tanah berumput 0,030 vs beton 0,013) → aliran lebih terhambat → kedalaman normal lebih besar untuk Q yang sama." }
  ]
},
{
  id: "m03", grup: "kuliah", no: "M03", judul: "Konvergensi, galat, bisection",
  sumber: "Modul Kuliah 03 — Konvergensi & Bisection (Kontrak: Pertemuan 9)",
  bayi: "Mencari akar = main <b>tebak angka</b>. <b>Bisection</b>: tahu jawabannya di antara a dan b (karena tanda f(a) dan f(b) berbeda), lalu terus <b>potong dua</b> wilayahnya. Pasti ketemu, tapi pelan. <b>Newton</b> seperti meluncur mengikuti kemiringan: super cepat kalau tebakannya dekat. <b>Konvergen</b> = makin lama makin dekat jawaban.",
  tujuan: ["Galat absolut, relatif, residual, kriteria henti", "Pola iterasi titik tetap dari g'(s)", "Bisection + prediksi iterasi", "Orde konvergensi: bisection vs Newton vs secant", "Studi kasus DO sag Streeter–Phelps"],
  konsep: [
    { h: "Galat", p: "Galat sejati |x<sub>n</sub> − x*| (hanya bila x* diketahui). Galat relatif hampiran |x<sub>n</sub> − x<sub>n−1</sub>|/|x<sub>n</sub>| (kriteria henti praktis). Residual |f(x<sub>n</sub>)|. Kriteria henti yang baik = toleransi kecil <b>dan</b> batas iterasi maksimum." },
    { h: "Pola titik tetap x = g(x)", p: "0<g'<1 konvergen monoton · −1<g'<0 konvergen berosilasi · |g'|=1 netral/tak konklusif · |g'|>1 divergen. Koreksi slide: |g'|<1 menjamin konvergen; <b>monoton hanya bila g' positif</b>." },
    { h: "Bisection", p: "Syarat f kontinu & f(a)·f(b) < 0 (Teorema Nilai Antara). Galat ≤ (b−a)/2<sup>n</sup> → <b>n ≥ log₂((b−a)/tol)</b> — bisa diprediksi sebelum jalan. Kelemahan: linear (faktor ½), perlu bracket, tak bisa akar 'menyentuh' seperti (x−1)²." },
    { h: "Orde konvergensi p", p: "e<sub>n+1</sub> ≈ C·e<sub>n</sub><sup>p</sup>. Bisection p=1, secant ≈1,618, Newton p=2. Estimasi: p ≈ ln(e<sub>n+1</sub>/e<sub>n</sub>)/ln(e<sub>n</sub>/e<sub>n−1</sub>). Grafik semilog galat: bisection ≈ garis lurus, Newton melengkung tajam." },
    { h: "Dua akar butuh dua bracket", p: "DO sag turun lalu pulih → DO(t)=DO<sub>baku</sub> punya 2 akar. Bracket [0,15] memuat keduanya → f(a)·f(b) > 0 → ditolak. Pisahkan dengan t<sub>c</sub> (waktu kritis) atau pindai grid mencari pergantian tanda." }
  ],
  kode: [
    { c: "n_prediksi = math.ceil(math.log2((b - a) / tol))", k: "Prediksi jumlah iterasi bisection." },
    { c: "if fa * fb > 0:\n    raise ValueError('akar belum terkurung')", k: "Cek bracket valid." },
    { c: "c = (a + b) / 2\nif fa * fc < 0: b = c\nelse: a = c", k: "Inti bisection: pilih separuh yang berganti tanda." },
    { c: "x -= f(x) / df(x)", k: "Langkah Newton-Raphson." },
    { c: "x2 = x1 - f1*(x1 - x0)/(f1 - f0)", k: "Langkah secant (turunan dihampiri 2 titik)." },
    { c: "plt.semilogy(range(len(err)), err)", k: "Plot galat skala log untuk melihat laju konvergensi." }
  ],
  output: ["Bisection x²−3 pada [1,2], tol 1e−10: prediksi 34 = aktual 34; akar 1,732050807623.", "Newton x²−2 dari 1: 5 iterasi (|f| 1 → 4,4e−16). Secant dari 1,2: 6 iterasi.", "Perbandingan: bisection 47 iterasi (faktor ≈0,50), Newton 6 (p≈2,00), secant 7 (p≈1,67).", "DO sag: t<sub>c</sub> = 1,834 hari, DO min 3,737 mg/L; DO < 5 antara t = 0,695 dan 3,757 hari (durasi 3,06 hari).", "Latihan 3.2: akar x³−x−2 = <b>1,52137970</b>; prediksi 27 = aktual 27. Exit ticket [0,10] galat 1e−6 → <b>24 iterasi</b>."],
  jebakan: ["Bracket yang memuat dua akar.", "Hanya memakai tol tanpa batas iterasi.", "Mengira |g'|<1 selalu monoton."],
  refleksi: [
    { q: "Bagaimana mencari bracket otomatis bila t_c tidak diketahui?", a: "Pindai grid titik t, hitung f di tiap titik, ambil sub-interval yang tanda f-nya berganti (f(tᵢ)·f(tᵢ₊₁) < 0)." },
    { q: "Mengapa jumlah evaluasi fungsi juga penting, bukan hanya iterasi?", a: "Newton butuh f dan f' tiap iterasi, secant hanya 1 evaluasi baru; biaya komputasi nyata ditentukan jumlah evaluasi fungsi." }
  ]
},
{
  id: "m04", grup: "kuliah", no: "M04", judul: "Fungsi eksplisit & skema numerik eksplisit",
  sumber: "Modul Kuliah 04 — Python untuk Fungsi Eksplisit (Kontrak: Pertemuan 10)",
  bayi: "Fungsi eksplisit = <b>mesin otomatis</b>: masukkan x, langsung keluar y, tanpa tebak-tebakan. Tulis fungsinya supaya bisa menerima <b>banyak x sekaligus</b> (array). <b>Skema eksplisit</b> (Euler, RK4, FTCS) = menghitung langkah besok langsung dari keadaan hari ini, seperti berjalan selangkah demi selangkah. Langkah terlalu besar → bisa jatuh (tidak stabil).",
  tujuan: ["Evaluasi tervektorisasi", "Turunan beda tengah & integral quad vs SymPy", "Kapan implisit bisa dieksplisitkan", "FTCS & syarat r ≤ ½", "Euler (orde 1) vs RK4 (orde 4)", "Sensitivitas profil DO"],
  konsep: [
    { h: "Eksplisit atau bukan?", p: "y = x²−4 eksplisit. y = 3/(x²+xy) <b>bukan</b> (y masih di kanan). x = ln y eksplisit dalam x, bisa dibalik jadi y = eˣ. y = √(1−x²) eksplisit." },
    { h: "Vektorisasi", p: "Pakai <code>np.sin</code>, <code>np.exp</code>, <code>np.log</code> agar fungsi menerima array. Contoh modul: NumPy ≈38× lebih cepat dari loop untuk 1 juta titik." },
    { h: "Beda tengah & h optimum", p: "f'(x) ≈ [f(x+h) − f(x−h)]/(2h), galat ~h². h terlalu kecil → galat pembulatan (~eps/h) naik lagi." },
    { h: "Implisit → eksplisit", p: "x²+y²−1=0 → y = ±√(1−x²), |x|≤1 (dua cabang). x²y+xy²=3 → kuadrat dalam y: y = [−x² ± √(x⁴+12x)]/(2x). Manning & y⁵+16y−32x³+32=0 tidak praktis → numerik." },
    { h: "FTCS (persamaan panas)", p: "u<sub>i</sub><sup>n+1</sup> = u<sub>i</sub><sup>n</sup> + r(u<sub>i+1</sub> − 2u<sub>i</sub> + u<sub>i−1</sub>), r = αΔt/Δx². Stabil hanya bila <b>r ≤ ½</b>. r=0,4 galat 2,17e−4; r=0,6 galat 3,59e+2 (meledak, pola gigi gergaji; faktor amplifikasi 1−4r)." },
    { h: "Euler vs RK4", p: "h dibagi 2 → galat Euler ÷2 (orde 1), galat RK4 ÷16 (orde 4). Orde terukur p = log₂(rasio galat)." }
  ],
  kode: [
    { c: "def kecepatan_jatuh(t):\n    return 9.81*68.1/12.5 * (1 - np.exp(-12.5*t/68.1))", k: "Fungsi tervektorisasi (Latihan 4.1)." },
    { c: "turunan = (f(x0 + h) - f(x0 - h)) / (2*h)", k: "Turunan numerik beda tengah." },
    { c: "from scipy.integrate import quad\nnilai, galat = quad(f, a, b)", k: "Integral numerik 1D." },
    { c: "F = sp.lambdify(x, f_simbolik, 'numpy')", k: "Ubah rumus SymPy jadi fungsi Python/NumPy." },
    { c: "u[1:-1] = u[1:-1] + r*(u[2:] - 2*u[1:-1] + u[:-2])", k: "Satu langkah FTCS dengan slicing (titik dalam saja)." },
    { c: "y[i+1] = y[i] + h*f(x[i], y[i])", k: "Langkah Euler." },
    { c: "y[i+1] = y[i] + h*(k1 + 2*k2 + 2*k3 + k4)/6", k: "Langkah RK4." },
    { c: "from scipy.integrate import solve_ivp\nsol = solve_ivp(f, (x0, x1), [y0])", k: "Pemecah ODE siap pakai sebagai pembanding." }
  ],
  output: ["Galat Euler/RK4 (h=0,2→0,025): Euler 4,40e−1 → 6,55e−2; RK4 1,09e−4 → 2,78e−8. Orde RK4 terukur ≈ <b>3,98</b>.", "Latihan 4.2 (eˣ di x=1): h=1e−1 → 4,5e−3; 1e−3 → 4,5e−7; 1e−5 → 5,9e−11; 1e−8 → 6,6e−9; 1e−11 → 1,0e−5 (naik lagi).", "Latihan 4.1: v(0)=0; v(2)=16,42; v(10)=44,92 m/s."],
  jebakan: ["Memakai math.exp (tidak menerima array).", "Menganggap skema eksplisit = fungsi eksplisit (istilah berbeda).", "Memilih r > ½ pada FTCS."],
  refleksi: [
    { q: "Satu kelebihan & kelemahan skema eksplisit vs implisit?", a: "Kelebihan: sederhana dan murah per langkah (tak perlu menyelesaikan sistem). Kelemahan: syarat stabilitas membatasi ukuran langkah (mis. r ≤ ½), sehingga bisa butuh banyak langkah." },
    { q: "Pada h berapa Euler untuk dL/dt = −k₁L tidak stabil?", a: "Faktor per langkah (1 − k₁h); tidak stabil bila |1 − k₁h| > 1 → h > 2/k₁ = 2/0,35 ≈ 5,7 hari (berosilasi bila h > 1/k₁ ≈ 2,9 hari)." }
  ]
},
{
  id: "m07", grup: "kuliah", no: "M07", judul: "Sistem persamaan linear Ax = b",
  sumber: "Modul Kuliah 07 — Python untuk Sistem Linear (Kontrak: Pertemuan 11)",
  bayi: "Sistem linear = beberapa <b>teka-teki</b> yang harus benar <b>bersamaan</b> (\"jumlah kendaraan 30, jumlah roda 90\"). Kita tulis sebagai <b>Ax = b</b>: A = koefisien, x = yang dicari, b = hasil. Komputer menyelesaikannya dengan <b>eliminasi Gauss</b>: buat bentuk tangga, lalu selesaikan dari bawah (substitusi balik).",
  tujuan: ["Klasifikasi solusi dengan rank", "Memodelkan masalah jadi Ax=b + cek kewajaran", "Gauss berpivot & substitusi balik", "Cramer vs Gauss vs np.linalg.solve", "Neraca massa reaktor & cond(A)"],
  konsep: [
    { h: "Jenis solusi (rank)", p: "rank(A) = rank([A|b]) = n → <b>tunggal</b>; rank(A) = rank([A|b]) < n → <b>tak hingga</b>; rank(A) < rank([A|b]) → <b>tidak ada</b>. Grafik 2D: berpotongan / berimpit / sejajar." },
    { h: "Langkah pemodelan", p: "(1) tetapkan variabel+satuan, (2) satu persamaan per informasi independen, (3) susun A & b, (4) selesaikan, (5) <b>cek kewajaran fisik</b> (non-negatif, bilangan bulat, orde besaran). Contoh parkir 30 kendaraan/95 roda → 12,5 motor = TIDAK wajar." },
    { h: "Gauss berpivot", p: "Operasi baris → segitiga atas → substitusi balik; biaya ≈ (2/3)n³. <b>Pivoting parsial</b>: tukar baris agar pivot bernilai mutlak terbesar, mencegah pembagian angka sangat kecil (contoh pivot 1e−17 tanpa pivot memberi x = 0 salah total)." },
    { h: "Cramer", p: "xᵢ = det(Aᵢ)/det(A). Perlu n+1 determinan → paling boros. Koreksi slide: Cramer <b>tidak</b> efisien untuk sistem besar. <code>np.linalg.solve</code> memakai LU berpivot (LAPACK)." },
    { h: "Bilangan kondisi", p: "cond(A) besar → solusi peka galat data; hilang ≈ log₁₀(cond) digit. Studi kasus reaktor cond = 3,85 → 'sehat'." }
  ],
  kode: [
    { c: "A = np.array([[1, 1, 1], [2, 1, 3], [1, -1, 1]], dtype=float)\nb = np.array([6, 14, 2], dtype=float)\nx = np.linalg.solve(A, b)", k: "Selesaikan Ax = b (hasil x=0, y=2, z=4)." },
    { c: "A @ x", k: "Perkalian matriks untuk verifikasi (harus = b)." },
    { c: "np.linalg.matrix_rank(A)\nnp.linalg.matrix_rank(np.column_stack((A, b)))", k: "rank A dan rank matriks diperbesar [A|b]." },
    { c: "p = k + np.argmax(np.abs(aug[k:, k]))\naug[[k, p]] = aug[[p, k]]", k: "Pivoting parsial: tukar baris k dengan baris pivot terbesar." },
    { c: "for i in range(n-1, -1, -1):\n    x[i] = (c[i] - U[i, i+1:] @ x[i+1:]) / U[i, i]", k: "Substitusi balik (Latihan 7.3)." },
    { c: "np.linalg.det(A); np.linalg.cond(A)", k: "Determinan & bilangan kondisi." }
  ],
  output: ["SPLDV 2x+3y=6, x−y=3 → x=3, y=0. SPLTV → x=0, y=2, z=4.", "Gauss [[2,1,−1],[−3,−1,2],[−2,1,2]], b=[8,−11,−3] → [2, 3, −1].", "Reaktor CSTR seri: c₁=59,843; c₂=49,869; c₃=39,370 mg/L; efisiensi 60,6%; neraca 1000 = 393,7 + 606,3 g/jam; cond 3,85.", "Latihan 7.2 agregat: [pasir, kerikil halus, kerikil kasar] = <b>[16, 60, 24] ton</b>."],
  jebakan: ["Lupa dtype=float → pembagian integer pada versi lama/hasil aneh.", "Tidak mengecek kewajaran fisik solusi.", "Menghitung invers (inv(A) @ b) — lebih mahal & kurang stabil daripada solve."],
  refleksi: [
    { q: "Mengapa Gauss tanpa pivot memberi x = 0 pada contoh pivot 1e−17?", a: "Pengali 1/1e−17 = 1e17 sangat besar sehingga angka lain 'tenggelam' oleh pembulatan floating point (1 − 1e17 ≈ −1e17); informasi x hilang. Pivoting menukar baris sehingga pembagi = 1." },
    { q: "Bagaimana efisiensi berubah bila resirkulasi R dinaikkan?", a: "Coba di kode: ubah R lalu hitung ulang c₃. Resirkulasi meningkatkan pencampuran sehingga sistem mendekati satu reaktor teraduk besar; untuk reaksi orde-1 itu cenderung menurunkan efisiensi dibanding aliran seri (mendekati plug-flow)." }
  ]
},
{
  id: "colab", grup: "kuliah", no: "K0", judul: "Pengantar Python di Google Colab (slide kuliah)",
  sumber: "Slide Pengantar Pemrograman — Python di Google Colab",
  bayi: "Alur kerja kuliah ini selalu: <b>Akun Google → Notebook → Kode → Grafik → Ekspor</b>. Kalau bingung karena error, resep ajaibnya: <b>Restart runtime → jalankan ulang semua sel → baca pesan error dari bawah</b>.",
  tujuan: ["Masuk Colab & notebook baru (colab.new)", "Menulis & menjalankan sel", "Membuat grafik & menyimpannya", "Unggah/unduh file & berbagi notebook"],
  konsep: [
    { h: "Unggah & unduh", p: "<code>from google.colab import files</code> → <code>files.upload()</code> / <code>files.download('hasil.csv')</code>. File di runtime bersifat <b>sementara</b>." },
    { h: "Google Drive", p: "<code>drive.mount('/content/drive')</code> agar hasil tetap ada setelah sesi berakhir." },
    { h: "Pustaka", p: "<code>%pip install nama_pustaka</code> (atau <code>!pip</code>), lalu import. CPU standar cukup untuk latihan dasar." },
    { h: "Ekspor notebook", p: "File → Download .ipynb (untuk dibuka lagi) / .py (skrip) / cetak PDF. Bersihkan data sensitif sebelum berbagi." }
  ],
  kode: [
    { c: "x = np.linspace(0, 10, 100)\ny = x**2\nplt.plot(x, y, label='y = x²')\nplt.xlabel('x'); plt.ylabel('y'); plt.title('Grafik fungsi kuadrat')\nplt.grid(True); plt.legend(); plt.show()", k: "Grafik lengkap pertama." },
    { c: "plt.savefig('grafik_fungsi.png', dpi=300, bbox_inches='tight')\nplt.show()", k: "Simpan sebelum show." },
    { c: "from google.colab import drive\ndrive.mount('/content/drive')", k: "Hubungkan Google Drive." }
  ],
  output: ["Latihan mandiri slide: waktu=[0,1,2,3,4], jarak=[0,2,5,9,14] → grafik jarak vs waktu berlabel + grid, simpan PNG, unduh .ipynb."],
  jebakan: ["Mount Drive di notebook yang tidak tepercaya.", "Lupa bahwa file runtime hilang setelah sesi."],
  refleksi: []
}
];
window.CATATAN_SUMBER = "Modul kuliah yang ada di berkas: 02 (Fungsi Implisit, P9), 03 (Konvergensi & Bisection, P9), 04 (Fungsi Eksplisit, P10), 07 (Sistem Linear, P11), plus slide Pengantar Colab. Modul 04 menyebut Newton-Raphson 'dibahas rinci di Modul 6' dan Modul 02 menyebut 'Modul 8 (Sistem Non-Linear)' — modul 05, 06, 08 TIDAK ada di berkas yang diunggah, jadi isinya tidak dibahas di sini.";
