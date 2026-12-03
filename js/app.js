// js/app.js — titik masuk aplikasi
import { USAHA } from "./config.js";
import { ambilJSON } from "./api.js";
import { el } from "./utils.js";
import { muatMenu } from "./menu.js";
import "./keranjang.js";

const $ = (s) => document.querySelector(s);
document.title = `${USAHA.nama} — Pesan Online`;
$("#tagline").textContent = USAHA.tagline;
$("#tahun").textContent = new Date().getFullYear();
$("#link-ig").href = `https://instagram.com/${USAHA.instagram}`;
$("#link-ig").textContent = `@${USAHA.instagram}`;

// Status buka/tutup (WIB)
const jam = Number(new Date().toLocaleString("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Jakarta" }));
const buka = jam >= USAHA.jam.buka && jam < USAHA.jam.tutup;
const status = $("#status-buka");
status.textContent = buka
  ? `Buka sekarang · sampai ${USAHA.jam.tutup}.00`
  : `Tutup · buka ${USAHA.jam.buka}.00 WIB (pre-order tetap bisa)`;
status.classList.add(buka ? "pil-buka" : "pil-tutup");

// Uji state: ?data=data/produk-kosong.json  atau  ?data=data/tidak-ada.json
const sumber = new URLSearchParams(location.search).get("data") || "data/produk.json";
$("#btn-muat").addEventListener("click", () => muatMenu(sumber));
muatMenu(sumber);

// Testimoni (opsional — bagian disembunyikan bila gagal)
ambilJSON("data/testimoni.json")
  .then((data) => {
    $("#grid-testimoni").replaceChildren(
      ...data.map((t) => {
        const k = el("blockquote", "testi");
        k.append(el("p", "", `“${t.isi}”`), el("cite", "", `— ${t.nama}`));
        return k;
      })
    );
  })
  .catch(() => ($("#testimoni").hidden = true));
