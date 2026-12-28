# Asisten penjualan HQD Indonesia

[Aktifkan Dot dengan satu klik](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#dot/start) · [Lisensi MITNC-1.0](LICENSE)

Untuk Dot, buka tautan di browser bawaan ChatGPT desktop, masuk dengan akun yang diundang dan aktifkan akses baca permanen tanpa persetujuan tambahan. Izin sementara dapat ditingkatkan dengan satu klik. Biarkan halaman terbuka saat memakai alat situs. Langkah berikut khusus untuk plugin Codex.

Buka [akses asisten pribadi](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#manage/connectors), lalu pilih “Asisten pribadi lain”. Gunakan pengelola kredensial yang aman untuk menyediakan variabel lingkungan `HQD_ASSISTANT_KEY` kepada proses Codex. Mulai sesi baru. Plugin hanya dapat membaca data sesuai izin akun Anda. Jangan kirim kunci melalui percakapan atau menuliskannya dalam berkas konfigurasi.

## Contoh pertanyaan

| Kebutuhan | Pertanyaan untuk Codex |
|---|---|
| Cakupan data | Gunakan `hqd_status` untuk memeriksa cakupan izin dan tanggal terakhir data. |
| Perkembangan penjualan | Gunakan `get_indonesia_sales_brief` untuk merangkum rencana, kunjungan aktual, dan jumlah kerja sama secara terpisah untuk semua periode. |
| Bukti harga | Dengan `hqd_price_coverage`, periksa bukti harga pasokan aktual dan penjualan ke konsumen bulan ini. Pertahankan mata uang dan satuan yang tercatat. |

Tanggal mengikuti hari kerja di Jakarta. Untuk periode khusus, sebutkan tanggal awal dan akhir. Jumlah, harga, atau satuan yang belum diketahui tetap ditandai sebagai data yang belum tersedia. Akses ini hanya untuk membaca ringkasan dan tidak dapat mengubah catatan.

## Jika koneksi gagal

- Jika alat tidak muncul, periksa apakah plugin aktif. Mulai ulang Codex dengan kredensial yang tersedia. Jangan menampilkan isi variabel lingkungan.
- Jika akses ditolak, periksa apakah kredensial sudah diambil, kedaluwarsa, atau dicabut. Jika sudah tidak berlaku, ajukan izin baru dan perbarui kredensial melalui pengelola yang aman.
- Plugin ini terpisah dari plugin situs ChatGPT Dot. Jika koneksi belum tersedia, buka [ringkasan bisnis](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#board).
