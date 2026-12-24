<<<<<<< HEAD
# The Art of Presence — Website Master of Ceremony

Website MC bernuansa hitam dan emas, dibuat dengan React, Vite, Tailwind CSS, three.js (shader WebGL), GSAP, Lenis, dan Framer Motion.

## Struktur folder

```
├── public/            ← TEMPAT UPLOAD FOTO DAN VIDEO
│   ├── foto/          ← taruh foto MC dan foto acara di sini
│   └── video/         ← taruh video di sini
├── src/
│   ├── content.js     ← ISI WEBSITE (nama, WhatsApp, Instagram, foto, video, layanan)
│   ├── App.jsx        ← susunan halaman dan fitur (form booking, ulasan, galeri)
│   ├── scene.js       ← animasi 3D (cincin, kelopak, bintang, latar emas)
│   ├── style.css      ← warna, huruf, dan tampilan
│   └── main.jsx       ← titik awal aplikasi
├── index.html
├── package.json
└── README.md
```

## Menjalankan

Butuh Node.js versi 20 atau lebih baru.

```
npm install
npm run dev        # mode pengembangan, buka alamat yang muncul di terminal
npm run build      # membuat versi siap online di folder dist/
npm run preview    # mencoba hasil build
```

## Langkah mengubah isi (semua di `src/content.js`)

### 1. Nama, email, dan kota
Ubah `name`, `email`, dan `city`.

### 2. WhatsApp
Isi `wa` dengan nomor format internasional tanpa tanda plus dan spasi. Contoh: `"6281234567890"`.
Nomor ini dipakai untuk tombol WhatsApp dan untuk mengirim pesan dari form booking.
Jika dikosongkan, pesan tetap tersusun, tetapi tombol "Buka WhatsApp" tidak muncul.

### 3. Instagram
Isi `ig` dengan username tanpa @. Contoh: `"namamc"`.

### 4. Foto utama MC (bagian paling atas)
1. Salin foto ke `public/foto/`, misalnya `mc.jpg`.
2. Di `content.js` isi `portrait:"/foto/mc.jpg"`.
Saran: foto berlatar gelap atau studio, MC di sisi kanan, format `.jpg` atau `.webp`, lebar sekitar 1600 px, ukuran di bawah 500 KB.

### 5. Foto acara (galeri)
1. Salin foto ke `public/foto/`, misalnya `acara-1.jpg`.
2. Tambahkan satu baris di dalam `photos`:
```js
{src:"/foto/acara-1.jpg",cat:"Pernikahan",alt:"MC memandu resepsi pernikahan"},
```
`cat` harus sama persis dengan salah satu nama layanan di `SV` (misalnya `"Pernikahan"`), karena dipakai untuk filter galeri.
`alt` adalah deskripsi foto untuk pembaca layar dan mesin pencari.
Selama `photos` kosong, galeri menampilkan kotak kosong.

### 6. Video keseruan acara
1. Salin video ke `public/video/`, misalnya `showreel.mp4`.
2. Isi `video:"/video/showreel.mp4"`.
Gunakan format `.mp4` (H.264), sebaiknya di bawah 50 MB. Untuk video yang lebih panjang, unggah ke YouTube lalu minta tambahan fitur sematkan (embed).

### 7. Teks bagian Tentang
Isi `about` dengan paragraf tambahan tentang latar belakang Anda. Jika dikosongkan, paragraf tidak tampil.

### 8. Daftar layanan
Ubah isi `SV`. Setiap baris berisi `[nama, deskripsi]`. Daftar ini otomatis dipakai di bagian layanan, filter galeri, form booking, dan form ulasan.

## Mengubah tampilan

- Warna utama ada di bagian atas `src/style.css` (`--gold`, `--ink`, `--dim`).
- Warna dan kecepatan animasi 3D ada di `src/scene.js` (cari `0xd9b05a` untuk emas cincin).
- Judul besar di bagian atas ada di `src/App.jsx` (cari `Hadir,`).

## Catatan penting

- **Ulasan pelanggan** saat ini tersimpan di browser masing-masing pengunjung, jadi tidak terlihat oleh orang lain. Agar tampil untuk semua orang diperlukan database dan persetujuan admin. Ini belum termasuk.
- **Form booking** hanya menyusun pesan WhatsApp. Jadwal belum terkonfirmasi sampai MC membalas, dan form tidak memeriksa apakah tanggal sudah terisi.
- Pastikan Anda memiliki hak atas semua foto dan video yang diunggah.

## Deploy

1. Jalankan `npm run build`.
2. Unggah isi folder `dist/` ke hosting statis seperti Netlify, Vercel, atau Cloudflare Pages. Atau hubungkan repositori ke salah satunya dengan perintah build `npm run build` dan folder keluaran `dist`.
=======
# mc-rizki
>>>>>>> a96f8badeac597a9cb8661616b03eed24b3c6e96
