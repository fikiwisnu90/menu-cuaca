const $ = (s) => document.querySelector(s);
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const KOTA_DEFAULT = { nama: "Jakarta", lat: -6.2, lon: 106.82 };

function tampilkan(kondisi, info) {
  const L = Rekom.LABEL[kondisi];
  $("#cuaca").innerHTML = `<span class="emoji">${L.emoji}</span>
    <div><strong>${L.judul}</strong>${info ? ` · ${info}` : ""}<br><small>${L.pesan}</small></div>`;
  $("#rekomendasi").innerHTML = Rekom.rekomendasi(MENU, kondisi, 3).map((m, i) => `
    <article class="kartu">
      <div class="no">#${i + 1}</div>
      <div class="emoji besar">${m.emoji}</div>
      <h3>${m.nama}</h3>
      <p>${m.deskripsi}</p>
      <div class="meta"><span class="tag">${m.kategori}</span><span class="tag">${m.suhu === "dingin" ? "❄️ Dingin" : "♨️ Hangat"}</span></div>
      <div class="harga">${rupiah(m.harga)}</div>
    </article>`).join("");
  document.querySelectorAll("#manual button").forEach((b) => b.classList.toggle("aktif", b.dataset.k === kondisi));
}

function renderMenuLengkap() {
  const per = {};
  MENU.forEach((m) => (per[m.kategori] ||= []).push(m));
  $("#semua").innerHTML = Object.entries(per).map(([k, items]) => `
    <h3>${k}</h3><ul>${items.map((m) => `<li><span>${m.emoji} ${m.nama}</span><b>${rupiah(m.harga)}</b></li>`).join("")}</ul>`).join("");
}

async function ambilCuaca(lat, lon, nama) {
  $("#cuaca").textContent = "Memeriksa cuaca…";
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`);
    if (!r.ok) throw new Error(r.status);
    const c = (await r.json()).current;
    tampilkan(Rekom.kondisiDariCuaca(c.weather_code, c.temperature_2m), `${Math.round(c.temperature_2m)}°C di ${nama}`);
  } catch (e) {
    $("#cuaca").innerHTML = "Gagal mengambil cuaca. Pilih kondisi cuaca secara manual di bawah.";
    tampilkan("mendung");
  }
}

function deteksiLokasi() {
  if (!navigator.geolocation) return ambilCuaca(KOTA_DEFAULT.lat, KOTA_DEFAULT.lon, KOTA_DEFAULT.nama);
  navigator.geolocation.getCurrentPosition(
    (p) => ambilCuaca(p.coords.latitude, p.coords.longitude, "lokasimu"),
    () => ambilCuaca(KOTA_DEFAULT.lat, KOTA_DEFAULT.lon, KOTA_DEFAULT.nama),
    { timeout: 8000 });
}

$("#manual").innerHTML = Object.entries(Rekom.LABEL).map(([k, v]) => `<button data-k="${k}">${v.emoji} ${v.judul}</button>`).join("");
$("#manual").addEventListener("click", (e) => { const k = e.target.dataset.k; if (k) tampilkan(k, "pilihan manual"); });
$("#lokasi").addEventListener("click", deteksiLokasi);
renderMenuLengkap();
deteksiLokasi();
