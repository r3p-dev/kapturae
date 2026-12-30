import type { LegalDocument } from './documents.ts'
import type { LegalPage } from './en.ts'

export const idLegal: Record<LegalDocument, LegalPage> = {
  privacy: {
    title: 'Kebijakan Privasi',
    summary:
      'Fotomu tidak pernah meninggalkan perangkatmu. Kapturae tanpa akun, tanpa cookie, tanpa pelacak, dan kami tidak menjalankan server sendiri. File aplikasi dikirim sebagai aset statis melalui Cloudflare.',
    sections: [
      {
        title: 'Fotomu tetap di perangkatmu',
        body: 'Mengambil foto, mengeditnya, sampai membuat hasil cetak, GIF, dan ZIP, semuanya terjadi di dalam browsermu. Tidak ada foto, frame GIF, atau stiker yang pernah diunggah ke server Kapturae.',
      },
      {
        title: 'Kamera',
        body: 'Akses kamera hanya dipakai di dalam browsermu, untuk menampilkan pratinjau dan mengambil foto. Gambar kamera tidak dikirim ke mana pun. Rinciannya ada di halaman Izin Kamera.',
      },
      {
        title: 'Penyimpanan browser',
        body: 'Supaya hasil kerjamu tidak hilang saat halaman dimuat ulang, sesi yang sedang berjalan (foto, rangkaian gambar singkat untuk GIF, stiker yang kamu tambahkan, dan editanmu) disimpan di penyimpanan situs ini di browsermu: session storage dan IndexedDB. Browser juga menyimpan salinan file aplikasi agar tetap bisa dipakai tanpa internet. Semua ini tidak dikirim ke kami.',
      },
      {
        title: 'Menghapus datamu',
        body: 'Memulai sesi baru, atau keluar dari sesi lewat tombol tutup, akan menghapus datanya. Menutup tab mengakhiri sesi, dan sisa datanya dihapus saat kamu membuka Kapturae lagi di browser yang sama. Kamu juga bisa menghapus semuanya kapan saja dengan menghapus data situs ini lewat pengaturan browser. Caranya ada di halaman Menghapus Datamu.',
      },
      {
        title: 'Hosting',
        body: 'Kapturae di-host di Cloudflare Workers sebagai file statis. Kami tidak menjalankan server sendiri. Cloudflare hanya mengirim file aplikasi ke browsermu. Seperti di situs mana pun, Cloudflare memproses alamat IP dan info browser sesuai kebijakan privasinya sendiri, dan bisa menampilkan total trafik kepada kami.',
      },
      {
        title: 'Pihak ketiga',
        body: 'Kapturae tidak memakai layanan analitik, iklan, pelacak error, atau pembayaran, dan tidak memuat apa pun dari situs lain: font dan ikon dikirim bersama aplikasi dari Cloudflare. Saat kamu memakai tombol Bagikan, file dikirim ke aplikasi yang kamu pilih, dan kebijakan aplikasi itu yang berlaku.',
      },
      {
        title: 'Hak kamu',
        body: 'Kami tidak mengumpulkan foto maupun data pribadimu, jadi tidak ada data milikmu di pihak kami untuk diakses, diperbaiki, atau dihapus. Kalau ada pertanyaan soal privasi, hubungi kami.',
      },
      {
        title: 'Perubahan',
        body: 'Kalau cara Kapturae menangani data berubah, halaman ini diperbarui lebih dulu dan tanggal di atas ikut berubah.',
      },
    ],
  },
  terms: {
    title: 'Ketentuan Layanan',
    summary:
      'Kapturae gratis dipakai. Fotomu milikmu, begitu pula tanggung jawabnya. Jangan dipakai untuk merugikan orang lain atau melanggar hukum.',
    sections: [
      {
        title: 'Layanan',
        body: 'Kapturae adalah photobooth gratis yang berjalan di browser. Kami berusaha menjaganya tetap tersedia, tetapi layanan bisa berubah, berhenti sementara, atau dihentikan kapan saja.',
      },
      {
        title: 'Fotomu, tanggung jawabmu',
        body: 'Foto yang kamu ambil, simpan, dan bagikan dengan Kapturae adalah milikmu, dan sepenuhnya menjadi tanggung jawabmu. Termasuk meminta persetujuan setiap orang yang ada di foto sebelum kamu mengambil, menyimpan, atau membagikannya.',
      },
      {
        title: 'Kami tidak bisa melihat fotomu',
        body: 'Kapturae tidak punya akses ke fotomu. Foto dibuat dan disimpan di perangkatmu, jadi kami tidak bisa melihat, memoderasi, atau menghapusnya, termasuk foto yang sudah kamu bagikan ke tempat lain.',
      },
      {
        title: 'Nama Kapturae di frame',
        body: 'Beberapa frame menampilkan nama Kapturae sebagai bagian dari desainnya. Itu tidak berarti Kapturae membuat, menyetujui, atau mendukung sebuah foto, atau terkait dengan isi foto tersebut.',
      },
      {
        title: 'Yang tidak boleh',
        body: 'Jangan memakai Kapturae untuk membuat atau menyebarkan konten yang melanggar hukum, melecehkan atau mengancam orang lain, atau melanggar hak orang lain, termasuk privasi, citra diri, atau hak cipta mereka. Jangan mencoba mengganggu atau menyalahgunakan layanan.',
      },
      {
        title: 'Frame dan stiker',
        body: 'Desain frame, stiker, dan tampilan situs milik Kapturae. Kamu boleh memakainya di fotomu sendiri untuk keperluan pribadi. Untuk pemakaian komersial, hubungi kami dulu.',
      },
      {
        title: 'Tanpa jaminan',
        body: 'Kapturae disediakan “sebagaimana adanya”, tanpa jaminan apa pun. Sejauh diizinkan oleh hukum yang berlaku, kami tidak bertanggung jawab atas kerugian atau kerusakan apa pun akibat pemakaiannya, termasuk foto atau editan yang hilang.',
      },
      {
        title: 'Perubahan & hukum yang berlaku',
        body: 'Ketentuan ini bisa diperbarui sewaktu-waktu; tanggal pembaruan terakhir tertera di atas. Ketentuan ini tunduk pada hukum Republik Indonesia.',
      },
    ],
  },
  deletion: {
    title: 'Menghapus Datamu',
    summary:
      'Tidak ada data milikmu yang disimpan di pihak kami. Kami tidak menjalankan server sendiri. Sesimu ada di browser, dan kamu yang menentukan kapan dihapus.',
    sections: [
      {
        title: 'Kapan dihapus otomatis',
        body: 'Memulai sesi baru, atau keluar dari sesi lewat tombol tutup, langsung menghapus foto dan editannya. Menutup tab mengakhiri sesi; sisa datanya dihapus saat kamu membuka Kapturae lagi di browser yang sama.',
      },
      {
        title: 'Hapus sendiri',
        body: 'Hapus data situs ini di browsermu untuk menghapus semuanya sekaligus. Chrome: klik ikon di sebelah kiri alamat, buka Setelan situs, lalu Hapus data. Safari di iPhone: Pengaturan → App → Safari → Lanjutan → Data Situs Web. Firefox: klik ikon gembok, lalu Hapus cookie dan data situs.',
      },
      {
        title: 'Foto yang sudah disimpan atau dibagikan',
        body: 'File yang sudah kamu unduh, atau kirim ke aplikasi lain lewat Bagikan, berada di luar Kapturae. Hapus di perangkatmu atau di aplikasi itu; kami tidak punya cara untuk menjangkaunya.',
      },
      {
        title: 'Meminta kami menghapus sesuatu',
        body: 'Kami tidak menyimpan foto maupun data pribadi, jadi tidak ada yang perlu kami hapus. Kamu tetap boleh bertanya apa saja lewat halaman Kontak.',
      },
    ],
  },
  camera: {
    title: 'Izin Kamera',
    summary:
      'Kamera hanya menyala saat kamu memotret, dan gambarnya tidak pernah keluar dari browsermu. Kamu bisa mencabut izinnya kapan saja lewat pengaturan browser.',
    sections: [
      {
        title: 'Kenapa kami butuh kamera',
        body: 'Tanpa kamera, tidak ada foto darinya. Browser akan menanyakan izin saat kamu masuk ke langkah Foto.',
      },
      {
        title: 'Kapan kamera menyala',
        body: 'Hanya di langkah Foto, atau di editor saat kamu mengulang satu foto. Indikator kamera di browser atau perangkat ikut menyala, dan kamera mati begitu kamu meninggalkan halaman itu.',
      },
      {
        title: 'Apakah video direkam?',
        body: 'Tidak sebagai video. Selama hitung mundur, Kapturae menyimpan rangkaian gambar kecil yang singkat, paling lama tiga detik, untuk membuat GIF. Rangkaian gambar dan fotonya tetap di perangkatmu dan tidak pernah dikirim ke server.',
      },
      {
        title: 'Cara mengizinkan atau mencabut',
        body: 'Chrome: klik ikon di sebelah kiri alamat situs, lalu atur izin Kamera. Safari di iPhone: buka Pengaturan, cari Safari, lalu atur Kamera. Setelah mengubah izin, muat ulang halaman.',
      },
      {
        title: 'Kalau izin ditolak',
        body: 'Kamera tidak bisa dinyalakan, dan kami menampilkan panduan singkat untuk mengaktifkannya kembali. Kamu tetap bisa menambahkan foto dari perangkat.',
      },
    ],
  },
  data: {
    title: 'Penanganan Data',
    summary: 'Perjalanan fotomu, dari kamera sampai diunduh. Tidak pernah keluar dari perangkatmu.',
    sections: [
      {
        title: '1 · Pratinjau & jepret',
        body: 'Gambar kamera ditampilkan dan dijepret langsung di browsermu, bersama rangkaian gambar singkat untuk GIF. Tidak ada yang dikirim ke server.',
      },
      {
        title: '2 · Edit',
        body: 'Filter, stiker, teks, dan warna frame diterapkan di perangkatmu. Foto yang belum diedit juga tetap disimpan untuk unduhan ZIP.',
      },
      {
        title: '3 · Unduh & bagikan',
        body: 'Hasil cetak, GIF, dan ZIP disusun di browsermu dan langsung disimpan ke perangkatmu. Tombol Bagikan mengirim file ke aplikasi yang kamu pilih. Tidak ada salinan yang dikirim ke Kapturae.',
      },
      {
        title: '4 · Sampai kamu selesai',
        body: 'Selama sesi berjalan, datanya disimpan di penyimpanan browser supaya tidak hilang saat halaman dimuat ulang. Sesi baru, keluar dari sesi, atau menutup tab akan menghapusnya. Lihat Menghapus Datamu.',
      },
      {
        title: 'Cookie & penyimpanan',
        body: 'Kapturae tidak memasang cookie dan tidak memakai iklan atau pelacak pihak ketiga. Selain data sesi di atas, browsermu menyimpan salinan file aplikasi agar tetap bisa dipakai tanpa internet. Salinan itu tidak berisi foto.',
      },
    ],
  },
  contact: {
    title: 'Kontak',
    summary: 'Ada pertanyaan, masukan, atau sesuatu yang tidak berjalan? Kami baca semua pesan.',
    sections: [
      { title: 'Email', body: 'r3p.dev@gmail.com', href: 'mailto:r3p.dev@gmail.com' },
      { title: 'Situs', body: 'r3p.dev', href: 'https://r3p.dev' },
      {
        title: 'Foto yang diunggah ke internet',
        body: 'Kami tidak bisa melihat, memoderasi, atau menghapus foto yang dibuat dengan Kapturae, karena foto itu tidak pernah sampai ke kami. Untuk melaporkan foto yang diunggah di suatu tempat, hubungi situs atau aplikasi tempat foto itu muncul.',
      },
      { title: 'Waktu respons', body: 'Biasanya dalam 1–2 hari kerja.' },
      { title: 'Pengelola', body: 'Muhamad Repiyan Riski, Indonesia.' },
    ],
  },
}
