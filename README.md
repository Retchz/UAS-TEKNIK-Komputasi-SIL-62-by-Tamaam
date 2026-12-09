# Website UAS Teknik Komputasi — versi struktur GitHub Pages yang diperbaiki

## Struktur wajib

- `index.html` harus berada di root repository.
- `assets/` berisi CSS dan seluruh JavaScript yang dipanggil index.html.
- `data/` berisi dataset CSV dengan nama file yang dipakai di notebook.
- `notebooks/` berisi 11 notebook `.ipynb` yang bisa diunduh dari halaman kode UAS.

## Cara pasang ke GitHub

1. Ekstrak ZIP ini.
2. Buka repository GitHub yang dipakai untuk GitHub Pages.
3. Hapus/arsipkan file versi lama yang bernama `style(1).css`, `index(....).html`, atau file JS yang masih tercecer di root.
4. Upload **isi folder** ini, bukan folder pembungkusnya. Pastikan `index.html`, `assets`, `data`, dan `notebooks` terlihat langsung di root repository.
5. Buka Settings → Pages → Deploy from a branch → pilih `main` dan folder `/ (root)` → Save.
6. Tunggu deployment selesai, lalu buka URL GitHub Pages dan tekan `Ctrl + Shift + R` untuk hard refresh.

## Catatan

- Jalur pada `index.html` mengarah ke `assets/style.css` dan `assets/*.js`.
- Gambar output notebook (`img/*.png`) tidak ikut tersedia dalam file yang diunggah, sehingga referensi gambar yang hilang dihilangkan agar tidak muncul ikon gambar rusak. Kode plot tetap ada dan grafik akan dihasilkan ketika cell dijalankan di Google Colab.
- Dataset ditempatkan di `data/`. Untuk menjalankan notebook di Colab, unduh dataset yang diperlukan dari folder `data/` lalu unggah ke sesi Colab bersama notebook.
- Highlight.js dan Google Fonts dimuat dari CDN. Jika koneksi ke CDN gagal, konten utama tetap berjalan, hanya highlight kode/font khusus yang tidak tersedia.
