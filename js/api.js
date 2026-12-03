// js/api.js — pembungkus Fetch API dengan pemeriksaan respons
export async function ambilJSON(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(`HTTP ${r.status} ${r.statusText}`.trim());
  if (!(r.headers.get("content-type") || "").includes("json"))
    throw new Error("Respons bukan JSON — periksa path berkas");
  return r.json();
}
