# Alpukat Kocok — Pesan Online

Situs statis (HTML + CSS + JS ES Modules), tanpa backend. Pelanggan memilih minuman,
ukuran, topping, level gula, lalu pesanan dikirim ke WhatsApp penjual.

Aplikasi Demo https://redilanrafa.github.io/Alpukat-Kocok/

## Menjalankan
    python3 -m http.server 8013     # buka http://localhost:8013
(ES Modules wajib lewat server lokal, bukan file://)

## Yang perlu diubah
| Keperluan | File |
|---|---|
| Nomor WA, jam buka, Instagram, ukuran, topping, level gula | `js/config.js` |
| Menu & harga | `data/produk.json` (`"opsi": false` untuk paket tanpa pilihan) |
| Testimoni | `data/testimoni.json` |
| Foto menu | `img/` (ganti SVG dengan foto asli, ubah path di produk.json) |
| Warna | variabel `:root` di `css/style.css` |

## Uji empat state
- loading: klik Muat ulang · success: halaman biasa
- empty: `/?data=data/produk-kosong.json` · error: `/?data=data/tidak-ada.json`

## Hosting gratis
GitHub Pages, Netlify, atau Cloudflare Pages.
