# Kalkulator HPP Cafe

Website sederhana untuk menghitung Harga Pokok Penjualan (HPP) menu cafe per porsi.

## Fitur

- Tambah dan hapus bahan
- Isi bahan dan bumbu otomatis mengikuti nama menu cafe yang diketik, termasuk menu gabungan seperti Ayam Bakar Madu atau Nasi Udang Saus Padang; harga kemasan tetap diisi manual sesuai harga pasar
- Hitung biaya bahan dari isi dan harga kemasan
- Mode Budomari atau Non-budomari per bahan; Non-budomari adalah default untuk bahan yang seluruhnya terpakai
- Cadangan waste dan biaya lain per porsi
- Margin rupiah dan persen
- Rekomendasi harga jual berdasarkan target margin
- Simulasi laba harian dan titik impas
- Data tersimpan otomatis di browser
- Multi-menu: simpan, duplikat, dan pindah antar-menu cafe
- Master bahan: harga pasar dipakai bersama dan perubahan harga memperbarui semua menu terkait
- Export/import backup JSON untuk pindah device

## Cara menjalankan

Buka `index.html` di browser, atau jalankan server lokal:

```powershell
py -m http.server 8000
```

Lalu buka http://localhost:8000

## Contoh awal

Contoh Kopi Susu memakai harga jual Rp18.000 dan menghasilkan HPP Rp7.720 sebelum waste dan biaya lain. Angka bahan hanya contoh dan harus diganti dengan resep serta harga beli cafe yang sebenarnya.

> Status: Starter HTML sudah terhubung dan berhasil diedit Muse langsung dari web GitHub.

## Budomari

Budomari adalah persentase bahan yang benar-benar terpakai setelah dibersihkan, dipotong, atau dimasak. Contohnya, ayam 1 kg yang setelah dibersihkan tersisa 800 gram memiliki budomari 80%. Kalkulator membagi isi kemasan dengan budomari tersebut agar biaya bahan bersih per porsi lebih akurat. Pilih Non-budomari untuk bahan yang seluruhnya terpakai; kolom persentase budomari akan nonaktif dan biaya dihitung normal.
