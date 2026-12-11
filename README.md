# Kalkulator HPP Cafe

Website sederhana untuk menghitung Harga Pokok Penjualan (HPP) menu cafe per porsi.

## Fitur

- Kolom **Dipakai** menerima angka, desimal koma/titik, pecahan seperti `1/2`, `1/4`, `1/3`, campuran `1 1/2`, dan kata `setengah`, `seperempat`, `sepertiga`, `seperdelapan`, `tiga perempat`, atau `dua pertiga`; nilai desimalnya dipakai untuk HPP dan sinkronisasi spreadsheet
- Tambah dan hapus bahan per menu lewat tombol **Hapus** di kanan tiap baris Bahan per porsi (menghapus dari menu aktif saja, Master bahan tetap aman)
- Isi bahan dan bumbu otomatis mengikuti nama menu cafe yang diketik, termasuk menu gabungan seperti Ayam Bakar Madu atau Nasi Udang Saus Padang; harga kemasan tetap diisi manual sesuai harga pasar
- Hitung biaya bahan dari isi dan harga kemasan
- Satuan dipakai disederhanakan menjadi **gr** (padat), **ml** (cairan), dan **pcs** (barang hitungan); data lama `gram` otomatis menjadi `gr`
- Isi kemasan bisa dipilih **gr, kg, ml, liter, pcs, botol, pack, sachet,** atau **kaleng**. Konversi kg→gr dan liter→ml otomatis. Untuk botol/pack/sachet/kaleng, isi jumlah kemasan dan isi bersih per kemasan, misalnya `1 botol`, isi bersih `600 ml`; harga kemasan adalah harga untuk jumlah kemasan tersebut
- Jika satuan dipakai dan isi kemasan tidak sejenis, biaya/porsi menampilkan **Cek satuan** dan tidak ikut dihitung sampai satuannya dibetulkan
- Kolom **Harga kemasan** di Bahan per porsi dan Master bahan dibuat lebar tanpa spinner panah atas/bawah. Input harga (termasuk Biaya tetap dan harga kompetitor) memakai format rupiah Indonesia dengan titik pemisah ribuan dan koma desimal, misalnya `180.000` dan `12.500,50`; kursor tidak lompat saat mengetik karena baris yang sedang diedit tidak dirender ulang
- Mode Budomari atau Non-budomari per bahan; Non-budomari adalah default untuk bahan yang seluruhnya terpakai
- Preset budomari otomatis saat bahan baru/auto-fill/nama bahan berubah: bawang merah/putih 85%, cabai rawit 92%, sereh 45%, telur ditimbang 92% (telur pcs tetap Non-budomari), ayam paha utuh 70%, kentang 80%, wortel 85%, jahe/kunyit 85%, jeruk nipis 45%; bahan kering/saus 100% Non-budomari. Kalau mode/persen diubah manual, preset tidak menimpanya lagi
- HPP per porsi dihitung dari bahan saja (tanpa biaya lain per porsi dan tanpa cadangan waste)
- Kolom **Harga jual per porsi** per menu dengan format rupiah titik ribuan; panel hasil menampilkan margin rupiah dan persen bila harga jual diisi
- Patokan harga worth it: pilihan Hemat, Ideal, dan Premium dari HPP dan target margin, lengkap dengan margin, estimasi laba bersih harian, titik impas, dan posisi terhadap rentang harga kompetitor (opsional, disimpan per menu)
- Simulasi laba harian dan titik impas
- Data tersimpan otomatis di browser
- Multi-menu: simpan, duplikat, dan pindah antar-menu cafe
- Master bahan: harga pasar dipakai bersama dan perubahan harga memperbarui semua menu terkait
- Export/import backup JSON untuk pindah device
- Tombol **Kosongkan semua** untuk menghapus semua menu, bahan, master bahan, harga kompetitor, dan data simulasi dari browser setelah konfirmasi; pengaturan sync Google Sheets tetap tersimpan dan spreadsheet tidak ikut dikosongkan atau dikirimi data kosong secara otomatis
- Master bahan (daftar harga) dan Stock Opname (stok di toko) terpisah, masing-masing dengan tombol input sendiri ke spreadsheet, termasuk tombol **Input Master Bahan ke Spreadsheet** di bagian Master bahan dan tombol **Input Bahan per Porsi ke Spreadsheet** di bagian Bahan per porsi untuk resep menu aktif saja
- Sinkron ke Google Sheets Template Closing Cafe Harian lewat Apps Script (`google-apps-script.gs`), murni manual: data hanya masuk setelah klik tombol Input Bahan per Porsi, Input Master Bahan, Input Menu, atau Input Stock Opname, tidak ada sinkron otomatis saat mengetik

## Cara menjalankan

Buka `index.html` di browser, atau jalankan server lokal:

```powershell
py -m http.server 8000
```

Lalu buka http://localhost:8000

## Contoh awal

Contoh Kopi Susu menghasilkan HPP bahan Rp7.720. Angka bahan hanya contoh dan harus diganti dengan resep serta harga beli cafe yang sebenarnya.

> Status: Starter HTML sudah terhubung dan berhasil diedit Muse langsung dari web GitHub.

## Rekomendasi harga worth it

Setelah harga kemasan bahan diisi sampai HPP tidak lagi Rp0, bagian **Rekomendasi harga worth it** menampilkan tiga pilihan harga untuk menu aktif, dibulatkan ke atas ke kelipatan Rp500:

- **Hemat**: target margin 10 poin di bawah targetmu, minimal 40% selama target di atas 40%. Harganya lebih ramah buat pembeli, marginnya masih sehat.
- **Ideal**: mengikuti target margin yang kamu atur. Contohnya HPP Rp8.000 dengan target margin 60% menghasilkan harga Ideal Rp20.000.
- **Premium**: target margin 10 poin di atas targetmu, untuk porsi atau kualitas di atas rata-rata.

Tiap pilihan menampilkan margin rupiah dan persen, estimasi laba bersih harian, dan titik impas berdasarkan Simulasi harian (dengan asumsi jumlah terjual tidak berubah). Pilihan ini hanya patokan harga. Harga jual yang benar-benar dipakai diisi sendiri di kolom **Harga jual per porsi** pada bagian Menu.

Kamu juga bisa mengisi harga kompetitor terendah, rata-rata, dan tertinggi untuk menu serupa; data ini disimpan per menu dan ikut export/import backup. Tiap pilihan Hemat/Ideal/Premium lalu ditandai posisinya terhadap rentang kompetitor (di bawah, di dalam, atau di atas rentang). Kalau HPP masih Rp0 karena harga bahan belum diisi, rekomendasi tidak ditampilkan dan kalkulator meminta harga kemasan bahan diisi dulu.

## Budomari

Budomari adalah persentase bahan yang benar-benar terpakai setelah dibersihkan, dipotong, atau dimasak. Contohnya, ayam 1 kg yang setelah dibersihkan tersisa 800 gram memiliki budomari 80%. Kalkulator membagi isi kemasan dengan budomari tersebut agar biaya bahan bersih per porsi lebih akurat. Pilih Non-budomari untuk bahan yang seluruhnya terpakai; kolom persentase budomari akan nonaktif dan biaya dihitung normal.

Preset patokan terisi otomatis untuk bahan umum (bawang merah/putih 85%, cabai rawit 92%, sereh/serai 45%, telur ditimbang gram 92%, ayam paha utuh 70%, kentang 80%, wortel 85%, jahe/kunyit 85%, jeruk nipis 45%, lengkuas 80%, tomat 90%, daun bawang 75%, seledri 70%). Bahan kering dan saus seperti garam, gula, tepung, beras, minyak, kecap, dan saus otomatis Non-budomari 100%. Angka ini patokan aman, bukan hasil timbang dapur sendiri. Sekali mode atau persen diubah manual, perubahan itu dipertahankan dan preset tidak menimpanya saat nama bahan diganti. Nilai master bahan yang sudah ada juga tetap menang saat resep terisi otomatis.


## Sinkron ke Google Sheets

1. Buka spreadsheet **Template Closing Cafe Harian**.
2. Pilih **Extensions > Apps Script**.
3. Paste isi `google-apps-script.gs`, lalu ganti `SYNC_TOKEN` dengan token rahasia.
4. Deploy sebagai **Web app**, Execute as **Me**, Who has access **Anyone**.
5. Copy URL `/exec` dan token yang sama ke bagian Google Sheets di kalkulator.
6. Klik **Input Bahan per Porsi ke Spreadsheet** untuk resep menu aktif saja, **Input Master Bahan ke Spreadsheet** untuk daftar harga bahan saja, **Input Menu ke Spreadsheet** untuk semua menu/HPP, atau **Input Stock Opname ke Spreadsheet** untuk stok.

Sinkronisasi mengisi `Master_Bahan` dan tab gabungan `HPP` dengan cara upsert. Tab `HPP` berisi satu tabel Modal Bahan Baku per menu (bahan, quantity, unit, harga kemasan, budomari, harga aktual kemasan, isi kemasan, biaya dengan/tanpa budomari, total, recipe portion yield, portion cost, theoretical food cost %, theoretical selling price, dan current selling price), plus ringkasan menu untuk lookup Penjualan. Bila Harga jual per porsi di kalkulator diisi lebih dari 0, nilai itu dikirim sebagai `sellingPrice` dan menjadi Current Selling Price di tab `HPP`. Bila kolomnya kosong/0, kalkulator mengirim `sellingPrice: null` dan Apps Script mempertahankan Current Selling Price yang sudah ada di tab `HPP` (menu baru mulai dari 0), jadi harga lama tidak tertimpa 0. Menu nama sama diperbarui, menu baru ditambahkan di bawah, menu lama yang tidak dikirim tetap dipertahankan. Stok minimum, supplier, dan catatan master bahan dipertahankan berdasarkan nama bahan.


## Satuan dan isi kemasan

Satuan bahan per porsi hanya **gr**, **ml**, atau **pcs**. Contoh isi kemasan:

- Dipakai `100 gr`, kemasan `1 kg`, harga Rp50.000 → biaya Rp5.000/porsi.
- Dipakai `20 ml`, kemasan `1 liter`, harga Rp20.000 → biaya Rp400/porsi.
- Dipakai `1 pcs`, kemasan `30 pcs`, harga Rp60.000 → biaya Rp2.000/porsi.
- Dipakai `30 ml`, kemasan `1 botol` dengan isi bersih `600 ml`, harga Rp12.000 → biaya Rp600/porsi.

Saat sinkron ke Google Sheets, satuan yang dikirim selalu satuan dasar **gr/ml/pcs** dan harga per satuan dasar sudah termasuk konversi kemasan serta budomari.


## Stock Opname

Bagian **Stock Opname** mencatat stok bahan di toko pada tanggal tertentu: stok awal, barang masuk, terpakai, waste/rusak, dan stok fisik. Stok seharusnya dan selisih dihitung di kalkulator. Klik **Input Stock Opname ke Spreadsheet** untuk mengirimnya ke tab `Stok_Harian` dengan upsert per tanggal+bahan; tanggal lain tidak dihapus. Semua sinkron murni manual, tidak ada sinkron otomatis.
