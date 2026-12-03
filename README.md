# 🥑 Alpukat Kocok — Pesan Online

Website pemesanan minuman sederhana. Pelanggan memilih menu, ukuran, topping, dan level gula, lalu pesanan otomatis dikirim ke **WhatsApp penjual**. Tidak perlu server, database, atau biaya hosting.

Review Aplikasi Demo https://redilanrafa.github.io/Alpukat-Kocok/

---

## Isi

1. [Fitur](#fitur)
2. [Cara menjalankan di komputer](#cara-menjalankan-di-komputer)
3. [Cara mengubah isi website](#cara-mengubah-isi-website)
4. [Cara pelanggan memesan](#cara-pelanggan-memesan)
5. [Cara update ke GitHub](#cara-update-ke-github)
6. [Cara menayangkan online (gratis)](#cara-menayangkan-online-gratis)
7. [Struktur folder](#struktur-folder)
8. [Pengujian](#pengujian)
9. [Masalah umum](#masalah-umum)

---

## Fitur

- **Daftar menu** dengan foto, harga, deskripsi, dan label (mis. "Best Seller", "Baru").
- **Filter kategori** dan **pencarian** (mencari di nama dan deskripsi menu).
- **Status buka/tutup** otomatis sesuai jam operasional (waktu WIB). Saat tutup, pelanggan tetap bisa pre-order.
- **Pilihan minuman**: ukuran, topping (boleh lebih dari satu), level gula, catatan, dan jumlah. Harga ikut berubah otomatis.
- **Paket** tanpa pilihan (langsung masukkan ke keranjang).
- **Keranjang belanja** yang tidak hilang walau halaman dimuat ulang (tersimpan di browser pelanggan).
- **Checkout via WhatsApp**: nama, metode (ambil di tempat atau antar), alamat, dan catatan. Pesan sudah tersusun rapi, pelanggan tinggal menekan kirim.
- **Testimoni** pelanggan (bagian ini otomatis tersembunyi kalau datanya gagal dimuat).
- **Empat kondisi tampilan** yang jelas: memuat, berhasil, kosong, dan gagal.
- Tampilan **responsif** untuk HP maupun komputer.

---

## Cara menjalankan di komputer

Website ini memakai ES Modules, jadi **tidak bisa dibuka dengan klik dua kali pada `index.html`**. Harus lewat server lokal. Pilih salah satu:

**Cara 1 — Python** (buka terminal di folder proyek):

```bash
python -m http.server 8013
```

Lalu buka `http://localhost:8013` di browser. Hentikan server dengan `Ctrl+C`.
(Di Mac/Linux, gunakan `python3` kalau `python` tidak dikenali.)

**Cara 2 — VS Code** (lebih mudah untuk pemula):

1. Pasang ekstensi **Live Server**.
2. Klik kanan `index.html`, pilih **Open with Live Server**.

---

## Cara mengubah isi website

Semua yang perlu Anda ubah ada di berkas berikut. Tidak perlu mengubah kode lain.

| Yang ingin diubah | Berkas |
|---|---|
| Nomor WhatsApp, nama usaha, tagline, Instagram, jam buka, ukuran, topping, level gula | `js/config.js` |
| Daftar menu dan harga | `data/produk.json` |
| Testimoni pelanggan | `data/testimoni.json` |
| Foto menu | folder `img/` |
| Warna website | bagian `:root` di `css/style.css` |

### 1. Nomor WhatsApp dan pengaturan usaha (`js/config.js`)

```js
export const USAHA = {
  nama: "Alpukat Kocok",
  tagline: "Creamy, segar, dikocok sampai ngangenin",
  whatsapp: "6282324788474",
  instagram: "alpukatkocok",
  jam: { buka: 10, tutup: 21 },
};
```

- **whatsapp**: pakai awalan `62`, **tanpa `+` dan tanpa `0` di depan**. Contoh: `0812-3456-7890` ditulis `6281234567890`.
- **instagram**: nama akun saja, tanpa `@`.
- **jam**: jam buka dan tutup dalam format 24 jam (WIB). `buka: 10, tutup: 21` berarti 10.00 sampai 21.00.

Di berkas yang sama ada daftar pilihan untuk minuman:

```js
export const UKURAN = [
  { nama: "Reguler 350 ml", tambah: 0 },       // tambah = biaya tambahan
  { nama: "Large 500 ml", tambah: 6000 },
];
export const TOPPING = [
  { nama: "Boba", harga: 4000 },
];
export const GULA = ["Normal", "Less sugar", "No sugar"];
```

Tambah, hapus, atau ubah barisnya sesuai kebutuhan. Harga ditulis angka saja, tanpa titik (`6000`, bukan `6.000`). Ukuran pertama otomatis menjadi pilihan awal.

### 2. Menu dan harga (`data/produk.json`)

Setiap menu ditulis seperti ini:

```json
{
  "id": 2,
  "nama": "Alpukat Kocok Cokelat",
  "kategori": "kocok",
  "harga": 20000,
  "deskripsi": "Alpukat creamy dengan siraman cokelat pekat.",
  "gambar": "img/cokelat.svg",
  "badge": "Best Seller"
}
```

| Isian | Keterangan |
|---|---|
| `id` | Nomor unik tiap menu. **Tidak boleh sama** dengan menu lain. |
| `nama` | Nama menu. |
| `kategori` | Dipakai sebagai tombol filter. Menu dengan kategori yang sama dikelompokkan otomatis. |
| `harga` | Angka saja, tanpa titik atau "Rp". |
| `deskripsi` | Penjelasan singkat. |
| `gambar` | Lokasi foto, mis. `img/cokelat.svg`. |
| `badge` | Label kecil di pojok foto. **Boleh dihapus** kalau tidak perlu. |
| `"opsi": false` | Tambahkan untuk menu **tanpa pilihan** ukuran/topping/gula (misalnya paket). |

**Hati-hati menulis JSON:** setiap menu dipisah koma, tetapi **menu terakhir tidak boleh diakhiri koma**. Gunakan tanda kutip ganda `"`, bukan `'`. Kalau menu tidak tampil setelah diubah, hampir pasti ada koma atau tanda kutip yang salah. Anda bisa memeriksanya di jsonlint.com.

### 3. Testimoni (`data/testimoni.json`)

```json
[
  { "nama": "Salsa, mahasiswi", "isi": "Creamy banget dan nggak pelit alpukat." }
]
```

Tambah baris baru dengan format yang sama. Hapus isinya (biarkan `[]`) kalau tidak ingin menampilkan testimoni.

### 4. Foto menu (`img/`)

1. Salin foto Anda ke folder `img/` (format `.jpg`, `.png`, atau `.webp`).
2. Ubah isian `gambar` di `data/produk.json` ke nama berkas yang baru, mis. `"gambar": "img/alpukat-keju.jpg"`.

Foto berukuran sekitar 640 × 480 piksel (perbandingan 4:3) paling pas. Kecilkan ukuran berkas supaya website cepat dibuka.

### 5. Warna (`css/style.css`)

Di bagian paling atas ada daftar warna:

```css
:root{ --hijau:#2f6b3a; --lime:#c8f169; --pink:#ff6fa8; ... }
```

Ganti kode warna (heksadesimal) sesuai selera.

---

## Cara pelanggan memesan

1. Buka website, pilih menu, lalu tekan **Pilih**.
2. Atur ukuran, topping, level gula, catatan, dan jumlah. Tekan **Tambah ke keranjang**.
3. Tekan tombol keranjang (🛒) atau bar hitam di bawah layar.
4. Isi **nama** (minimal 3 karakter). Pilih **Ambil di tempat** atau **Antar**. Kalau diantar, isi **alamat** (minimal 10 karakter).
5. Tekan **Pesan via WhatsApp**. WhatsApp terbuka dengan pesan yang sudah tersusun, pelanggan tinggal menekan kirim.

Contoh pesan yang diterima penjual:

```
Halo Alpukat Kocok, saya mau pesan:
1. 2x Alpukat Kocok Cokelat (Large 500 ml, Topping: Boba, Gula: Normal) = Rp60.000
Total: Rp60.000 (belum termasuk ongkir)
Nama: Budi
Metode: Ambil di tempat
```

Catatan untuk penjual: **ongkos kirim tidak dihitung di website**, dibahas lewat WhatsApp. Pesanan belum tercatat di mana pun sampai pelanggan menekan kirim di WhatsApp.

---

## Cara update ke GitHub

Kalau proyek sudah pernah di-push dan Anda hanya ingin memperbarui, jalankan di terminal dari folder proyek:

```bash
git add .
git commit -m "tulis perubahan yang dibuat"
git push
```

Kalau push ditolak (`rejected ... fetch first`), ambil dulu perubahan dari GitHub:

```bash
git pull --rebase
git push
```

Gunakan `git status` untuk melihat berkas apa saja yang berubah.

---

## Cara menayangkan online (gratis)

**GitHub Pages**
1. Push proyek ke GitHub.
2. Buka repo, lalu **Settings → Pages**.
3. Pada **Source**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1 sampai 5 menit. Alamat situs akan muncul di halaman yang sama.

Alternatif lain: **Netlify** atau **Cloudflare Pages** (hubungkan repo GitHub, tidak perlu pengaturan build).

Setiap kali Anda `git push`, situs diperbarui otomatis.

---

## Struktur folder

```
alpukat-kocok/
├── index.html          Kerangka halaman
├── css/
│   └── style.css       Tampilan dan warna
├── js/
│   ├── config.js       Pengaturan usaha (nomor WA, jam, topping, dll.)
│   ├── app.js          Titik masuk: status buka/tutup, testimoni
│   ├── menu.js         Daftar menu, filter, pencarian
│   ├── opsi.js         Jendela pilihan minuman
│   ├── keranjang.js    Keranjang dan checkout ke WhatsApp
│   ├── api.js          Pengambil data JSON
│   └── utils.js        Fungsi bantu (format Rupiah, link WA, dll.)
├── data/
│   ├── produk.json     Daftar menu
│   ├── testimoni.json  Daftar testimoni
│   └── produk-kosong.json   Data uji (kosong)
└── img/                Foto menu
```

---

## Pengujian

Empat kondisi tampilan bisa dicoba langsung:

| Kondisi | Cara mencoba |
|---|---|
| Memuat | Klik tombol **Muat ulang** di bagian menu |
| Berhasil | Buka halaman seperti biasa |
| Kosong | Buka `/?data=data/produk-kosong.json` |
| Gagal | Buka `/?data=data/tidak-ada.json` |

---

## Masalah umum

**Halaman putih atau menu tidak muncul.**
Kemungkinan dibuka lewat `file://` (klik dua kali). Jalankan lewat server lokal, lihat [Cara menjalankan di komputer](#cara-menjalankan-di-komputer). Bisa juga ada kesalahan penulisan di `produk.json` (koma atau tanda kutip).

**Muncul "Gagal memuat menu".**
Periksa koneksi internet dan pastikan lokasi berkas di folder `data/` benar. Setelah itu tekan **Muat ulang**.

**Setelah ganti nomor WhatsApp, checkout masih ke nomor lama.**
Periksa tiga hal: (1) `js/config.js` sudah berisi nomor baru, (2) perubahan sudah di-push (`git status` harus menyatakan *up to date*), (3) browser masih menyimpan berkas lama, jadi tekan **Ctrl+Shift+R** atau buka lewat jendela Incognito. Untuk GitHub Pages, tunggu beberapa menit setelah push.

**WhatsApp tidak terbuka saat menekan pesan.**
Pastikan browser tidak memblokir jendela baru (pop-up) dan format nomor sudah benar (`62...`, tanpa `+` atau `0` di depan).

**Keranjang tiba-tiba kosong.**
Keranjang disimpan di browser perangkat pelanggan. Isinya hilang kalau data browser dibersihkan atau memakai mode Incognito, dan tidak terbawa ke perangkat lain.

**Font terlihat berbeda.**
Font Poppins dimuat dari Google Fonts, jadi perlu internet. Tanpa internet, website memakai font bawaan dan tetap berfungsi.

**Push ke GitHub ditolak.**
Lihat [Cara update ke GitHub](#cara-update-ke-github).

---

Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa backend.
