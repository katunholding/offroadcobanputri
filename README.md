# offroadcobanputri.com
Bootstrap HTML siap GitHub dan Cloudflare Pages. File lokal .html, URL publik bersih tanpa .html.

## Struktur kode
- HTML indentasi 2 spasi (Prettier), head berurutan: meta dasar, SEO, canonical, Open Graph, Twitter Card, geo, favicon, preload, stylesheet, structured data.
- CSS di `assets/css/main.css` (utility `ox-uXX` di bagian akhir adalah hasil ekstrak inline style).
- JS di `assets/js/main.js` (global) dan `assets/js/booking.js` (kalkulator paket, konfigurasi via data attribute form).
- Inline style hanya untuk CSS custom property (`--i`, `--ar`). Tidak ada inline event handler.
- Asset memakai path relatif (`assets/...` di root, `../assets/...` di subfolder) agar benar di lokal dan Cloudflare Pages.
- Cek lokal: ekstrak ZIP, buka `index.html`; link halaman memakai clean URL untuk publik; saat dibuka via `file://`, assets/js/main.js otomatis menulis ulang link ke file `.html` lokal.
- Canonical, Open Graph, schema/breadcrumb JSON-LD, dan sitemap tetap memakai URL publik bersih tanpa `.html`.

## Catatan geo dan foto (20 Des 2026)
- Meta geo, schema GeoCoordinates, dan hasMap (Google Maps) di semua halaman memakai titik final basecamp/meeting point Jalur Lingkar Barat -7.9100, 112.5287. Koordinat lain tidak dipakai.
- Foto Offroad-Coban-Putri-02 s.d. 21 ada di assets/img/paket (02-03) dan assets/img/galeri (04-21). Foto 04 tidak ditampilkan di galeri karena branding mitra terlihat di bodi kendaraan (pemisahan brand).

## Halaman paket tambahan (20 Des 2026)
- 13 halaman detail baru di `paket/`: fun-offroad-paintball, outbound-batu-malang (pillar), outbound-camping, outbound-pantai-malang-selatan, outbound-paintball, outbound-rafting, outbound-fun-offroad, gathering-batu-malang, rafting-batu-malang, paintball-batu-malang, wisata-bromo, bromo-adventure, outbound-bromo. Total katalog 19 paket.
- Harga yang belum pasti tidak ditampilkan sebagai angka: form halaman tersebut beralih ke mode cek harga via WhatsApp (`data-price-per-pax="0"` di booking.js).

## Update data paket baru (20 Des 2026)
- Harga baru tampil sebagai harga mulai per orang dengan catatan wajib: harga fix adalah harga sesuai SPK oleh Tim Admin. Fun Offroad + Paintball mulai Rp350.000/orang min. 20 pax (rombongan kecil Rp400.000/orang min. 5 peserta); Outbound + Camping mulai Rp185.000/orang min. 20 peserta; Outbound + Paintball mulai Rp235.000/orang min. 20 pax; Outbound + Rafting mulai Rp305.000/orang min. 20 pax; Outbound + Fun Offroad mulai Rp285.000/orang min. 20 pax; Gathering Batu Malang mulai Rp175.000/orang dan menginap 2D1N mulai Rp350.000/orang (jumlah peserta dikonfirmasi admin); Outbound Bromo mulai Rp400.000/orang min. 20 pax. Harga lain/di bawah minimum via admin.
- Wisata Bromo digabung ke Bromo Adventure: halaman `paket/wisata-bromo.html` dihapus, semua link/kartu/menu/footer dialihkan ke `paket/bromo-adventure.html` (Wisata Bromo & Bromo Adventure satu paket mulai Rp350.000/orang, jumlah peserta dan penjemputan sesuai perjanjian/paket dipilih dikonfirmasi admin), sitemap menjadi 27 URL, redirect 301 ditambahkan di `_redirects` untuk `/paket/wisata-bromo` dan varian `.html`. Total katalog menjadi 18 paket.
- Fasilitas outbound, outbound pantai (Kondang Merak utama; Balekambang, Bajulmati, Ngudel), camping (venue diutamakan Payung Pinus dan Coban Putri; Coban Rondo untuk rombongan di atas 500 orang; Coban Talun), rafting Sungai Brantas Batu sekitar 10–12 km Grade II–III, dan paintball peluru mulai 50 butir/orang ditambahkan ke money page terkait sebagai daftar termasuk/tidak termasuk. Rincian final mengikuti SPK Tim Admin; nama/link/kontak website induk tidak ditampilkan (pemisahan brand penuh).
- Foto Bromo, rafting, paintball, camping, dan outbound masih gambar sementara/ilustrasi dari asset yang ada sambil menunggu foto paket lengkap dari owner.

## Update lokasi paket (20 Des 2026)
- Rute Fun Offroad murni: Coban Putri rekomendasi utama, Coban Talun opsi kedua.
- Outbound dan turunannya (termasuk gathering dan team building): area layanan Kota Batu, Malang, dan Mojokerto (Trawas & Pacet khusus outbound). Venue outbound di Batu termasuk Coban Rondo berkapasitas 1.000+ pax, Coban Putri, Payung Pinus, dan Coban Talun; venue camping diutamakan Payung Pinus dan Coban Putri, Coban Rondo untuk rombongan besar.
- Rafting, paintball, war game, dan kombinasi non-offroad: lokasi ditulis Kota Batu–Malang (kota saja); pilihan venue paintball di Batu Coban Rondo, Coban Putri, dan Payung Pinus.
- Bromo: kawasan Bromo dengan akses Probolinggo, Pasuruan, dan Malang.
- Form setiap halaman paket memiliki pilihan lokasi/rute sesuai kelompok paket dan terbawa ke pesan WhatsApp; alamat/geo basecamp tetap Jalur Lingkar Barat -7.9100, 112.5287. Harga tidak berubah.
- Halaman money page baru `paket/outbound-mojokerto-trawas-pacet.html` (canonical bersih `/paket/outbound-mojokerto-trawas-pacet`): outbound Trawas–Pacet mulai Rp85.000/orang minimum 20 orang sebagai harga mulai outbound secara umum, venue dan penawaran final tercantum pada SPK tim reservasi. Total 19 halaman paket, 32 halaman HTML, sitemap 32 URL. Dropdown navbar Paket tetap: Semua Paket, Offroad, Outbound Batu Malang, lalu item lama berikutnya tanpa perubahan urutan relatif; halaman Mojokerto dihubungkan dari pillar outbound, katalog, homepage, tentang kami, dan footer.
