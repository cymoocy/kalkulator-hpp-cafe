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
- Sinkron ke Google Sheets Template Closing Cafe Harian lewat Apps Script (`google-apps-script.gs`)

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


## Sinkron ke Google Sheets

1. Buka spreadsheet **Template Closing Cafe Harian**.
2. Pilih **Extensions > Apps Script**.
3. Paste isi `google-apps-script.gs`, lalu ganti `SYNC_TOKEN` dengan token rahasia.
4. Deploy sebagai **Web app**, Execute as **Me**, Who has access **Anyone**.
5. Copy URL `/exec` dan token yang sama ke bagian Google Sheets di kalkulator.
6. Klik **Sinkron ke Google Sheets**.

Sinkronisasi mengisi `Master_Bahan`, `Resep_Detail`, dan `Menu_HPP` dengan cara upsert: menu dengan nama sama diperbarui, menu baru ditambahkan, dan menu lama yang tidak dikirim dari kalkulator tetap dipertahankan. Stok minimum, supplier, dan catatan master bahan yang sudah ada dipertahankan berdasarkan nama bahan. Baris contoh `CONTOH - ...` diganti data kalkulator.
