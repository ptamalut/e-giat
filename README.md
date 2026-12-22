# LAKSANA — Pelaksanaan Kegiatan PTA Malut

LAKSANA adalah aplikasi absensi, kuis, laporan, dan sertifikat untuk pelaksanaan kegiatan PTA Malut.

Aplikasi web (React + Vite + TypeScript) dengan database **Supabase** untuk mengelola kegiatan: data pegawai per satuan kerja,
peserta, absensi lewat link/QR pribadi, notula, kuis pre test / post test berwaktu, sertifikat, dokumentasi, dan laporan lengkap.

## Alur aplikasi

| # | Langkah | Di mana |
|---|---------|---------|
| 0 | Isi **data pegawai** per satuan kerja (satu per satu atau tempel dari Excel) | Data pegawai |
| 1 | Tambah **kegiatan** lalu **aktifkan menu** yang dipakai (absensi, notula, kuis, sertifikat, dokumentasi) | Dashboard → Kegiatan → Ringkasan |
| 2 | Pilih **peserta dari data pegawai**; tentukan jenis (peserta/narasumber/moderator/panitia, boleh **merangkap**) dan hak akses menu tiap orang | Kegiatan → Peserta |
| 3 | Buat **sesi absensi** (jam buka/tutup; jenis Kegiatan otomatis) → tiap orang otomatis punya **link & QR pribadi** | Kegiatan → Absensi / Peserta |
| 4 | Buat **kuis** pre test / post test lengkap dengan durasi, jadwal buka-tutup, dan aturan lain | Kegiatan → Kuis |
| 5 | Catat **notula**, unggah **sertifikat** dan **dokumentasi** | Kegiatan → Notula / Sertifikat / Dokumentasi |
| 6 | Lihat **laporan**: kehadiran, hasil kuis, peringkat, pre vs post, analisis soal | Kegiatan → Laporan |

Peserta **tidak perlu login**: cukup membuka link pribadi `https://domain-anda/p/<token>` (atau scan QR) di HP, atau memasukkan **NIP**
di halaman depan (lihat di bawah).

## Fitur

**Halaman depan (landing) dan masuk dengan NIP**
- Alamat utama aplikasi (`/`) adalah halaman depan publik: profil LAKSANA, daftar **kegiatan berjalan**, cara masuk, dan ringkasan fitur.
  Kegiatan berstatus *Berjalan* tampil sebagai kartu; mengkliknya membuka `/k/<id kegiatan>` (alamat ini juga bisa dibagikan langsung).
- Peserta memasukkan **NIP**; bila cocok dengan data peserta/narasumber/panitia kegiatan itu, mereka langsung dibuka ke halaman pribadinya
  (`/p/<token>`). Panitia masuk lewat tombol *Masuk panitia*.
- Di *Ringkasan → Pengaturan kegiatan* ada opsi **Tampilkan di halaman depan (masuk dengan NIP)** per kegiatan (bawaan aktif). Matikan bila peserta
  hanya boleh masuk lewat link/QR.
- **Link ke halaman publik dari panel admin**: sidebar punya *Halaman depan* dan, saat kegiatan dibuka, *Halaman publik kegiatan* (`/k/<id>`, hanya bila
  opsi di atas aktif). Header kegiatan punya tombol **Halaman publik** dan **Salin link**; di layar kecil semuanya ada di menu ⋯ pada bilah atas.
- **Tombol kembali**: halaman pribadi peserta punya tautan *Beranda*, halaman 404 dan link rusak punya *Kembali* / *Ke beranda*.
- **Perhatikan:** NIP bukan rahasia seperti token. Siapa pun yang mengetahui NIP seseorang dapat membuka halamannya (termasuk mengerjakan kuis
  atas namanya). Untuk membatasi penebakan, server menolak pencarian setelah **5 kegagalan** untuk NIP yang sama atau **40 kegagalan** pada satu kegiatan
  dalam 10 menit, dan hanya kegiatan berjalan yang dibuka untuk umum. Untuk kegiatan yang menuntut keamanan lebih tinggi (mis. kuis yang menentukan nilai),
  matikan opsi ini dan bagikan link/QR pribadi saja.

**Absensi otomatis untuk jenis Kegiatan**: kegiatan berjenis *Kegiatan* tidak memakai penambahan sesi. Database otomatis membuat **satu sesi "Absensi"** yang berlaku untuk semua orang di kegiatan itu,
jadi peserta dan petugas yang ditambahkan langsung muncul di tab Absensi. Waktunya mengikuti tanggal kegiatan (zona Asia/Jayapura; berubah bila tanggal kegiatan diubah; tanpa tanggal berlaku setahun) dan tidak ada status
"terlambat". Jam, selfie, dan lokasi bisa diatur lewat **Ubah** di tab Absensi; tombol tambah/duplikat/hapus sesi tidak tersedia. Jenis *Diklat* tetap memakai sesi manual (migrasi 021).

**Tahap kegiatan menurut tanggal**: kegiatan berstatus *Aktif* tampil **Mendatang** sebelum tanggal mulai dan otomatis **Berjalan** sejak hari H (tanpa tanggal mulai = Berjalan); *Draft* dan *Selesai* mengikuti status.
Setelah tanggal selesai, kegiatan tetap Berjalan sampai ditandai Selesai (peserta masih bisa membuka halaman pribadi, mis. mengunduh sertifikat). Berlaku di dasbor (filter dan hitungan), header kegiatan, dan halaman depan
(bagian *Kegiatan berjalan* dan *Kegiatan mendatang*, serta label di riwayat).

**Siapa yang ikut tiap sesi absensi**
- Tiap sesi absensi punya pilihan **Siapa yang ikut sesi ini**: *Semua orang di kegiatan* (bawaan; masing-masing dengan jenis utamanya di kegiatan) atau
  *Atur per sesi*. Pada "Atur per sesi" panitia menentukan untuk tiap orang apakah ia **peserta, narasumber, moderator, panitia**, atau **tidak ikut**
  pada sesi itu (jenis per sesi boleh berbeda dari jenis di kegiatan, mis. seorang peserta menjadi narasumber di sesi Hari 2). Ada pengaturan massal
  per satuan kerja, "Samakan dengan jenis di kegiatan", dan "Kosongkan semua"; duplikat sesi ikut menyalin anggotanya.
- Daftar absensi sesi hanya memuat anggota sesi dengan jenisnya di sesi itu (filter, hitungan, dan CSV mengikutinya). Di halaman pribadi hanya sesi yang
  diikuti yang tampil (dengan lencana jenisnya), dan server menolak absen pada sesi yang tidak diikuti. Persentase kehadiran (laporan dan peringkat)
  dihitung terhadap sesi yang diikuti saja; laporan menandai sesi yang tidak diikuti dengan "×".

**Menu per kegiatan, data pegawai, dan hak akses**
- **Menu kegiatan**: di *Ringkasan → Menu kegiatan* panitia mengaktifkan/menonaktifkan *Absensi, Notula, Kuis, Sertifikat,
- **Materi** (menu kegiatan baru): panitia mengunggah **materi dari pemateri** di menu *Materi* — banyak berkas sekaligus lewat seret-dan-lepas (PDF, Word, PowerPoint, Excel, ZIP, gambar, MP4, MP3; maksimal 50 MB per berkas; judul terisi otomatis dari nama berkas)
  atau **tautan** (Google Drive, YouTube, dll.), dengan pemateri (saran dari narasumber kegiatan), deskripsi, dan status **terbit/draf**. Daftar bisa dicari dan difilter; berkas bisa diganti, diubah, atau dihapus.
  Peserta melihat bagian **Materi** di halaman pribadinya (hanya yang terbit, hanya bila menu aktif dan orang itu punya hak akses *Materi*, yang bawaannya aktif untuk semua jenis) dan mengunduhnya dengan nama berkas asli.
  Berkas disimpan di bucket `materi` dengan nama acak; alamatnya hanya diberikan oleh server kepada yang berhak (migrasi 024).
  **Petugas/panitia** (hak akses *Materi* aktif) juga bisa **menambah materi lewat link pribadinya**, seperti notula dan dokumentasi: unggah berkas (banyak sekaligus) atau tambah tautan; materi buatannya bisa
  diubah atau dihapus, dan yang berstatus Draf hanya terlihat oleh pembuatnya dan admin. Materi buatan admin tidak bisa diubah petugas; di daftar admin materi petugas diberi penanda *Dari petugas*.
  Berkas diunggah ke tempat yang dicadangkan server (sekali pakai, 30 menit) dan baru tercatat bila sah (migrasi 026). Berkas materi yang dihapus petugas tidak ikut terhapus dari Storage (petugas tidak punya izin hapus berkas); admin bisa membersihkannya.
- **Halaman Absensi dan Kuis dirapikan**: kartu sesi tunggal (pilih sesi, ringkasan pengaturan sebagai penanda, menu *Lainnya*), ringkasan kehadiran satu baris, toolbar tabel dengan menu *Tindakan* dan *Ekspor*;
  kartu kuis dengan penanda ringkas dan menu aksi, serta pengaturan kuis dengan bilah simpan yang menempel di bawah.
- **Antarmuka admin yang dirapikan**: *Kegiatan baru* berupa **4 langkah** (Informasi dengan kartu Diklat/Kegiatan, Dasar surat opsional, Menu dengan kartu bersakelar, lalu **Peserta**: setelah menu dipilih, kegiatan dibuat dan langsung muncul jendela pemilihan peserta dari data pegawai); *Tambah dari data pegawai* berupa **2 langkah**
  (pilih pegawai dengan penghitung terpilih dan "Pilih semua hasil", lalu jenis dan hak akses menu sebagai chip); *Atur jenis & hak akses* massal memakai pilihan Tidak diubah/Aktif/Nonaktif per menu; *Ringkasan* memakai
  kartu menu bersakelar dan pengaturan yang dikelompokkan (Informasi, Nilai dan peringkat, Akses publik) dengan zona hapus terpisah; toolbar tab Peserta dirangkum menjadi menu *Urutan* dan *Ekspor & cetak*.
  Semua jendela dialog kini punya kepala dan kaki tetap dengan isi yang bisa digulir.
  Dokumentasi* untuk tiap kegiatan (bawaan: semua aktif). Menu nonaktif hilang dari panitia dan peserta, dan ditolak di server;
  datanya tetap tersimpan. *Peserta*, *Laporan*, dan *Data pegawai* selalu ada.
- **Data pegawai** (menu di sidebar): induk data orang milik akun panitia, dikelompokkan per **satuan kerja** (penulisan yang
  berbeda huruf besar/kecil atau spasi otomatis digabung), dengan impor dari berkas dan "Ubah nama" satker.
  **Impor berkas Excel (.xlsx)** atau CSV: sistem membaca berkas langsung di browser lalu mengisi nama, NIP, pangkat/golongan, jabatan,
  satuan kerja, dan WhatsApp yang tersedia; kolom yang tidak ada dikosongkan dan bisa diperiksa dulu di pratinjau. Dua bentuk dikenali:
  (1) tabel dengan baris judul kolom, dan (2) *rekap pegawai* yang satu pegawainya memakai beberapa baris (kolom "Identitas" berisi nama lalu NIP,
  kolom "Jabatan" berisi jabatan lalu golongan; NIP bertitik otomatis dirapikan, "Pembina Utama, (IV/e)" menjadi "Pembina Utama (IV/e)").
  Satuan kerja diambil dari judul berkas ("… Pada <satuan kerja>") atau dari isian "satuan kerja bawaan" di pratinjau; boleh dikosongkan. NIP unik per akun.
  Pegawai yang **sudah ada dilewati**: NIP yang sama, atau nama yang sama bila salah satunya belum punya NIP (dicek ulang ke database tepat sebelum
  menyimpan). **Atur urutan** (seperti di halaman peserta): urutan satuan kerja dan urutan pegawai di dalamnya diseret/ditekan panah, tersimpan per akun,
  dan dipakai di daftar, CSV, serta pemilih pegawai saat menambah peserta kegiatan; satker/pegawai baru menyusul di akhir.
  Mengubah data pegawai ikut memperbarui salinannya di semua kegiatan yang memakainya.
- **Peserta kegiatan dipilih dari data pegawai** (per satker, bisa pilih satu kelompok sekaligus). Tiap orang diberi **jenis**
  (peserta / narasumber / panitia) dan **hak akses menu** yang bisa diubah per orang atau massal. Daftar hak akses selalu sama
  dengan menu yang aktif pada kegiatan (mis. 5 menu aktif = 5 pilihan; menu nonaktif tidak tampil).
  Isian awal: peserta = absensi, kuis, sertifikat; narasumber = absensi, sertifikat; panitia = semua kecuali kuis. Menu yang boleh
  dipakai seseorang = menu aktif di kegiatan **dan** hak akses orang itu, ditegakkan di server (RPC portal). Peserta yang berhak
  melihat **notula Final** dan **dokumentasi** di halaman pribadinya.
- **Notula sesuai format resmi**: editor mengikuti format notula (kop surat, judul *NOTULA*, lalu **Dasar, Hari, Tanggal, Pukul, Tempat, Acara, Pimpinan, Notulis, Peserta**, **Jalannya Kegiatan**, tabel **Rencana Tindak Lanjut / Penanggung Jawab**, dan **tanda tangan**
  Notulis serta *Mengetahui* pimpinan lengkap dengan NIP). **Isi notula berupa satu kolom narasi** (satu baris = satu paragraf, `**teks**` = tebal) tanpa pemisahan bagian; bila perlu rincian, tinggal **menambah butir-butir** (judul tebal + isi, anak butir a/b/c, urut naik/turun,
  atau **tempel daftar**: `1.` = butir, `a.` = anak butir). **Hasil rekam suara langsung masuk ke narasi** (paragraf baru), dan saran keputusan/tindak lanjut masuk ke butir dan tabel tindak lanjut, tanpa memilih kolom tujuan. Tabel **Rencana Tindak Lanjut** (kolom *Tenggat* ikut tampil bila diisi) bersifat opsional.
  Hari dan tanggal diisi otomatis dari waktu pelaksanaan; *Pukul* tampil `10.00 WIT s.d. selesai` (atau jam selesai yang diisi). **Unduh Word (.docx) dan PDF (A4, huruf Times)** dengan susunan yang sama di admin maupun halaman pribadi petugas/panitia; peserta juga bisa mengunduh notula Final.
  Notula lama yang berbagian (A, B, C …) tetap tampil seperti semula di dokumen, dan saat dibuka di editor diratakan menjadi satu narasi (judul bagian menjadi baris tebal) beserta seluruh butirnya. **Kop surat** diatur di *Pengaturan aplikasi → Kop surat*: judul kop, alamat/kontak, dan **logo surat** yang diunggah sendiri (terpisah dari logo aplikasi);
  bila judul/alamat kosong, kop memakai nama instansi dan kontak; tanpa logo surat, kop hanya berisi teks (migrasi 019 dan 020).
- **Isian notula otomatis dari kegiatan**: *Dasar* diambil dari **dasar surat** kegiatan (satu surat: "Surat {asal} Nomor … tanggal … perihal …"; beberapa surat: bernomor), *Hari dan tanggal* dipilih dari **tanggal pelaksanaan kegiatan**
  (pilihan "Tanggal lain…" tersedia; pukul mulai dan selesai diisi sendiri), *Tempat* = tempat kegiatan, dan *Acara* = nama kegiatan. Isian ini tampil dengan penanda **Dari data kegiatan**; tombol **Ubah** membuatnya bisa diketik manual
  dan **Ikuti data kegiatan** mengembalikannya. **Peserta** ditulis sebagai teks bebas (mis. "Ketua dan Wakil Ketua, Steering Committee, serta Anggota …" atau satu nama per baris), dan bisa diisi otomatis dari **semua peserta kegiatan** atau dari **yang hadir pada sebuah sesi**; **pimpinan** dan **notulis** dipilih dari **peserta kegiatan** (NIP dan jabatan terisi otomatis, jabatan boleh disesuaikan). Istilah pada formulir dan dokumen bersifat umum untuk seluruh kegiatan (*Pimpinan*, *Peserta*, *Jalannya Kegiatan*), bukan hanya rapat. Berlaku di admin dan di halaman pribadi petugas/panitia, yang tampilannya dirapikan (bilah aksi Word/PDF/Simpan tetap di bawah, nyaman di HP) (migrasi 023).
- **Pengaturan aplikasi** dibagi menjadi tab **Umum** (identitas, halaman depan, kontak), **Logo dan favicon**, **Kop surat**, dan **Akun saya**.
- **Rekaman suara** di editor notula, dua langkah yang terpisah. (1) **Merekam**: *Mulai merekam* memakai perekam bawaan browser (Chrome, Edge, Firefox terbaru; alamat https) dan
  **langsung menyimpan rekaman sebagai berkas audio** di bucket `rekaman` (suara bicara ±14 MB per jam, batas 50 MB per rekaman, layar dijaga tetap menyala). Rekaman tercantum pada
  notula (klik **Simpan**), bisa diputar, diunduh, dan dihapus. Bila unggahan gagal, rekaman tetap ditahan di halaman agar bisa diunggah ulang atau diunduh. Peserta/petugas lewat link pribadi
  juga bisa merekam; rekaman hanya tampil bagi pembuatnya dan admin. (2) **Ubah ke teks**: tombol per rekaman, **gratis dan tanpa API key**, memakai pengenalan suara bawaan
  **Google Chrome / Microsoft Edge** (suara diproses oleh layanan browser, perlu internet). Di Chrome 139+ rekaman dialirkan langsung tanpa suara dari speaker; browser lain yang punya pengenalan suara memakai
  cara cadangan (rekaman diputar lewat speaker dan didengar mikrofon). Prosesnya berjalan **selama durasi rekaman** (bisa dihentikan, hasil sebagian tetap disimpan). Transkrip tersimpan bersama rekaman,
  bisa disunting, **dimasukkan ke narasi notula**, atau diunduh `.txt`. *Cari keputusan & tindak lanjut* menyarankan isian berdasarkan **kata kunci** (bukan AI): kalimat "diputuskan/disepakati…" menjadi
  keputusan, "ditugaskan kepada…/paling lambat 15 November/PIC…" menjadi tindak lanjut lengkap dengan penanggung jawab dan tenggat. Semua saran dicentang dan ditinjau dulu.
  Berkas rekaman memakai nama acak pada bucket publik (seperti materi); alamatnya hanya diberikan kepada yang berhak (migrasi 025). Judul notula juga bisa dicentang **sesuai nama kegiatan**.

**Kegiatan & peserta**
- Status kegiatan (Draft / Berjalan / Selesai); draft menutup absensi & kuis untuk peserta.
- Data peserta: **Nama lengkap beserta gelar, NIP, Pangkat/Gol. Ruang, Jabatan, Satuan Kerja, No. WhatsApp**
  (saran pangkat/golongan PNS tersedia di formulir; avatar melewati gelar di depan nama seperti Dr., Ir., H.).
- **Jenis**: setiap orang berjenis *Peserta*, *Narasumber*, *Moderator*, atau *Panitia* dan punya link/QR pribadi. Kedudukannya selalu tampil di bagian atas halaman pribadi ("Kedudukan: Narasumber", dst.); bila pada sebuah sesi kedudukannya berbeda, sesi itu diberi keterangan "Sebagai …". Menu yang tampil di
  linknya mengikuti hak akses (bawaan narasumber/panitia: absensi + sertifikat, tanpa kuis); hanya yang berjenis *Peserta* (termasuk yang merangkap) yang masuk peringkat.
- **Merangkap**: satu orang boleh punya lebih dari satu jenis (mis. peserta sekaligus narasumber) lewat tombol jenis di *Peserta → Jenis & hak akses* atau saat menambah dari data pegawai. Jenis pertama (urutan baku peserta → narasumber → moderator → panitia) menjadi **jenis utama**; hak akses awalnya gabungan jenis-jenisnya. Perbedaannya ada di **absensi**: pada sesi *Atur per sesi*, orang yang merangkap dipilihkan kedudukannya di sesi itu (pilihan jenis yang dipegangnya tampil lebih dulu), sedangkan pada sesi *Semua orang di kegiatan* ia memakai jenis utamanya. Link pribadinya menampilkan semua jenis ("Kedudukan: Peserta / Narasumber") dan tiap sesi diberi keterangan "Sebagai …".
  Laporan kuis memuat orang yang punya hak akses kuis, laporan kehadiran memuat yang punya hak akses absensi.
- **Sertifikat**: admin mengunggah sertifikat (PDF/PNG/JPG, maks. 10 MB) per orang di tab *Sertifikat*, satu per satu atau
  banyak sekaligus. Berkas dicocokkan otomatis ke orangnya lewat **NIP** atau **nama** pada nama berkas
  (mis. `198001012005011001.pdf` atau `Budi Santoso.pdf`; gelar diabaikan, nama kembar/tidak cocok dipilih manual,
  tipe berkas dicek dari isinya). Setelah semua siap, admin menekan **Buka unduhan**; peserta, narasumber, dan panitia
  lalu mengunduh dari link pribadi masing-masing (tombol Unduh/Lihat). Ada daftar siapa yang belum punya sertifikat.
- **Foto selfie & lokasi saat absen**: tiap sesi absensi punya pilihan *Wajib foto selfie* dan *Wajib lokasi* (bawaan aktif;
  keduanya bisa dimatikan agar peserta absen satu ketukan). Bila aktif, peserta lebih dulu melihat penjelasan, baru
  menekan **Izinkan kamera & lokasi** sehingga browser meminta izin pada saat yang tepat. Foto dikompres di perangkat
  (sisi terpanjang 720 px, maks. ±450 KB), koordinat dicatat bersama akurasinya. Syarat ditegakkan di server: absen ditolak
  bila foto/lokasi kosong atau tidak valid. Di tab *Absensi* admin melihat kolom **Foto** (klik untuk memperbesar) dan **Lokasi**
  (tautan Google Maps), keduanya juga masuk ke CSV; tombol *Hapus foto* membersihkan foto satu sesi.
- **Pengelompokan per satuan kerja (satker)**: tab Peserta, Absensi, dan rekap kehadiran dikelompokkan per satker
  (peserta, narasumber, dan panitia dalam satu kelompok) dengan jumlah per peran, lipat/buka kelompok, filter satker,
  dan tampilan "Daftar" bila ingin tanpa kelompok. Penulisan nama satker yang berbeda huruf besar/kecil atau spasi
  otomatis digabung; tombol "Ubah nama" memperbaiki/menggabungkan satker sekaligus untuk semua anggotanya. Kartu QR dan
  ekspor CSV diurutkan per satker.
- **Atur urutan**: urutan satuan kerja dan urutan orang di dalam tiap satker bisa diatur (seret ikon ⋮⋮ atau tombol
  panah) dan tersimpan di database. Urutan dipakai di tab Peserta, Absensi, rekap kehadiran, kartu QR, CSV, dan ekspor.
  Satker baru dan orang baru otomatis menyusul di akhir; "Kembali ke abjad" menghapus urutan khusus.
  Bila filter jenis (Peserta/Narasumber/Moderator/Panitia) sedang dipilih, **Atur urutan** hanya memuat dan mengatur jenis itu; urutan jenis lain tidak bergeser (orang yang merangkap ikut berpindah di semua jenisnya karena urutannya satu).
- **Ekspor absensi Word/PDF** (Absensi → *Word / PDF*): pilih **sesi** (satu atau beberapa; tiap sesi jadi bagian/halaman tersendiri), **jenis** menurut kedudukan pada sesi, dan **satuan kerja** (semua atau satu). Tabel bisa dikelompokkan **per satker**, **per jenis**, atau satu tabel; kolom bisa dipilih (NIP, pangkat, jabatan, WhatsApp, kedudukan, status, jam absen, kolom tanda tangan untuk daftar hadir cetak). Ringkasan hadir/terlambat/izin/sakit/alpa/belum absen ikut dicantumkan, dan urutan mengikuti pengaturan urutan di tab Peserta.
- **Daftar hadir resmi** (format bawaan saat mengekspor absensi): mengikuti format *DAFTAR HADIR PEGAWAI* — **kop surat dari Pengaturan aplikasi** (judul kop, alamat, dan logo surat), judul bergaris bawah, keterangan **Hari/ Tanggal**, **Jam** (mis. `14.00 WIT s.d. Selesai`),
  **Agenda** (nama kegiatan) dan **Tempat** (lokasi kegiatan) yang bisa diubah, tabel **NO – NAMA – JABATAN – TANDA TANGAN** (kolom NIP opsional) berurutan menurut satuan kerja, lalu **Mengetahui** dengan **Koordinator Absen** dan **Petugas Absen**
  (nama diketik atau dipilih dari peserta, dan diingat per kegiatan). Kertas **F4/Folio** (seperti contoh) atau A4. Kolom tanda tangan berisi **QR tanda tangan elektronik** bagi yang sudah hadir/terlambat (bisa dimatikan), dan dikosongkan bagi yang belum untuk tanda tangan basah.
  Tiap sesi menjadi satu dokumen (halaman tersendiri). Pilihan **Tabel data** tetap tersedia untuk kolom bebas dan pengelompokan.
- **Tanda tangan elektronik (QR) pada daftar hadir**: tiap catatan kehadiran punya **kode acak 128 bit**. Saat mengekspor absensi ke Word/PDF dengan kolom *Tanda tangan*, opsi **Isi dengan QR tanda tangan elektronik** (aktif bawaan)
  mengisi kolom itu dengan **QR pribadi** untuk setiap orang yang tercatat **hadir/terlambat**; yang belum hadir, izin, sakit, atau alpa dibiarkan kosong untuk tanda tangan basah. Memindai QR membuka **`/v/<kode>`** (publik, tanpa login) yang
  menampilkan nama, jabatan, satuan kerja, kegiatan, sesi, dan waktu absen beserta status **sah**; NIP disamarkan, dan kehadiran yang dicatat manual oleh panitia diberi keterangan. Catatan yang dihapus atau diubah menjadi izin/sakit/alpa
  tidak lagi sah. Kode tidak bisa ditebak dan tidak dapat dipakai mengubah data (migrasi 022).
- **Ekspor Word (.docx) dan PDF**: daftar peserta/narasumber/panitia per satker atau satu tabel, dengan pilihan peran,
  kolom (NIP, Pangkat/Gol., Jabatan, WhatsApp, Peran, kolom tanda tangan untuk daftar hadir), judul, dan orientasi A4.
  Dokumen dibuat langsung di browser (tanpa server) dengan nomor halaman dan tanggal cetak.
- Impor banyak peserta dengan menempel dari Excel: kolom dibaca dari baris judul (urutan bebas) atau urutan bawaan,
  nama bergelar yang memuat koma aman (pemisah Tab/titik koma/kutip), spasi pada NIP dihapus, NIP yang rusak menjadi
  angka ilmiah (1.98E+17) ditolak, ada pratinjau kolom, deteksi duplikat (NIP/nama), dan templat CSV.
- Link pribadi per peserta: salin, **QR code** (unduh PNG), kirim via **WhatsApp**, unduh daftar link (CSV),
  **cetak kartu QR** semua peserta, dan **buat ulang link** bila bocor.

**Absensi**
- Banyak sesi per kegiatan (Hari 1, Hari 2, …) dengan jam buka & tutup. Peserta hanya bisa absen pada rentang itu.
- Status otomatis **Hadir** / **Terlambat** (batas menit bisa diatur); panitia bisa mengubah manual (Izin, Sakit, Alpa).
- Pantauan langsung (auto-refresh 15 detik), tombol "tandai yang belum absen = Alpa", duplikat sesi +1 hari, ekspor CSV.

**Kuis**
- Jenis Pre Test / Post Test / Kuis lain; soal pilihan ganda dengan bobot poin, pembahasan, dan urutan yang bisa diatur.
- **Pengaturan waktu**: durasi pengerjaan (menit), jadwal dibuka & ditutup. Hitung mundur memakai **jam server**
  (tidak bisa dicurangi dengan mengubah jam HP, tetap berjalan walau halaman ditutup) dan otomatis mengumpulkan saat habis.
- Maks. percobaan, nilai kelulusan, acak soal & pilihan jawaban, wajib absen dulu, tampilkan/sembunyikan skor & pembahasan.
- **Impor soal dari teks** (tempel dari Word) dan **"Jadikan Post Test"** (salin soal Pre Test).
- Jawaban tersimpan otomatis; kirim ulang otomatis bila koneksi putus; dapat dilanjutkan bila halaman tertutup.
- Kunci jawaban **tidak pernah dikirim ke browser peserta** sebelum kuis dikumpulkan.

**Laporan** (semua bisa diekspor CSV dan dicetak / disimpan PDF)
- 🏆 Peringkat keseluruhan = bobot kehadiran + rata-rata skor kuis (bobot bisa diatur per kegiatan).
- 🏢 Per satker: jumlah per peran, rata-rata kehadiran, rata-rata kuis dan nilai akhir, serta peringkat satker.
- 🗓️ Rekap kehadiran peserta × sesi.
- 📝 Hasil per kuis: statistik, sebaran nilai, peringkat (skor lalu waktu tercepat), status lulus, reset percobaan peserta.
- 📈 Pre vs Post: peningkatan per peserta dan **N-Gain** (Hake).
- 🔍 Analisis butir soal: tingkat kesukaran dan sebaran jawaban.
- Peserta dapat melihat papan peringkat (top 10 + posisinya) bila diaktifkan panitia.

## Jenis kegiatan: Diklat dan Kegiatan
Saat membuat kegiatan, pilih **Jenis** (bisa diubah di *Ringkasan → Pengaturan kegiatan* selama orang-orangnya masih cocok):
- **Diklat** (bawaan, sama seperti sebelumnya): ada nilai akhir, peringkat keseluruhan, papan peringkat peserta, kuis pre/post test, dan jenis orang *Peserta, Narasumber, Moderator, Panitia*.
- **Kegiatan** (rapat, sosialisasi, dll.): **tanpa perhitungan peringkat** (tidak ada kartu/bagian Peringkat, bobot nilai akhir, papan peringkat peserta, nomor peringkat di laporan; rekap per satker hanya
  kehadiran) dan jenis orang hanya **Peserta** dan **Petugas**. Petugas bisa memakai semua menu kecuali kuis (bawaan). Menu Kuis tidak tercentang bawaan pada kegiatan baru (bisa diaktifkan).
Aturan dijaga di server: peran narasumber/moderator/panitia ditolak pada Kegiatan, petugas ditolak pada Diklat, dan jenis tidak bisa diubah bila masih ada orang yang tidak cocok (pesan menjelaskan siapa yang harus diubah dulu).
Kartu kegiatan di dasbor dan riwayat halaman depan menampilkan lencana jenisnya (migrasi 016).

## Petugas/panitia menginput notula dan dokumentasi dari halaman pribadi
Orang yang berkedudukan **Petugas** (jenis Kegiatan) atau **Panitia** (jenis Diklat) dan punya hak akses *Notula* / *Dokumentasi* bisa **menginput langsung dari link pribadinya**, tidak hanya melihat:
- **Notula**: tombol *Tambah notula* membuka editor yang sama dengan halaman admin (judul, waktu, tempat, pimpinan, pencatat, status Draft/Final, peserta rapat yang bisa diisi dari semua orang di kegiatan atau yang hadir pada sebuah sesi,
  dasar, acara, pimpinan dan notulis beserta NIP, bagian A, B, C … dengan butir/anak butir, tabel tindak lanjut + penanggung jawab, **rekaman suara dan pengubah rekaman ke teks**, unduh Word dan PDF). Mereka dapat **mengubah dan menghapus notula buatannya sendiri**; draf buatan mereka hanya terlihat oleh mereka dan admin
  sampai ditandai Final. Notula buatan admin atau orang lain tidak bisa diubah.
- **Dokumentasi**: tombol *Tambah foto* (dikompres otomatis, per album dan tanggal) dan *Tambah tautan*. Foto diunggah ke path yang dicadangkan server (sekali pakai, 30 menit) sehingga tidak bisa mengunggah sembarang berkas. Penghapusan foto tetap oleh admin.
- Peserta, narasumber, dan moderator tetap hanya melihat. Admin melihat penanda **"Dari petugas"** pada notula dan foto yang dibuat lewat link pribadi dan tetap bisa mengelola semuanya (migrasi 017).

## Dasar surat, urutan peserta, dan status kegiatan
- **Dasar surat**: saat membuat kegiatan ada bagian *Dasar surat* (asal, nomor, tanggal, perihal, dan berkas surat PDF/gambar maks. 10 MB). Berkas boleh menyusul: kartu **Dasar surat** di *Ringkasan* bisa
  menambah, mengubah, menghapus, dan membuka (*Lihat berkas*) surat; satu kegiatan boleh punya beberapa surat. Berkas disimpan di bucket **privat** `surat` (hanya pemilik kegiatan; dibuka lewat alamat bertanda tangan berumur pendek) (migrasi 018).
- **Urutan peserta mengikuti Data pegawai**: saat memilih peserta dari Data pegawai, urutan satuan kerja (bila kegiatan belum punya urutan sendiri) dan urutan orang di dalamnya disalin dari Data pegawai.
  Tombol **Samakan dengan Data pegawai** di tab Peserta menyamakan ulang kapan saja (menimpa urutan yang pernah diatur di kegiatan itu). Urutan tetap bisa diubah di *Atur urutan*.
- **Status dari daftar kegiatan**: kartu kegiatan di dasbor punya tombol **Tandai selesai** (dengan konfirmasi; kegiatan pindah ke Riwayat di halaman depan) dan **Buka kembali** untuk yang sudah selesai.

## Halaman depan
Hero dengan kartu *Sedang berjalan*, strip statistik (kegiatan berjalan, total kegiatan, foto dokumentasi, kunjungan hari ini), kegiatan berjalan dan mendatang (kisi biasa; **menjadi slider bila lebih dari 3 kegiatan**), riwayat dan galeri (slider), panduan masuk, ajakan untuk panitia,
dan footer lengkap (nama instansi, tautan jelajah, kontak dari *Pengaturan aplikasi*, statistik kunjungan, tombol pasang aplikasi).

## Pengaturan aplikasi (nama, logo, favicon)
Menu **Pengaturan aplikasi** di sidebar panitia mengatur identitas yang tampil di halaman depan, login, halaman pribadi peserta, dan tab browser:
nama aplikasi, slogan, nama instansi, judul dan teks pengantar halaman depan, footer, kontak (alamat, telepon, email, situs), **logo**, dan **favicon**
(dengan pratinjau langsung). Logo bisa dipilih dari tiga rekomendasi bawaan (*Neraca Terlaksana*, *Perisai Centang*, *Monogram L*; berkas di `public/brand/`)
atau diunggah sendiri (PNG/JPG/WEBP/SVG, otomatis diubah ke PNG dan dikecilkan; disimpan di bucket publik `branding` dengan nama acak). Favicon bawaannya mengikuti logo.

Hanya **pemilik aplikasi** yang boleh mengubah (akun yang pertama terdaftar saat migrasi 013 dijalankan; bila belum ada pemilik, akun yang masuk bisa mengklaimnya
lewat tombol *Jadikan saya pemilik*). Akun panitia lain hanya melihat. Pengaturan dibaca publik lewat fungsi `public_app_settings()` dan di-cache di browser agar tidak berkedip.

## Masuk, kunjungan, galeri, dan pemasangan (PWA)
- **Masuk dengan nama pengguna**: halaman *Masuk* memakai nama pengguna (bukan email) dan punya tombol *Kembali ke beranda*. **Tidak ada pendaftaran mandiri**: akun dibuat admin lewat
  Supabase Dashboard → Authentication → Users → *Add user* (isi email dan kata sandi; nama penggunanya otomatis dari bagian depan email dan bisa diubah di *Akun saya*).
  Agar orang lain tidak bisa mendaftar lewat API, matikan juga *Allow new users to sign up* di Supabase → Authentication → Providers/Sign In. Akun lama otomatis dibuatkan nama pengguna dari bagian depan emailnya
  (migrasi 014) dan boleh tetap masuk dengan email di kolom yang sama; nama penggunanya bisa dilihat dan diubah di *Pengaturan aplikasi → Akun saya*.
  Catatan: halaman login mencari email dari nama pengguna lewat fungsi `login_email()` yang bisa dipanggil tanpa login, jadi email sebuah akun dapat diketahui oleh orang yang menebak nama penggunanya.
- **Statistik kunjungan**: footer halaman depan menampilkan *Kunjungan hari ini* dan *Total kunjungan*. Satu kunjungan = satu browser yang membuka website pada satu hari (zona WIT);
  muat ulang tidak menambah hitungan. Browser dikenali dari id acak di perangkat (tanpa data pribadi).
- **Galeri kegiatan** (`/galeri`): foto dokumentasi per kegiatan, dibuka ke umum **per kegiatan** lewat *Ringkasan → Tampilkan foto dokumentasi di galeri publik* (bawaan: tertutup).
  Daftar kegiatan, halaman foto per album dengan penampil layar penuh (panah/Esc), dan foto terbaru di halaman depan. Hanya foto (bukan tautan) dari kegiatan berstatus Berjalan/Selesai.
- **Riwayat kegiatan & galeri di halaman depan (slider)**: *Riwayat kegiatan* menampilkan semua kegiatan yang tampil di halaman depan (`Tampilkan di halaman depan` aktif, bukan draf), terbaru dulu,
  sebagai slider kartu (status Berjalan/Selesai, tanggal, lokasi, deskripsi, foto sampul bila galerinya dibuka; tombol *Masuk dengan NIP* untuk yang berjalan dan *Galeri* bila ada foto).
  *Galeri kegiatan* berupa slider foto terbaru yang berputar otomatis tiap 5 detik (berhenti saat kursor di atasnya atau bila perangkat memilih gerak minimal). Keduanya bisa digeser dengan sentuhan,
  tombol panah, atau titik halaman. Kegiatan yang disembunyikan dari halaman depan juga tidak muncul di riwayat (migrasi 015).
- **PWA**: aplikasi bisa dipasang di layar utama HP atau komputer (manifest `public/manifest.webmanifest`, ikon di `public/icons/`, service worker `public/sw.js`).
  Informasi pemasangan berupa **pop up** (bukan bagian halaman): muncul sekali beberapa detik setelah halaman depan atau halaman peserta dibuka, bisa ditunda (*Nanti*, 7 hari) atau dimatikan (*Jangan tampilkan lagi*),
  dan selalu bisa dibuka lewat tombol *Pasang* di navigasi dan footer. Isinya tombol Pasang atau langkahnya per perangkat (Android, iPhone/Safari, Chrome/Edge); tidak muncul bila aplikasi sudah terpasang.
  Service worker hanya menyimpan berkas aplikasi sendiri; permintaan ke Supabase tidak disimpan, sehingga data selalu terbaru dan tampilan dasar tetap terbuka saat offline.

## Tema tampilan
Tampilan bawaan **terang** dan cerah dengan palet **hijau–emas** ala peradilan agama (sidebar putih, kepala halaman hijau dengan aksen emas; warna utama `--primary`, aksen `--gold` di `src/styles.css`). Tabel ekspor Word/PDF memakai hijau yang sama. Tersedia juga mode **gelap** dan **otomatis** (mengikuti pengaturan perangkat). Tombol pemilih tema ada di sidebar
panitia, bar atas versi HP, header halaman peserta, dan halaman login. Pilihan disimpan di browser masing-masing pengguna.

## Menjalankan

### 1. Siapkan Supabase
1. Buat project di <https://supabase.com>.
2. Buka **SQL Editor → New query**, tempel seluruh isi [`supabase/schema.sql`](supabase/schema.sql), lalu **Run**.
   (Aman dijalankan ulang untuk memperbarui fungsi.)
3. **Authentication → Providers → Email**: untuk uji coba cepat, matikan *Confirm email*.
   Bila aplikasi hanya untuk tim internal, matikan juga *Allow new users to sign up* setelah akun panitia dibuat.
4. **Project Settings → API**: salin *Project URL* dan *anon public key*.

> **Memperbarui database yang sudah ada:** jalankan ulang seluruh isi `supabase/schema.sql` di SQL Editor, atau cukup
> jalankan berkas perubahan di `supabase/migrations/` yang belum pernah dijalankan secara berurutan
> (`002_narasumber.sql`, `003_panitia.sql`, `004_urutan.sql`, `005_sertifikat.sql`, `006_selfie_lokasi.sql`, `007_pegawai_menu.sql`, `008_akses_notula_dokumentasi.sql`, `009_halaman_depan.sql`, `010_urutan_pegawai.sql`, `011_moderator_anggota_sesi.sql`, `012_jenis_rangkap.sql`, `013_pengaturan_aplikasi.sql`, `014_username_kunjungan_galeri.sql`, `015_riwayat_kegiatan.sql`, `016_jenis_kegiatan.sql`, `017_isi_notula_dokumentasi.sql`, `018_dasar_surat.sql`, `019_format_notula.sql`, `020_logo_kop_surat.sql`, `021_absensi_otomatis_kegiatan.sql`, `022_tanda_tangan_elektronik.sql`, `023_notula_peserta_rapat.sql`, `024_materi.sql`, `025_rekaman_notula.sql`, lalu `026_materi_petugas.sql`).
>
> Migrasi 007 membentuk **data pegawai dari peserta yang sudah ada** (satu pegawai per NIP) dan menautkannya, sehingga kegiatan lama
> tetap utuh; hak akses kuis narasumber/panitia lama diisi *nonaktif* sesuai aturan sebelumnya. Langkah ini hanya berjalan sekali.
> Skrip bersifat idempotent dan otomatis menambah kolom baru (mis. `grade` dan `job_title` untuk Pangkat/Gol. dan Jabatan)
> tanpa menghapus data. Lakukan ini **sebelum** versi aplikasi baru dipakai.

### 2. Jalankan aplikasi
```bash
npm install
cp .env.example .env        # isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY
npm run dev                 # http://localhost:5173
```
Buat akun admin di Supabase Dashboard → Authentication → Users → *Add user*, buka `/login`, masuk, lalu buat kegiatan pertama.

### 3. Deploy
```bash
npm run build               # hasil di folder dist/
```
Unggah `dist/` ke Vercel / Netlify / Cloudflare Pages dan isi dua variabel lingkungan di atas.
Aplikasi memakai routing sisi-klien, jadi host harus mengarahkan semua path ke `index.html`
(sudah disiapkan: `vercel.json` untuk Vercel dan `public/_redirects` untuk Netlify/Cloudflare).
Link peserta memakai domain tempat aplikasi di-deploy, jadi deploy dulu sebelum membagikan link.

## Keamanan sertifikat
Berkas disimpan di bucket Supabase Storage `certificates` dengan nama acak (`<id kegiatan>/<32 hex>.<ext>`). Bucket bersifat
publik, tetapi alamat berkas **tidak bisa ditebak** dan hanya diberikan oleh server (`portal_certificate`) setelah token pribadi
valid **dan** unduhan dibuka panitia; hanya pemilik kegiatan yang boleh mengunggah, mengganti, menghapus, atau melihat daftar
berkas. Seperti link pribadi, alamat berkas yang sudah dibagikan oleh penerimanya bisa dibuka siapa pun yang memilikinya.

## Privasi foto selfie & lokasi
- Absen dengan selfie/lokasi memerlukan **HTTPS** (Vercel/Netlify sudah HTTPS; `localhost` juga diizinkan browser).
- Foto disimpan di bucket Storage `selfies` yang **privat** (maks. 512 KB, hanya JPEG). Peserta tidak punya akun, jadi unggahan
  hanya bisa lewat *slot sekali pakai* yang dicadangkan server (`portal_selfie_slot`) setelah token pribadi, jam sesi, dan
  status belum-absen divalidasi; path berkas acak. Hanya pemilik kegiatan yang bisa melihat (lewat tautan bertanda tangan
  berumur 1 jam) atau menghapus foto; peserta tidak bisa membaca foto siapa pun, termasuk fotonya sendiri.
- Foto ikut terhapus saat sesi, peserta, atau kegiatannya dihapus. Beri tahu peserta tujuan pengumpulan data ini sesuai
  kebijakan privasi lembaga Anda.

## Dokumentasi (foto) dan data pegawai
- Foto dokumentasi disimpan di bucket Storage `dokumentasi` (maks. 10 MB, JPEG/PNG/WebP). Seperti sertifikat, bucket bersifat publik tetapi
  nama berkas acak (`<id kegiatan>/<32 hex>.jpg`) dan alamatnya hanya diberikan server (`portal_docs`) kepada orang yang tokennya valid, menunya aktif,
  dan punya hak akses Dokumentasi; hanya pemilik kegiatan yang bisa mengunggah, mengganti, menghapus, atau melihat daftar berkas. Alamat yang sudah
  dibagikan penerimanya bisa dibuka siapa pun yang memilikinya.
- Data pegawai (nama, NIP, WhatsApp) milik akun panitia yang menginputnya (RLS per akun); akun lain tidak dapat melihatnya.

## Keamanan

- **Panitia** login dengan Supabase Auth; semua tabel memakai **Row Level Security** sehingga setiap akun hanya
  melihat dan mengubah kegiatan miliknya.
- **Peserta** (anon) tidak punya akses SELECT ke tabel apa pun. Semua aksi lewat fungsi RPC `security definer`
  (`portal_*`) yang memvalidasi token pribadi (122-bit acak). Skor dihitung di server.
- Anon key aman dipublikasikan di frontend karena akses dibatasi RLS dan RPC di atas. **Jangan** memakai `service_role` key di frontend.
- Link peserta bersifat rahasia seperti kata sandi; gunakan "Buat ulang link" bila bocor.

## Aturan nilai akhir

```
kehadiran %   = sesi berstatus Hadir/Terlambat ÷ total sesi
rata-rata kuis = rata-rata skor terbaik tiap kuis yang terbit dan "masuk nilai akhir" (belum dikerjakan = 0)
nilai akhir   = bobot × kehadiran + (100 − bobot) × rata-rata kuis      (bobot default 30%)
```
Perhitungan ada di satu tempat (`_ranking` di `schema.sql`) sehingga angka di halaman panitia dan peserta selalu sama.

## Struktur proyek

```
supabase/schema.sql        tabel, RLS, dan fungsi RPC (jalankan sekali di SQL Editor)
src/lib/                   tipe, klien Supabase, format, CSV, parser impor, logika laporan (+ unit test)
src/pages/admin/           dashboard, peserta, absensi, kuis, editor kuis, laporan
src/pages/portal/          halaman peserta, pengerjaan kuis, hasil
src/components/ui.tsx      modal, toast, konfirmasi, grafik batang, hook data
```

## Perintah

| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | server pengembangan |
| `npm run build` | cek tipe + build produksi |
| `npm test` | unit test (parser impor, perhitungan laporan) |

## Ide pengembangan lanjutan
Tipe soal lain (benar/salah, isian, pilihan ganda kompleks), bank soal, sertifikat PDF otomatis untuk peserta lulus,
notifikasi email/WhatsApp otomatis, absensi berbasis lokasi (geofence), dan peran panitia berbagi kegiatan.
