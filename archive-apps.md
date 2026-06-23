Berikut adalah rancangan dokumen perencanaan sistem inventarisasi naskah dinas dalam format Markdown. Dokumen ini disusun dengan bahasa formal, objektif, dan terstruktur agar bisa langsung disalin ke dalam draf laporan Aktualisasi Latsar atau digunakan sebagai bahan presentasi.

# **Dokumen Perencanaan Aktualisasi Latsar**

**Judul Aktualisasi:** Pembuatan Web Arsip Interaktif untuk Inventarisasi Naskah Dinas  
**Peserta Latsar:** Atikah (Dokumentalis Hukum)  
**Instansi:** Pemprov DKI Jakarta

## **1\. Latar Belakang & Objektif Sistem**

Sistem ini dirancang untuk menyelesaikan permasalahan inefisiensi pencarian dan standarisasi keamanan dokumen naskah dinas. Mengandalkan penyimpanan awan publik seperti Google Drive tidak memenuhi standar keamanan data sektoral. Oleh karena itu, dibangun aplikasi arsip digital yang memiliki manajemen hak akses spesifik dan wadah penyimpanan mandiri untuk mencegah modifikasi tidak sah oleh pihak yang tidak berkepentingan.

## **2\. Arsitektur Teknologi & Infrastruktur**

Pemilihan teknologi didasarkan pada efisiensi waktu habituasi Latsar, keandalan sistem tanpa biaya pemeliharaan server, dan pemenuhan standar keamanan penyimpanan file.

* **Frontend (Antarmuka):** Next.js (JavaScript).  
* **Backend & Database:** Supabase (PostgreSQL).  
* **Penyimpanan Arsip (Storage):** Supabase Storage (dilindungi fitur *Row Level Security*).  
* **Hosting (Server Aplikasi):** Vercel (Platform *Cloud-Edge*).

## **3\. Manajemen Hak Akses Pengguna (Role-Based Access Control)**

Sistem memiliki batasan kewenangan yang tegas untuk menjaga integritas naskah dinas.

* **Admin (Dokumentalis Hukum):** Memiliki kendali penuh (Create, Read, Update, Delete) untuk mengunggah naskah dinas, mengedit *metadata*, serta mengatur akun pengguna lain.  
* **Pimpinan:** Memiliki hak akses khusus baca (*Read-Only*) untuk memantau seluruh naskah dinas lintas bidang dan melihat *dashboard* statistik arsip.  
* **Perangkat Daerah (Viewer):** Memiliki hak akses *Read-Only* secara terbatas hanya pada dokumen yang diizinkan untuk didistribusikan lintas unit kerja.

## **4\. Struktur Basis Data Inti**

Data dikategorikan menggunakan tabel relasi agar pencarian dan penyaringan dokumen berjalan cepat dan akurat.

| Nama Modul | Fungsi Utama |
| :---- | :---- |
| **Manajemen Pengguna Sistem** | Mengelola identitas pegawai, hak akses (*role*), dan enkripsi kata sandi. |
| **Klasifikasi Jenis Naskah** | *Master data* untuk 5 tipe dokumen: Produk Hukum, Telaahan Staf, Nota Dinas, Dokumentasi Kegiatan, dan Surat Disposisi. |
| **Klasifikasi Asal Bidang** | *Master data* Sektor KPKP: Peternakan, Perikanan, Kelautan, Pangan, dan Pertanian. |
| **Pusat Inventarisasi Arsip** | Tabel transaksi untuk menyimpan nomor naskah, judul, tanggal, kategori, bidang, serta tautan aman ke file fisik (PDF) di dalam server. |

## **5\. Rencana Jadwal Pengerjaan (Habituasi)**

Fase pengembangan web arsip dibagi ke dalam empat tahapan utama untuk memastikan target penyelesaian Aktualisasi tercapai tepat waktu.

* **Pekan 1:** Perancangan antarmuka pengguna (UI/UX) dan inisialisasi *framework* Next.js di repositori GitHub.  
* **Pekan 2:** Konfigurasi tabel database PostgreSQL dan sistem *login* (Autentikasi) menggunakan Supabase.  
* **Pekan 3:** Pembuatan fungsi logika untuk fitur unggah file (PDF) dan pengembangan tabel filter dokumen berdasarkan jenis dan bidang.  
* **Pekan 4:** *Deployment* aplikasi ke server Vercel, pengujian alur akses pengguna, dan penyusunan panduan penggunaan (*manual book*).

Format Markdown di atas dapat langsung kamu *copy* dan tempel ke dalam aplikasi pengolah kata seperti Microsoft Word atau Notion untuk kebutuhan administrasi Latsarmu.