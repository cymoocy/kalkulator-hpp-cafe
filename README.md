# Kalkulator HPP Cafe

Website sederhana untuk menghitung Harga Pokok Penjualan (HPP) menu cafe per porsi.

## Fitur

- Tambah dan hapus bahan
- Hitung biaya bahan dari isi dan harga kemasan
- Budomari (yield) opsional per bahan; default 100% bila seluruh bahan terpakai
- Cadangan waste dan biaya lain per porsi
- Margin rupiah dan persen
- Rekomendasi harga jual berdasarkan target margin
- Simulasi laba harian dan titik impas
- Data tersimpan otomatis di browser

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

Budomari adalah persentase bahan yang benar-benar terpakai setelah dibersihkan, dipotong, atau dimasak. Contohnya, ayam 1 kg yang setelah dibersihkan tersisa 800 gram memiliki budomari 80%. Kalkulator membagi isi kemasan dengan budomari tersebut agar biaya bahan bersih per porsi lebih akurat. Kosongkan risikonya dengan tetap memakai 100% untuk bahan yang seluruhnya terpakai.
