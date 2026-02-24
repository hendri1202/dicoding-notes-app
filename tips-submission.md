Tips Submission: Proyek Kedua
JIka sudah menapaki bagian ini, Anda akan segera menghadapi ujian akhir di kelas ini.

Ketika mengerjakan ujian tersebut, mungkin Anda akan mengalami berbagai macam kendala. Di sini, kami mengumpulkan beberapa tip untuk Anda. Tip-tip ini kami kumpulkan berdasarkan beberapa kendala yang sebelumnya sering ditemui para siswa. Jadi, silakan Anda perhatikan semua tipnya agar proses pengerjaan pun menjadi lebih bahagia.

Pastikan Tidak Ada Direktori node_modules di dalam Berkas ZIP
Sebelumnya, kita telah mempelajari package manager untuk aplikasi web menggunakan npm. Berkat dia, proses pengembangan aplikasi kita dapat banyak terbantu. Namun, penggunaan package manager menyebabkan ukuran proyek berpotensi menjadi sangat besar. Inilah yang dinamakan node_modules.

Beberapa submission para siswa yang masih menyertakan direktori node_modules terbilang tidak sedikit. Karena ini menjadi salah satu penentu ditolaknya submission, siswa harus tetap teliti terhadap apa yang akan dikirimkan sebagai proyek submission. Sebelum melakukan kompresi ke zip, pastikan Anda hapus node_modules dahulu dari direktori proyek, ya.

Kami contohkan beberapa cara membuat ZIP tanpa node_modules yang siap dikirim.

Windows
Linux (Berbasis Debian)
MacOS
Mungkin ada yang merasa khawatir bahwa nanti reviewer tidak bisa mereviu submission karena tidak ada node_modules. Jangan khawatir, ya, karena selama ada package.json, proses reviu tetap bisa dilakukan dan node_modules bisa dibuat kembali dengan perintah npm install. Bahkan, bila Anda sudah familier dengan version control system (VCS), package.json pun seharusnya sudah cukup tanpa node_modules.

Pastikan bungkus perintah webpack dengan npm script 
Binary adalah program yang bisa dieksekusi secara langsung. Package yang dipasang dengan package manager seperti npm biasanya ada binary yang bisa diakses melalui terminal. Salah satu package yang menyediakan hal tersebut adalah webpack sebagai module bundler.

Anda masih ingat cara menjalankan binary webpack, bukan? Berikut caranya.

npx webpack --config webpack.prod.js
Perintah atau command di atas akan menjalankan proses kompilasi proyek dengan webpack mode production. Jika perintah di atas ditulis secara manual dan sering, tentu kita akan capai dan bosan. Oleh karena itu, kita dapat membungkusnya dengan npm script.

Lalu, apa yang menjadi masalah di sini? Meskipun sudah membuat npm script, ada kalanya ada kesalahan pengisian perintah. Biasanya ini terjadi karena kesalahan nama berkas konfigurasi webpack. Misalnya, Anda memiliki tiga berkas berikut.

webpack.prod.js: berisi konfigurasi khusus untuk mode production.
webpack.dev.js: berisi konfigurasi khusus untuk mode development.
webpack.common.js: berisi konfigurasi yang mencakup untuk banyak mode, seperti production dan development.
Nah, kita bisa membuat dua npm script seperti berikut untuk menjalankan kompilasi untuk dua mode yang berbeda.

"scripts": {
  "build": "webpack --config webpack.prod.js",
  "start-dev": "webpack serve --config webpack.dev.js"
},
Perhatikan kode bercetak tebal! Pastikan nama berkasnya sesuai dengan berkas-berkas yang kita miliki dalam proyek. Jika Anda mengubahnya, pastikan Anda juga mengubah nama berkasnya juga dalam npm script. Jika tidak, webpack akan memberi kita pesan error bahwa berkas konfigurasi yang ia cari ternyata tidak ditemukan.

Pastikan Data Aplikasi Bersumber dan Terhubung dengan RESTful API
Submission kedua adalah proyek lanjutan dari submission pertama dan mewajibkan siswa memanfaatkan RESTful API sebagai sumber data proyeknya. Maksudnya, biasanya para siswa masih ada yang memanfaatkan sample notes dari submission pertama. Padahal data tersebut disimpan secara lokal di komputer. Tentunya, ini menyebabkan submission wajib diperbaiki.

Submission ini mengharuskan siswa memanfaatkan API yang kami sediakan, yakni Notes API. Kami juga sudah menyediakan dokumentasi API tersebut untuk memandu siswa dalam implementasinya. Alamatnya ada di https://notes-api.dicoding.dev/v2.


Catatan
Jika alamat di atas tidak dapat di akses, Anda bisa gunakan alternatif dokumentasi di tautan berikut: Dokumentasi Notes API V2 (Alternatif).

Untuk bisa mendapatkan data dari server, siswa harus menggunakan Fetch API. Penerapannya hanya menggunakan global function yang bernama fetch() dan masukkan endpoint (alamat data) sebagai parameter pertamanya. Contohnya seperti berikut.

// Membuat dan mengirimkan request ke server terkait data yang dicari
const response = await fetch('http://example.com/your-destination-data');
 
// Melakukan parsing JSON ke JavaScript object
const data = await response.json();
 
// Tampilkan data ke console
console.log(data);
Mudah, bukan? Agar ini terlihat lebih jelas, cobalah interactive code berikut.



Pada interactive code di atas, kami menyediakan dua bagian data. Pertama adalah data lokal dan kedua adalah data yang datang dari server. Meskipun data mereka sama, tetapi sumbernya berbeda. Ini bisa dibuktikan dengan kita melihat Network dalam DevTools.

dos-8f88de6032fda5cf2e9b43ae1dfbf23920240729142425.jpeg

Jika menggunakan Google Chrome dan ingin mendalami fitur network dalam DevTools, Anda bisa membaca artikel Inspect network activity dari Chrome for Developer.

Pastikan Penerapan Indikator Loading Sudah Tepat
Jika bersinggungan dengan proses asynchronous, salah satunya berinteraksi dengan network, sudah sepatutnya aplikasi memiliki indikator loading sebagai penanda bahwa ada yang perlu ditunggu dan akan muncul. Mengapa hal itu penting? Kita tidak tahu berapa lama waktu yang dibutuhkan oleh komputer untuk mendapatkan informasi dari komputer lain (server).

Penerapan indikator loading sebetulnya sangat mudah. Kita hanya perlu melakukannya dengan cara yang tepat. Jika berurusan dengan Promise, kita bisa memanfaatkan chaining method bernama finally.



Jika menggunakan teknik async/await, kita bisa pakai block of finally.



Sebagai tip, Anda juga dapat membangun indikator loading menggunakan Web component. Itu akan sangat bagus!