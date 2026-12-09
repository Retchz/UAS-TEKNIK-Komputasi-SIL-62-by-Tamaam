/* Latihan soal per pertemuan. tipe: "pg" (pilihan ganda, auto-cek) atau "esai" (lihat jawaban). */
window.SOAL = {
p1: [
  { tipe: "pg", q: "Hasil <code>print(7 / 2, 7 ** 2)</code> adalah…", opsi: ["3 49", "3.5 49", "3.5 14", "3 14"], jawab: 1, bahas: "/ selalu menghasilkan float (3.5); ** adalah pangkat (7² = 49)." },
  { tipe: "pg", q: "<code>x = input(\"Angka: \")</code> lalu pengguna mengetik 2. Nilai <code>x * 3</code> adalah…", opsi: ["6", "'222'", "Error", "2.0"], jawab: 1, bahas: "input() selalu mengembalikan str; str × 3 = mengulang teks. Pakai float(input(...))." },
  { tipe: "pg", q: "Menjalankan <code>Print(\"Halo\")</code> menghasilkan…", opsi: ["Halo", "SyntaxError", "NameError", "TypeError"], jawab: 2, bahas: "Python peka huruf besar-kecil; nama Print tidak ada → NameError." },
  { tipe: "esai", q: "Tulis kode menghitung debit saluran persegi lebar 2,5 m, kedalaman 0,6 m, kecepatan 1,2 m/s dan tampilkan dengan satuan.", jawab: "<pre>lebar, kedalaman, kecepatan = 2.5, 0.6, 1.2\nluas = lebar * kedalaman          # 1.5 m2\ndebit = luas * kecepatan           # 1.8 m3/s\nprint(\"Debit =\", debit, \"m3/s\")</pre>Hasil: 1.8 m³/s (bisa tampil 1.7999999999999998 karena pembulatan float; gunakan round(debit, 2))." },
  { tipe: "esai", q: "Mengapa sel yang benar bisa error 'NameError' setelah runtime Colab terputus?", jawab: "Runtime baru tidak menyimpan variabel lama; sel pendefinisi variabel belum dijalankan ulang. Jalankan dari atas (Run all)." }
],
p2: [
  { tipe: "pg", q: "<code>d = [2.4, 3.1, 2.8, 4.0, 3.7]</code>. Nilai <code>d[-1]</code> dan <code>d[:2]</code>?", opsi: ["2.4 dan [2.4, 3.1, 2.8]", "3.7 dan [2.4, 3.1]", "3.7 dan [3.1, 2.8]", "4.0 dan [2.4, 3.1]"], jawab: 1, bahas: "-1 = elemen terakhir; [:2] = indeks 0 dan 1." },
  { tipe: "pg", q: "Kecepatan 1.0 m/s dengan aturan: <0,3 lambat; 0,3–<1,0 sedang; ≥1,0 cepat. Kode <code>if v < 0.3 … elif v < 1.0 … else …</code> menghasilkan…", opsi: ["lambat", "sedang", "cepat", "error"], jawab: 2, bahas: "1.0 < 1.0 salah, jadi masuk else = cepat." },
  { tipe: "pg", q: "Loop <code>nilai=1.0</code>; <code>while nilai >= 0.001: nilai/=2; it+=1</code>. Nilai it akhir?", opsi: ["9", "10", "11", "1000"], jawab: 1, bahas: "1/2¹⁰ = 0.000977 < 0.001 → 10 iterasi." },
  { tipe: "pg", q: "Fungsi tanpa baris return, ketika dipanggil <code>h = f(3)</code>, nilai h adalah…", opsi: ["0", "3", "None", "Error"], jawab: 2, bahas: "Fungsi tanpa return mengembalikan None." },
  { tipe: "esai", q: "Buat fungsi luas_trapesium(b, m, y) dan hitung untuk b=3, m=1,5, y=2.", jawab: "<pre>def luas_trapesium(b, m, y):\n    return (b + m * y) * y\nprint(luas_trapesium(3, 1.5, 2), \"m2\")   # 12.0 m2</pre>" },
  { tipe: "esai", q: "Hitung total, rata-rata, maks, min debit [2.4, 3.1, 2.8, 4.0, 3.7] memakai perulangan (tanpa sum/max).", jawab: "<pre>debit = [2.4, 3.1, 2.8, 4.0, 3.7]\ntotal = 0; maks = debit[0]; mins = debit[0]\nfor q in debit:\n    total += q\n    if q > maks: maks = q\n    if q < mins: mins = q\nprint(total, total/len(debit), maks, mins)   # 16.0 3.2 4.0 2.4</pre>" }
],
p3: [
  { tipe: "pg", q: "<code>np.linspace(0, 10, 6)</code> menghasilkan…", opsi: ["[0,1,2,...,10]", "[0,2,4,6,8,10]", "[0,2,4,6,8]", "6 angka acak"], jawab: 1, bahas: "6 titik berjarak sama termasuk kedua ujung." },
  { tipe: "pg", q: "<code>np.arange(1, 8)</code> menghasilkan…", opsi: ["1..8", "1..7", "0..7", "8 angka"], jawab: 1, bahas: "arange berhenti SEBELUM nilai akhir." },
  { tipe: "pg", q: "<code>h = np.array([12,0,35.5,80.2,5.1,0,60])</code>. <code>h.argmax()</code> = …", opsi: ["80.2", "3", "4", "6"], jawab: 1, bahas: "argmax = posisi (indeks) nilai terbesar → 3 (hari ke-4)." },
  { tipe: "pg", q: "<code>print(\"Rata = \" + rata_rata(debit))</code> dengan rata_rata mengembalikan float menghasilkan…", opsi: ["NameError", "TypeError", "IndexError", "Berhasil"], jawab: 1, bahas: "str + float tidak bisa → TypeError. Pakai print(\"Rata =\", nilai) atau f-string." },
  { tipe: "esai", q: "c = 100·exp(−0,6t), t = linspace(0,5,51). Tentukan waktu pertama c ≤ 50 dan jelaskan kenapa bukan 1,155 jam.", jawab: "<pre>t = np.linspace(0, 5, 51)\nc = 100 * np.exp(-0.6 * t)\nidx = np.where(c <= 50)[0][0]\nprint(t[idx])   # 1.2</pre>Teori ln2/0,6 = 1,155 jam, tetapi grid hanya tiap 0,1 jam sehingga titik pertama yang memenuhi adalah 1,2." },
  { tipe: "esai", q: "Hitung banyak data konsentrasi > 15 mg/L dari [12,15,11,18,20,16,14].", jawab: "<pre>k = np.array([12,15,11,18,20,16,14])\nprint(k[k > 15], (k > 15).sum())   # [18 20 16] 3</pre>15 tidak ikut karena syaratnya 'lebih besar dari'." }
],
p4: [
  { tipe: "pg", q: "Hujan median 0 mm dan mean 5,01 mm. Artinya distribusi…", opsi: ["simetris", "menceng ke kiri", "menceng ke kanan", "seragam"], jawab: 2, bahas: "Mean > median: beberapa hari hujan besar menarik mean ke atas, lebih dari separuh hari = 0." },
  { tipe: "pg", q: "Q1 = 20,6 dan Q3 = 44,19. Batas atas outlier IQR adalah…", opsi: ["44,19", "67,78", "79,58", "92,78"], jawab: 2, bahas: "IQR = 23,59; 44,19 + 1,5×23,59 = 79,58." },
  { tipe: "pg", q: "Kolom curah hujan punya 7 NaN. Tindakan yang benar untuk menghitung statistik…", opsi: ["fillna(0)", "dropna() hanya pada kolom itu, catat jumlahnya", "Hapus seluruh baris dataset", "Ganti dengan mean"], jawab: 1, bahas: "Modul: abaikan hanya yang benar-benar kosong; jangan samakan NaN dengan 0; catat jumlah yang tidak disertakan." },
  { tipe: "pg", q: "pandas <code>.var()</code> dan <code>.std()</code> secara default memakai…", opsi: ["populasi (ddof=0)", "sampel (ddof=1)", "median", "tergantung data"], jawab: 1, bahas: "Default pandas ddof=1 (sampel)." },
  { tipe: "esai", q: "CV hujan Jakarta = 214%. Apakah CV ini representatif? Jelaskan.", jawab: "Kurang representatif. Mean hujan kecil (5 mm) karena >50% hari bernilai 0, sehingga std/mean menjadi sangat besar. Lebih informatif memakai persentil (P90 = 14,25 mm), jumlah/persentase hari hujan (167 dari 358 hari = 46,6%) dan boxplot." },
  { tipe: "esai", q: "Tulis kode menampilkan tanggal & nilai kandidat outlier IQR kolom 'rainfall_mm'.", jawab: "<pre>x = data[\"rainfall_mm\"].dropna()\nq1, q3 = x.quantile(0.25), x.quantile(0.75)\niqr = q3 - q1\nbawah, atas = q1 - 1.5*iqr, q3 + 1.5*iqr\nkandidat = data[(data[\"rainfall_mm\"] < bawah) | (data[\"rainfall_mm\"] > atas)]\nprint(kandidat[[\"date\", \"rainfall_mm\"]])</pre>Jakarta: batas atas 15,25 mm → 34 kandidat." },
  { tipe: "esai", q: "Persentase hari hujan: 167 hari > 0 mm, data tersedia 358, NaN 7. Berapa persen dan kenapa penyebutnya 358?", jawab: "167/358 × 100 = 46,6%. Penyebut adalah hari dengan data tersedia; hari NaN tidak diketahui hujan atau tidak, jadi tidak boleh dihitung sebagai hari kering." }
],
p5: [
  { tipe: "pg", q: "Output <code>df.index.to_series().diff().value_counts()</code> = '1 days 120' pada 121 baris berarti…", opsi: ["Ada 120 NaN", "Tanggal berurutan tanpa lubang", "Ada 1 tanggal hilang", "Index belum datetime"], jawab: 1, bahas: "120 selisih semuanya 1 hari." },
  { tipe: "pg", q: "<code>df.resample('MS')</code> error 'Only valid with DatetimeIndex'. Penyebabnya…", opsi: ["Ada NaN", "Kolom tanggal belum jadi index datetime", "Nama kolom salah", "Data terlalu sedikit"], jawab: 1, bahas: "Lakukan pd.to_datetime lalu set_index." },
  { tipe: "pg", q: "Kolom MA_14 punya NaN pada 13 baris pertama. Ini…", opsi: ["Error data", "Normal karena window belum penuh", "Karena ada missing value", "Harus diisi 0"], jawab: 1, bahas: "rolling(14) baru punya 14 data pada baris ke-14." },
  { tipe: "pg", q: "Korelasi debit dengan lag_1, lag_3, lag_7 = 0,950; 0,743; 0,421. Interpretasi paling tepat…", opsi: ["Debit kemarin menyebabkan debit hari ini", "Hubungan linear melemah seiring jarak waktu (memori aliran memudar)", "Lag 7 paling berguna", "Data salah"], jawab: 1, bahas: "Korelasi = hubungan linear, bukan sebab-akibat; menurun seiring lag." },
  { tipe: "pg", q: "Mean bulanan tertinggi Point of Rocks = Maret (9677 cfs), max bulanan tertinggi = Februari (28 100 cfs). Kesimpulan…", opsi: ["Ada kesalahan hitung", "Bulan mean tertinggi tidak selalu punya puncak tertinggi", "Februari lebih basah sepanjang bulan", "Harus pakai sum"], jawab: 1, bahas: "Max ditentukan satu kejadian puncak; mean oleh seluruh hari dalam bulan." },
  { tipe: "esai", q: "Anacostia: 15 NaN dari 121 hari. Hitung persentase & tulis kodenya.", jawab: "<pre>n = df[\"debit_harian_cfs\"].isna().sum()\nprint(n / len(df) * 100)   # 12.40 %</pre>" },
  { tipe: "esai", q: "Mengapa MA_7 Anacostia punya 36 NaN padahal data NaN hanya 15?", jawab: "6 NaN di awal (window belum penuh) + setiap NaN membuat 7 jendela yang memuatnya ikut NaN; NaN yang beruntun (25 Jan–9 Feb) memperpanjang lubang. Bisa dikurangi dengan rolling(7, min_periods=4) → 16 NaN." },
  { tipe: "esai", q: "Lengkapi fungsi ringkasan_debit_lengkap(data, percentile=(10,50,90)).", jawab: "<pre>def ringkasan_debit_lengkap(data, percentile=(10, 50, 90)):\n    x = data.dropna()\n    hasil = {}\n    for p in percentile:\n        hasil[f\"P{p}\"] = x.quantile(p / 100)\n    hasil[\"mean\"] = x.mean()\n    hasil[\"std\"] = x.std()\n    hasil[\"cv_persen\"] = x.std() / x.mean() * 100\n    return pd.Series(hasil)</pre>Anacostia default: P10 19,45; P50 34,90; P90 133,0; mean 63,22; std 82,01; CV 129,7%." },
  { tipe: "esai", q: "Kenapa cumsum debit dalam cfs bukan volume?", jawab: "cfs adalah laju (ft³/detik). Volume = integral debit terhadap waktu: ∑ debit × Δt (86400 s/hari) lalu konversi ft³ → m³ (×0,0283)." }
],
p6: [
  { tipe: "pg", q: "Ringkasan bulanan yang benar untuk rainfall, suhu, angin adalah…", opsi: ["sum, sum, sum", "mean, mean, mean", "sum, mean, mean", "max, mean, sum"], jawab: 2, bahas: "Hujan = akumulasi (sum), suhu & angin = kondisi rata-rata (mean)." },
  { tipe: "pg", q: "Pada windrose, batang terpanjang menunjukkan…", opsi: ["Angin terkencang", "Arah asal angin paling sering", "Arah tujuan angin", "Rata-rata arah"], jawab: 1, bahas: "Panjang = frekuensi; kecepatan dari warna/kelas." },
  { tipe: "pg", q: "Arah angin 90° berarti angin datang dari…", opsi: ["Utara", "Timur", "Selatan", "Barat"], jawab: 1, bahas: "0 N, 90 E, 180 S, 270 W; arah = dari mana angin datang." },
  { tipe: "pg", q: "Korelasi suhu vs RH Jakarta r = −0,561. Kalimat yang tepat…", opsi: ["Kelembapan menyebabkan suhu turun", "Hari lebih panas cenderung lebih kering; korelasi tidak membuktikan sebab-akibat", "Tidak ada hubungan", "Hubungan positif kuat"], jawab: 1, bahas: "Negatif sedang; hindari klaim kausal." },
  { tipe: "pg", q: "P90 hujan Bandung = 17,5 mm artinya…", opsi: ["90% hari hujannya 17,5 mm", "Hanya ~10% hari punya hujan > 17,5 mm", "Rata-rata hujan 17,5 mm", "Baku mutu hujan"], jawab: 1, bahas: "P90 dilampaui oleh sekitar 10% data." },
  { tipe: "esai", q: "Tulis kode 3 bulan terbasah dan 2 bulan terdingin dataset Bandung.", jawab: "<pre>bd = pd.read_csv(\"dataset_tugas_mandiri_klimatologi_Bandung_2025.csv\", parse_dates=[\"date\"])\nm = bd.set_index(\"date\").resample(\"ME\").agg({\"rainfall_mm\": \"sum\", \"temp_avg_C\": \"mean\"})\nprint(m[\"rainfall_mm\"].nlargest(3))   # Nov 474.8, Des 465.9, Feb 417.7\nprint(m[\"temp_avg_C\"].nsmallest(2))   # Jan 22.49, Feb 22.50</pre>" },
  { tipe: "esai", q: "Mengapa missing rainfall tidak boleh langsung diganti 0?", jawab: "0 berarti 'tidak hujan' (informasi sah), sedangkan NaN berarti 'tidak tercatat'. Mengganti dengan 0 membuat total & rata-rata turun palsu dan menambah hari kering yang belum tentu kering." },
  { tipe: "esai", q: "Tambahkan fitur ke ringkasan_klimatologi dan jelaskan.", jawab: "Contoh: tambah 'min', 'max', 'P95', 'n_valid': x.count(). n_valid menunjukkan berapa data yang benar-benar dipakai (penting karena ada NaN); P95 menggambarkan kejadian ekstrem." }
],
p7: [
  { tipe: "pg", q: "Untuk membandingkan distribusi DO antara Hulu, Tengah, Hilir, grafik paling tepat…", opsi: ["Line plot", "Boxplot per stasiun", "Pie chart", "Histogram gabungan"], jawab: 1, bahas: "Membandingkan distribusi antar kelompok → boxplot." },
  { tipe: "pg", q: "Kode statistik per stasiun yang benar…", opsi: ["data.groupby('station')[cols].agg(['mean','median','std'])", "data.resample('station').mean()", "data['station'].mean()", "data.pivot('station')"], jawab: 0, bahas: "groupby lalu agg." },
  { tipe: "pg", q: "Suhu–DO: gabungan r = −0,35, per stasiun −0,59 s/d −0,66. Penjelasan terbaik…", opsi: ["Perhitungan salah", "Perbedaan antarstasiun mengaburkan hubungan di data gabungan", "Suhu tidak berpengaruh", "Harus pakai Spearman"], jawab: 1, bahas: "Selalu cek per kelompok; DO hilir rendah karena faktor lain (beban pencemar)." },
  { tipe: "pg", q: "P90 turbidity = 35,38 NTU dipakai sebagai…", opsi: ["Baku mutu resmi", "Ambang relatif 10% observasi tertinggi", "Rata-rata", "Batas alat"], jawab: 1, bahas: "Modul: P90 sebagai threshold relatif, bukan baku mutu." },
  { tipe: "esai", q: "Modifikasi ringkasan_kualitas agar menerima argumen stasiun.", jawab: "<pre>def ringkasan_kualitas(df, kolom, stasiun=None):\n    if stasiun is not None:\n        df = df[df[\"station_code\"] == stasiun]\n    x = df[kolom]\n    return pd.Series({\"mean\": x.mean(), \"median\": x.median(),\n                      \"min\": x.min(), \"max\": x.max(), \"std\": x.std()})\nfor s in [\"UP\", \"MID\", \"DOWN\"]:\n    print(s, ringkasan_kualitas(data, \"DO_mg_L\", s)[\"mean\"])   # 7.73 6.76 5.79</pre>" },
  { tipe: "esai", q: "Variabel apa yang paling berubah antarstasiun dan bagaimana membuktikannya secara adil?", jawab: "Hitung perubahan relatif (%) rata-rata Hilir terhadap Hulu karena satuan berbeda: turbidity +226% (terbesar), nitrat +128%, fosfat +116%, konduktivitas +93%, DO −25%, pH −2,8%." },
  { tipe: "esai", q: "Data lalu lintas: weekend rata-rata 509,8 kend/jam, weekday 393,4. Bagaimana menuliskannya?", jawab: "Laporkan apa adanya dengan bukti: 'Pada dataset ini volume weekend lebih tinggi (509,8 vs 393,4 kend/jam; 10 jam tersibuk semuanya Sabtu/Minggu). Temuan ini berbeda dari dugaan umum; perlu dicek konteks lokasi (mis. kawasan wisata) dan data ini sintetis.' Jangan memaksakan kesimpulan sesuai dugaan (confirmation bias)." },
  { tipe: "esai", q: "Sebutkan syarat minimum mini-project.", jawab: "Data checking (head/info/describe + NaN), keputusan cleaning + alasan, ≥4 statistik relevan, ≥2 jenis analisis berbeda, ≥3 grafik berbeda tujuan, ≥1 function berulang, interpretasi tiap temuan, kesimpulan + keterbatasan." }
],
m02: [
  { tipe: "pg", q: "dy/dx untuk lingkaran x² + y² − 25 = 0 adalah…", opsi: ["x/y", "−x/y", "−y/x", "2x"], jawab: 1, bahas: "−F_x/F_y = −2x/2y = −x/y." },
  { tipe: "pg", q: "Kurva implisit F(x,y)=0 digambar dengan…", opsi: ["plt.plot(x, F)", "plt.contour(X, Y, F(X,Y), levels=[0])", "plt.hist", "plt.scatter(x, y)"], jawab: 1, bahas: "Kontur level 0 dari permukaan z = F(x,y)." },
  { tipe: "pg", q: "Pada Newton 2D, vektor ruas kanan yang benar adalah…", opsi: ["(F, F_y)", "(F, G)", "(F_x, F_y)", "(G_x, G_y)"], jawab: 1, bahas: "Koreksi slide lama: J·Δ = (F, G)." },
  { tipe: "esai", q: "Hitung kemiringan folium x³ + y³ − 9xy = 0 di (2, 4).", jawab: "F_x = 3x² − 9y = 12 − 36 = −24; F_y = 3y² − 9x = 48 − 18 = 30; m = −F_x/F_y = 24/30 = 0,8." },
  { tipe: "esai", q: "Cari y > 0 pada e^x + y² − 4 = 0 untuk x = 0,5 dengan Newton.", jawab: "<pre>x, y = 0.5, 1.0\nwhile True:\n    y_baru = y - (np.exp(x) + y**2 - 4) / (2*y)\n    if abs(y_baru - y) < 1e-12: break\n    y = y_baru\nprint(y_baru)   # 1.533387990464</pre>" },
  { tipe: "esai", q: "Mengapa Newton untuk y gagal di (5, 0) pada lingkaran?", jawab: "Di sana F_y = 2y = 0 sehingga langkah F/F_y membagi dengan nol; secara geometri kurva berbalik dan y(x) tidak tunggal." }
],
m03: [
  { tipe: "pg", q: "Bisection pada [1,2] dengan tol 1e−8 butuh minimal… iterasi", opsi: ["8", "24", "27", "34"], jawab: 2, bahas: "log₂(1/1e−8) = 26,6 → 27." },
  { tipe: "pg", q: "g'(s) = −0,67 pada iterasi titik tetap. Polanya…", opsi: ["monoton", "berosilasi lalu konvergen", "divergen", "netral"], jawab: 1, bahas: "−1 < g' < 0 → konvergen berosilasi (contoh g = cos x)." },
  { tipe: "pg", q: "Orde konvergensi Newton untuk akar sederhana adalah…", opsi: ["1", "1,618", "2", "4"], jawab: 2, bahas: "Kuadratik." },
  { tipe: "pg", q: "f(a)·f(b) > 0 berarti…", opsi: ["Pasti tidak ada akar", "Akar belum terkurung (bisa 0 atau jumlah genap akar)", "Akar tepat di tengah", "Bisection lebih cepat"], jawab: 1, bahas: "Seperti DO sag pada [0,15] yang memuat dua akar." },
  { tipe: "esai", q: "Berapa iterasi bisection untuk interval [0,10] agar galat ≤ 1e−6?", jawab: "n ≥ log₂(10/1e−6) = log₂(1e7) = 23,25 → 24 iterasi." },
  { tipe: "esai", q: "Tulis fungsi cari_bracket(f, a, b, n).", jawab: "<pre>def cari_bracket(f, a, b, n):\n    x = np.linspace(a, b, n + 1)\n    fx = f(x)\n    return [(x[i], x[i+1]) for i in range(n) if fx[i] * fx[i+1] < 0]</pre>Lalu panggil bisection pada tiap sub-interval." }
],
m04: [
  { tipe: "pg", q: "Mana yang BUKAN fungsi eksplisit dalam y?", opsi: ["y = x² − 4", "y = 3/(x² + xy)", "y = √(1 − x²)", "y = eˣ"], jawab: 1, bahas: "y masih muncul di ruas kanan." },
  { tipe: "pg", q: "Skema FTCS stabil bila…", opsi: ["r ≤ 1", "r ≤ ½", "r ≥ ½", "selalu stabil"], jawab: 1, bahas: "r = αΔt/Δx² ≤ ½; r=0,6 meledak." },
  { tipe: "pg", q: "h dibagi 2, galat RK4 berkurang sekitar…", opsi: ["2×", "4×", "8×", "16×"], jawab: 3, bahas: "Orde 4: 2⁴ = 16." },
  { tipe: "pg", q: "Saat h beda tengah dibuat sangat kecil (1e−11), galat naik lagi karena…", opsi: ["galat pemotongan", "galat pembulatan floating point", "bug kode", "fungsi tidak kontinu"], jawab: 1, bahas: "Galat pembulatan ~eps/h dominan." },
  { tipe: "esai", q: "Tulis kecepatan_jatuh(t) tervektorisasi (g=9,81; m=68,1; c=12,5).", jawab: "<pre>def kecepatan_jatuh(t):\n    return 9.81*68.1/12.5 * (1 - np.exp(-12.5*t/68.1))\nprint(kecepatan_jatuh(np.array([0, 2, 10])))   # [0. 16.42 44.92]</pre>" },
  { tipe: "esai", q: "Hitung orde RK4 dari galat h=0,1 (6,990e−6) dan h=0,05 (4,421e−7).", jawab: "rasio = 6,990e−6/4,421e−7 = 15,8 → p = log₂(15,8) ≈ 3,98 ≈ 4." }
],
m07: [
  { tipe: "pg", q: "rank(A) = 1, rank([A|b]) = 2 untuk sistem 2 variabel. Jenis solusi…", opsi: ["tunggal", "tak hingga", "tidak ada", "dua solusi"], jawab: 2, bahas: "rank(A) < rank([A|b]) → tidak konsisten (garis sejajar)." },
  { tipe: "pg", q: "Metode paling efisien untuk sistem besar di antara berikut…", opsi: ["Cramer", "np.linalg.solve (LU berpivot)", "Invers manual", "Coba-coba"], jawab: 1, bahas: "Cramer paling boros (n+1 determinan)." },
  { tipe: "pg", q: "Tujuan pivoting parsial adalah…", opsi: ["Mempercepat substitusi", "Menghindari pembagian dengan pivot sangat kecil yang memperbesar galat pembulatan", "Mengurutkan solusi", "Menghitung determinan"], jawab: 1, bahas: "Contoh pivot 1e−17 tanpa pivot → x salah total." },
  { tipe: "esai", q: "30 kendaraan & 95 roda (motor 2 roda, mobil 4). Selesaikan & nilai kewajarannya.", jawab: "<pre>A = np.array([[1, 1], [2, 4]]); b = np.array([30, 95])\nprint(np.linalg.solve(A, b))   # [12.5 17.5]</pre>Tidak wajar secara fisik (kendaraan harus bilangan bulat) → cek data." },
  { tipe: "esai", q: "Susun A, b untuk campuran agregat 100 ton (halus 80%, 30%, 5%; target 32%; kasar = 1,5 × pasir).", jawab: "<pre>A = np.array([[1, 1, 1], [0.8, 0.3, 0.05], [-1.5, 0, 1]])\nb = np.array([100, 32, 0])\nprint(np.linalg.solve(A, b))   # [16. 60. 24.] ton</pre>" },
  { tipe: "esai", q: "Tulis jenis_solusi(A, b) memakai rank.", jawab: "<pre>def jenis_solusi(A, b):\n    rA = np.linalg.matrix_rank(A)\n    rAb = np.linalg.matrix_rank(np.column_stack((A, b)))\n    if rA < rAb: return \"tidak ada\"\n    return \"tunggal\" if rA == A.shape[1] else \"tak hingga\"</pre>" }
],
colab: [
  { tipe: "pg", q: "Urutan yang benar untuk menyimpan grafik ke file…", opsi: ["plt.show() lalu plt.savefig()", "plt.savefig() lalu plt.show()", "files.download() dulu", "Tidak perlu urutan"], jawab: 1, bahas: "show() menutup figure; simpan dulu." },
  { tipe: "pg", q: "File yang diunggah ke runtime Colab…", opsi: ["Permanen", "Sementara, hilang saat sesi berakhir", "Otomatis masuk Drive", "Tidak bisa dibaca pandas"], jawab: 1, bahas: "Gunakan Drive atau unduh hasil penting." }
]
};
