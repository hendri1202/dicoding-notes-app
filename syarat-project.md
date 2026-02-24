## pengantar 

Sejauh ini, Anda telah belajar hal-hal berikut.

Pengelolaan JavaScript packages dengan package manager.
Melakukan bundel terhadap seluruh kode-kode JavaScript dengan module bundler.
Mendapatkan data dari penyedia data secara daring menggunakan teknik Asynchronous JavaScript Request.
Semua modul ini menjadi kebutuhan kita dalam menjadi front-end web developer yang andal. Tidak serta merta Anda dinyatakan lulus atau paham seluruh materi di atas. Untuk mengujinya, kami akan melakukan asesmen dengan memberikan tugas kepada Anda untuk membangun kembali aplikasi web yang telah dibangun sebelumnya. Nantinya, reviewer kami akan memeriksa pekerjaan Anda dan memberikan hasil reviu pada proyek yang dibuat.

Tujuan Akhir
Submission ini meminta Anda melanjutkan lagi pengembangan aplikasi pencatatan. Sebelumnya, kita telah berhasil membangun tampilan dari dasar, menerapkan teknik layouting dengan CSS Grid, dan mengadopsi konsep reusable UI dengan Web Component pada Notes App. Kami ucapkan selamat!

Pada pengerjaan submission proyek akhir ini, pengembangan lebih lanjut dari Notes App akan Anda butuhkan sebagai salah satu syarat untuk lulus dari kelas ini. Anda akan diminta untuk menerapkan tiga materi yang telah kita dalami bersama. Dalam membangun aplikasi ini, dibutuhkan pemahaman tentang pengelolaan libraries, penerapan webpack sebagai module bundler, dan mengonsumsi data dari aplikasi back-end (RESTful API).

Jika Anda bingung, objektif yang didapat selama membuat aplikasi Club Finder App akan membantu dalam pengerjaan submission ini. Tentunya kami mengedepankan kreativitas Anda dalam membangun aplikasi, tetapi pastikan aplikasi yang dibuat memenuhi kriteria yang akan kami jelaskan.

=======================================================

## Kriteria Wajib

Dalam mengerjakan proyek ini, ada beberapa kriteria yang perlu Anda penuhi. Kriteria-kriteria ini diperlukan agar Anda dapat lulus dari tugas ini.

Berikut adalah daftar kriteria dari proyek submission yang harus Anda penuhi.

Kriteria Wajib 1: Pertahankan Kriteria Submission Sebelumnya
Ini adalah lanjutan dari submission sebelumnya. Pastikan proyek yang telah Anda bangun masih memenuhi seluruh kriteria dari submission sebelumnya.

Kriteria Wajib 2: Memanfaatkan RESTful API sebagai Sumber Data
Aplikasi harus memanfaatkan RESTful API yang telah kami sediakan sebagai sumber data. RESTful API yang digunakan adalah https://notes-api.dicoding.dev/v2. Dokumentasi API bisa Anda akses pada tautan tersebut.

Catatan
Jika alamat di atas tidak dapat di akses, Anda bisa gunakan alternatif dokumentasi di tautan berikut: Dokumentasi Notes API V2 (Alternatif).

Ada beberapa fitur yang wajib Anda adopsi dengan API di atas.

Membuat atau menambahkan catatan baru.
Mendapatkan dan menampilkan daftar catatan.
Menghapus catatan yang tersimpan.
Catatan:
Kriteria ini juga menyebabkan data local (data dumi) sudah tidak digunakan lagi. Silakan manfaatkan Notes API sebagai data utama aplikasi notesapp Anda.



Kriteria Wajib 3: Menggunakan webpack sebagai Module Bundler
Pengembangan aplikasi Notes App harus menggunakan webpack sebagai module bundler dengan spesifikasi berikut:

Aplikasi harus menerapkan html-webpack-plugin dalam konfigurasinya.
Aplikasi harus dapat dijalankan untuk fase development dengan perintah npm run start-dev dan memanfaatkan webpack-dev-server.
Aplikasi harus dapat di-build untuk fase production dengan perintah npm run build.
Kriteria Wajib 4: Menggunakan Fetch API
Menggunakan Fetch API untuk melakukan Asynchronous JavaScript Request dalam berinteraksi dengan API https://notes-api.dicoding.dev/v2.

Kriteria Wajib 5: Memiliki Indikator Loading
Anda diwajibkan untuk menampilkan indikator loading saat melakukan proses request HTTP dalam menunggu hasilnya. Contohnya menampilkan indikator loading saat user sedang masuk aplikasi atau buat akun baru.

Sebagai tips, Anda juga dapat membangun indikator loading menggunakan Web component.

## Kriteria Opsional 

Selain kriteria wajib, ada kriteria opsional yang dapat Anda patuhi agar mendapat nilai yang lebih tinggi.

Kriteria Opsional 1: Memiliki Fitur Arsip Catatan
Disarankan menerapkan fitur arsip (archive) catatan dalam aplikasi. Dokumentasi penerapannya dapat Anda simak di https://notes-api.dicoding.dev/v2.

Kriteria Opsional 2: Menampilkan Feedback Saat Terjadi Error
Proses request ke network ada kalanya terjadi kegagalan. Kami sangat menyarankan Anda untuk menampilkan pesan jika terjadi kegagalan. Anda dapat memanfaatkan Browser API seperti alert() method untuk menampilkan pesan gagal. Jika ingin, Anda dapat memanfaatkan library seperti sweetalert2.

Kriteria Opsional 3: Memiliki Efek Pergerakan Halus atau Animasi
Bagi user, aplikasi yang memiliki animasi yang halus akan menghilangkan rasa bosan. Anda dapat menerapkan efek ini dengan berbagai macam library pihak ketiga seperti animejs.com, motion.dev, gsap.com, atau lainnya.

Kriteria Opsional 4: Menerapkan Prettier sebagai Code Formatter
Anda disarankan untuk mengimplementasikan code formatter untuk merapikan karya tulisan kode Anda. Salah satu code formatter yang terkenal adalah Prettier. Cara pemasangan dan penggunaannya sangat mudah. Anda bisa menemukan panduannya di Prettier Install. Berikut contoh kode yang sudah dirapikan oleh Prettier.

dos-92cb62e95449c23c9ce2f141fd8519d620231227091106.gif

Jika ingin bereksplorasi konfigurasinya, silakan kunjungi Prettier Options. Pastikan prettier terdaftar dalam package.json dan Anda memiliki berkas konfigurasinya yang bernama .prettierrc sebagai bukti Anda mengerjakan kriteria ini.

=====================================================

## penilaian

Submission Anda akan dinilai oleh reviewer dengan penilaian bintang berskala 1-5. Penilaian ini akan diukur berdasarkan parameter yang akan kita jelaskan. Anda dapat menerapkan beberapa saran untuk mendapatkan nilai tinggi. Berikut daftarnya.

Menerapkan kriteria opsional pertama: Memiliki Fitur Arsip Catatan.
Menerapkan kriteria opsional kedua: Menampilkan Feedback Saat Terjadi Error.
Menerapkan kriteria opsional ketiga: Memiliki Efek Pergerakan Halus atau Animasi.
Menerapkan kriteria opsional keempat: Menerapkan Prettier sebagai Code Formatter.
Detail penilaian submission:

rating-dark-1
Memenuhi kriteria yang ditentukan, tetapi terindikasi plagiat, seperti menggunakan proyek orang lain dan hanya mengubah kontennya saja.

rating-dark-2
Hanya memenuhi kriteria wajib, tetapi diperlukan banyak perbaikan dari kualitas kode: tidak rapi, ada komentar kode, variabel atau function yang tak terpakai, dan sebagainya.

rating-dark-3
Hanya memenuhi kriteria wajib.

rating-dark-4
Semua kriteria wajib terpenuhi dan menerapkan minimal dua saran di atas.

rating-dark-5
Semua kriteria wajib terpenuhi dan menerapkan minimal tiga saran di atas.

Catatan:
Jika submission ditolak, tidak ada penilaian bagi Anda. Kriteria penilaian bintang di atas hanya berlaku jika submission Anda lulus.

=====================================================

## lainnya

Beberapa hal yang perlu Anda perhatikan sebelum mengerjakan submission ini.

Ketentuan Submission yang Akan Ditolak
Beberapa poin yang perlu diperhatikan sebelum mengerjakan dan mengirimkan proyek submission sebagai berikut.

Ada kriteria wajib yang tidak terpenuhi.
Menggunakan proyek peserta lain dalam mengirimkan submission.
Memanfaatkan JavaScript framework seperti React, Angular, atau Vue.
Menyertakan direktori node_modules yang berisi packages dalam berkas ZIP. Hal ini akan membuat berkas ZIP memiliki ukuran yang besar dan fitur code review tidak dapat berfungsi.
Tidak ada berkas package.json yang mengandung daftar dependencies yang digunakan.


Ketentuan Berkas Submission
Beberapa poin yang perlu diperhatikan ketika mengirimkan berkas submission.

Proyek yang dikirimkan terdiri dari HTML, CSS, JavaScript, atau aset lainnya yang digunakan untuk halaman web Anda yang buat.
Berkas submission yang dikirim merupakan folder proyek aplikasi dalam bentuk ZIP. Contohnya, berkas proyek submission yang dikirim harus bernama notes-app.zip.


Ketentuan Proses Review
Beberapa hal yang perlu Anda ketahui mengenai proses review.

Tim Reviewer akan mengulas submission Anda dalam waktu selambat-lambatnya 3 hari kerja (tidak termasuk Sabtu, Minggu, dan hari libur nasional).
Tidak disarankan untuk melakukan submit berkali-kali karena akan memperlama proses penilaian.
Anda akan mendapatkan notifikasi hasil review submission via email. Status submission juga bisa dilihat dengan mengecek di halaman submission.


Perhatian!
No Plagiarism

Sesuai dengan terms of use di Dicoding, submission kelas Dicoding Academy haruslah hasil karya Anda sendiri. Kode yang didapatkan dari sumber lain (website, buku, forum, GitHub, dan lain-lain) hanya digunakan sebagai referensi. Tingkat kesamaannya tidak boleh lebih dari 70%.

Kami memiliki hak mutlak untuk mengenakan sanksi kepada peserta plagiat yang melanggar ketentuan di atas. Sanksi tersebut berupa penangguhan akun Dicoding. Artinya Anda tidak dapat melakukan submission apapun di kelas Dicoding Academy selama masa penangguhan. Progress belajar peserta kelas Dicoding Academy pun, otomatis kami reset ke 0 (nol), tanpa terkecuali.


