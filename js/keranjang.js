// js/keranjang.js — state keranjang, drawer, dan checkout via WhatsApp
import { USAHA } from "./config.js";
import { el, formatRupiah, linkWA, simpan, muat, toast, tutupBilaLuar } from "./utils.js";

const KUNCI = "alpukat-kocok:keranjang";
const valid = (i) => i && typeof i.nama === "string" && Number.isFinite(i.harga) && Number.isInteger(i.qty) && i.qty > 0;
let items = (() => { const d = muat(KUNCI, []); return Array.isArray(d) ? d.filter(valid).map((i) => ({ ...i, detail: i.detail ?? "", kunci: i.kunci ?? i.nama })) : []; })();

const dlg = document.querySelector("#dlg-keranjang");
const daftar = document.querySelector("#daftar-keranjang");
const bar = document.querySelector("#bar-keranjang");
const form = document.querySelector("#form-checkout");
const info = document.querySelector("#status-checkout");
const boxAlamat = document.querySelector("#box-alamat");

const total = () => items.reduce((s, i) => s + i.harga * i.qty, 0);
const jumlah = () => items.reduce((s, i) => s + i.qty, 0);

function render() {
  simpan(KUNCI, items);
  document.querySelectorAll("[data-jumlah]").forEach((n) => (n.textContent = jumlah()));
  document.querySelector("#bar-total").textContent = formatRupiah(total());
  document.querySelector("#total-keranjang").textContent = formatRupiah(total());
  bar.hidden = items.length === 0;

  if (items.length === 0) {
    daftar.replaceChildren(el("p", "kosong", "Keranjang masih kosong. Yuk pilih minuman favoritmu 🥑"));
    return;
  }
  daftar.replaceChildren(
    ...items.map((i, idx) => {
      const baris = el("div", "item");
      const info = el("div", "item__info");
      info.append(
        el("strong", "", i.nama),
        el("small", "", i.detail),
        el("span", "item__harga", formatRupiah(i.harga * i.qty))
      );
      const stepper = el("div", "stepper");
      const kurang = el("button", "", "−");
      const tambah = el("button", "", "+");
      kurang.type = tambah.type = "button";
      kurang.ariaLabel = "Kurangi";
      tambah.ariaLabel = "Tambah";
      kurang.onclick = () => ubah(idx, -1);
      tambah.onclick = () => ubah(idx, 1);
      stepper.append(kurang, el("span", "", String(i.qty)), tambah);
      baris.append(info, stepper);
      return baris;
    })
  );
}

function ubah(idx, delta) {
  items[idx].qty += delta;
  if (items[idx].qty <= 0) items.splice(idx, 1);
  render();
}

export function tambahItem(item) {
  const ada = items.find((i) => i.kunci === item.kunci);
  if (ada) ada.qty += item.qty;
  else items.push(item);
  render();
  toast(`${item.nama} ditambahkan 🎉`);
}

export function bukaKeranjang() { info.textContent = ""; dlg.showModal(); }

document.querySelectorAll("[data-buka-keranjang]").forEach((b) => b.addEventListener("click", bukaKeranjang));
dlg.querySelector("[data-tutup]").addEventListener("click", () => dlg.close());
tutupBilaLuar(dlg);
form.metode.forEach((r) =>
  r.addEventListener("change", () => (boxAlamat.hidden = form.metode.value !== "antar"))
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const salah = [];
  if (items.length === 0) salah.push("Keranjang masih kosong.");
  if (form.nama.value.trim().length < 3) salah.push("Nama minimal 3 karakter.");
  const antar = form.metode.value === "antar";
  if (antar && form.alamat.value.trim().length < 10) salah.push("Alamat antar minimal 10 karakter.");
  if (salah.length) {
    info.textContent = salah.join(" ");
    info.className = "status status--error";
    return;
  }
  const baris = items.map(
    (i, n) => `${n + 1}. ${i.qty}x ${i.nama} (${i.detail}) = ${formatRupiah(i.harga * i.qty)}`
  );
  const pesan = [
    `Halo ${USAHA.nama}, saya mau pesan:`,
    ...baris,
    `Total: ${formatRupiah(total())} (belum termasuk ongkir)`,
    `Nama: ${form.nama.value.trim()}`,
    `Metode: ${antar ? "Antar — " + form.alamat.value.trim() : "Ambil di tempat"}`,
    form.catatan.value.trim() && `Catatan: ${form.catatan.value.trim()}`,
  ].filter(Boolean).join("\n");

  window.open(linkWA(pesan), "_blank", "noopener");
  items = [];
  render();
  form.reset();
  boxAlamat.hidden = true;
  dlg.close();
  toast("WhatsApp dibuka — tinggal tekan kirim ✅");
});

render();
