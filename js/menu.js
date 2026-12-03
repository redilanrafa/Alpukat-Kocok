// js/menu.js — render menu: empat state + filter kategori + pencarian
import { ambilJSON } from "./api.js";
import { el, formatRupiah } from "./utils.js";
import { bukaOpsi } from "./opsi.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const filterBox = document.querySelector("#filter-kategori");
const cari = document.querySelector("#cari");
let semua = [];
let kategori = "semua";
let permintaan = 0;

function aturStatus(pesan, state) {
  statusBox.className = `status status--${state}`;
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;
}

function kartu(p) {
  const img = el("img", "kartu__gambar");
  img.src = p.gambar; img.alt = `Foto ${p.nama}`;
  img.width = 320; img.height = 240; img.loading = "lazy";
  const tombol = el("button", "btn btn--kecil", "Pilih");
  tombol.type = "button";
  tombol.addEventListener("click", () => bukaOpsi(p));

  const bawah = el("div", "kartu__bawah");
  bawah.append(el("span", "kartu__harga", formatRupiah(p.harga)), tombol);
  const box = el("article", "kartu");
  box.append(img, el("h3", "kartu__judul", p.nama), el("p", "kartu__desk", p.deskripsi ?? ""), bawah);
  if (p.badge) box.prepend(el("span", "badge", p.badge));
  return box;
}

function buatFilter() {
  filterBox.replaceChildren(
    ...["semua", ...new Set(semua.map((p) => p.kategori))].map((k) => {
      const b = el("button", "chip" + (k === kategori ? " chip--aktif" : ""), k);
      b.type = "button";
      b.onclick = () => { kategori = k; buatFilter(); tampilkan(); };
      return b;
    })
  );
}

function tampilkan() {
  const kata = cari.value.trim().toLowerCase();
  const hasil = semua.filter((p) => (kategori === "semua" || p.kategori === kategori) && `${p.nama} ${p.deskripsi ?? ""}`.toLowerCase().includes(kata));
  grid.replaceChildren(...hasil.map(kartu));
  if (hasil.length === 0) aturStatus("Menu yang kamu cari belum ada 😅", "empty");
  else aturStatus(`${hasil.length} menu siap dikocok.`, "success");
}

export async function muatMenu(url = "data/produk.json") {
  const id = ++permintaan;
  aturStatus("Lagi ngocok menu…", "loading");
  semua = []; grid.replaceChildren(); filterBox.replaceChildren();
  try {
    const data = await ambilJSON(url);
    if (id !== permintaan) return; // ada permintaan yang lebih baru
    if (!Array.isArray(data) || data.length === 0) {
      semua = []; filterBox.replaceChildren();
      return aturStatus("Menu belum tersedia, balik lagi nanti ya.", "empty");
    }
    semua = data; kategori = "semua";
    buatFilter(); tampilkan();
  } catch (g) {
    if (id !== permintaan) return;
    aturStatus(`Gagal memuat menu: ${g.message}. Periksa koneksi lalu coba lagi.`, "error");
  }
}
cari.addEventListener("input", () => semua.length && tampilkan());
