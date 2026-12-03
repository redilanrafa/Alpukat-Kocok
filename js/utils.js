// js/utils.js — utilitas lintas modul
import { USAHA } from "./config.js";

export const formatRupiah = (n) => "Rp" + n.toLocaleString("id-ID");
export const linkWA = (teks) => `https://wa.me/${USAHA.whatsapp}?text=${encodeURIComponent(teks)}`;

export function el(tag, className, teks = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (teks) node.textContent = teks;
  return node;
}

export function simpan(kunci, nilai) {
  try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch { /* abaikan */ }
}
export function muat(kunci, awal) {
  try { return JSON.parse(localStorage.getItem(kunci)) ?? awal; } catch { return awal; }
}

let timer;
export function toast(teks) {
  const t = document.querySelector("#toast");
  t.textContent = teks;
  t.classList.add("toast--tampil");
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove("toast--tampil"), 2000);
}

// Tutup hanya bila klik benar-benar di backdrop (bukan di padding dialog)
export function tutupBilaLuar(dlg) {
  dlg.addEventListener("click", (e) => {
    const r = dlg.getBoundingClientRect();
    const di = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!di) dlg.close();
  });
}
