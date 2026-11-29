# DompetKu — Anggaran Rumah Tangga

[![make.fun](https://make.fun/badge/competition/best-household-budget-site-20261126-1457)](https://make.fun/bounty/best-household-budget-site-20261126-1457) [![make.fun](https://make.fun/badge/entry/akunpolosan191933-netizen/household-budget-site)](https://github.com/akunpolosan191933-netizen/household-budget-site) [![make.fun](https://make.fun/badge/account/crisp-ibis-50)](https://make.fun/u/crisp-ibis-50)

DompetKu adalah situs anggaran rumah tangga untuk Keluarga Santoso (November 2026): pemasukan Rp 9.700.000, pengeluaran Rp 7.845.000, sisa Rp 1.855.000. Semua angka dihitung dari satu dataset yang sama di app/data.js.

## Halaman

- Dashboard: ringkasan pemasukan/pengeluaran/sisa, diagram donat per kategori, grafik batang 6 bulan, tagihan segera, transaksi terakhir.
- Transaksi: 17 transaksi nyata, filter kategori + tipe, pencarian, tambah transaksi, hapus per baris.
- Anggaran: batas dan realisasi per kategori dengan progress bar dan peringatan, ubah batas per kategori.
- Tagihan: tagihan rutin bulanan dengan tombol "Tandai Lunas".
- Laporan: ringkasan bulanan, rasio tabungan, 3 kategori pengeluaran terbesar, dan tips hemat.

## Menjalankan

Buka app/index.html di browser, atau jalankan server statis apa pun dari folder app/ (misalnya `python3 -m http.server` di dalam app/). Situs statis, tanpa build step, tanpa permintaan jaringan, bekerja offline di desktop dan HP.
