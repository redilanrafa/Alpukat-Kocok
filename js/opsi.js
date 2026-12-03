// js/opsi.js — dialog kustomisasi minuman (ukuran, topping, gula, jumlah)
import { UKURAN, TOPPING, GULA } from "./config.js";
import { formatRupiah } from "./utils.js";
import { tambahItem } from "./keranjang.js";

const dlg = document.querySelector("#dlg-opsi");
const form = document.querySelector("#form-opsi");
const $ = (s) => dlg.querySelector(s);
let aktif = null;
let qty = 1;

const plus = (n) => (n ? ` +${formatRupiah(n)}` : "");

function hitung() {
  const u = UKURAN[Number(form.ukuran?.value ?? 0)] ?? { tambah: 0 };
  const tops = [...form.querySelectorAll("[name=topping]:checked")].map((c) => TOPPING[c.value]);
  const satuan = aktif.harga + (aktif.opsi === false ? 0 : u.tambah + tops.reduce((s, t) => s + t.harga, 0));
  $("#qty").textContent = qty;
  $("#btn-tambah").textContent = `Tambah ke keranjang · ${formatRupiah(satuan * qty)}`;
  return { u, tops, satuan };
}

export function bukaOpsi(p) {
  aktif = p;
  qty = 1;
  $("#opsi-judul").textContent = p.nama;
  $("#opsi-deskripsi").textContent = p.deskripsi ?? "";
  $("#opsi-gambar").src = p.gambar;
  $("#opsi-gambar").alt = `Foto ${p.nama}`;
  const adaOpsi = p.opsi !== false;
  $("#opsi-pilihan").hidden = !adaOpsi;
  if (adaOpsi) {
    $("#opsi-ukuran").innerHTML = UKURAN.map((u, i) =>
      `<label class="pil"><input type="radio" name="ukuran" value="${i}" ${i === 0 ? "checked" : ""}><span>${u.nama}${plus(u.tambah)}</span></label>`).join("");
    $("#opsi-topping").innerHTML = TOPPING.map((t, i) =>
      `<label class="pil"><input type="checkbox" name="topping" value="${i}"><span>${t.nama}${plus(t.harga)}</span></label>`).join("");
    $("#opsi-gula").innerHTML = GULA.map((g) => `<option>${g}</option>`).join("");
  }
  form.catatan.value = "";
  hitung();
  dlg.showModal();
}

form.addEventListener("change", () => aktif && hitung());
$("#qty-kurang").addEventListener("click", () => { qty = Math.max(1, qty - 1); hitung(); });
$("#qty-tambah").addEventListener("click", () => { qty = Math.min(20, qty + 1); hitung(); });
$("[data-tutup]").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { u, tops, satuan } = hitung();
  const rincian = aktif.opsi === false
    ? []
    : [u.nama, tops.length ? "Topping: " + tops.map((t) => t.nama).join(", ") : "Tanpa topping", "Gula: " + form.gula.value];
  if (form.catatan.value.trim()) rincian.push("Catatan: " + form.catatan.value.trim());
  tambahItem({
    kunci: [aktif.id, ...rincian].join("|"),
    nama: aktif.nama,
    detail: rincian.join(", ") || "Paket",
    harga: satuan,
    qty,
  });
  dlg.close();
});
