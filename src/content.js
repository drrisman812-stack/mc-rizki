/*
  SEMUA ISI WEBSITE YANG PERLU DIUBAH ADA DI FILE INI.
  Panduan lengkap: lihat README.md
*/
export const CFG={
  name:"RIZKI AL-AFN",            // nama yang tampil di menu dan footer
  email:"[email]",
  city:"Garut",
  wa:"6289662224391",                       // nomor WhatsApp format 628xxxxxxxxxx (tanpa + dan spasi)
  ig:"https://www.instagram.com/rizki_al.afn?dmpr=dmEwN25xMmZ5aGJ0",                       // username Instagram tanpa @
  about:"hi aku rizki",                    // paragraf tambahan di bagian Tentang (kosongkan jika tidak perlu)
  portrait:"/foto/1.jpeg",                 // foto utama MC, contoh: "/foto/mc.jpg"
  video:"/video/1.mp4",                    // video keseruan acara, contoh: "/video/showreel.mp4"
  photos:[                     // foto acara. Hapus tanda // untuk memakai contoh di bawah:
    {src:"/foto/2.jpeg",cat:"Pernikahan",alt:"MC memandu resepsi pernikahan"},
    {src:"/foto/3.jpeg",cat:"Ulang Tahun",alt:"MC memandu pesta ulang tahun"},
  ],
};
// Daftar layanan. Juga dipakai sebagai kategori foto dan pilihan jenis acara.
export const SV=[
  ["Pernikahan","Akad, resepsi, dan lamaran dengan alur yang tenang dan hangat."],
  ["Ulang Tahun","Dari pesta intim sampai perayaan besar, penuh keakraban."],
  ["Acara Korporat","Gala dinner, peluncuran produk, dan malam penghargaan."],
  ["Acara Lainnya","Reuni, wisuda, seminar, dan acara resmi."],
];
