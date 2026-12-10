// Logika rekomendasi: murni (tanpa DOM) supaya mudah dites.
(function (root) {
  // Ubah kode cuaca WMO (Open-Meteo) + suhu menjadi kondisi sederhana.
  function kondisiDariCuaca(kodeWMO, suhuC) {
    const hujan = (kodeWMO >= 51 && kodeWMO <= 67) || (kodeWMO >= 80 && kodeWMO <= 99);
    if (hujan) return "hujan";
    if (suhuC >= 31) return "panas";
    if (suhuC <= 22) return "dingin";
    if (kodeWMO >= 2 && kodeWMO <= 48) return "mendung";
    return "cerah";
  }

  const LABEL = {
    hujan:  { judul: "Hujan",  emoji: "🌧️", pesan: "Lagi hujan, cocok yang hangat dan mengenyangkan." },
    panas:  { judul: "Panas",  emoji: "🔥", pesan: "Terik banget, yang dingin dan segar paling pas." },
    dingin: { judul: "Dingin", emoji: "🧥", pesan: "Udara sejuk, saatnya yang menghangatkan." },
    mendung:{ judul: "Mendung",emoji: "☁️", pesan: "Langit teduh, pas buat ngopi santai." },
    cerah:  { judul: "Cerah",  emoji: "☀️", pesan: "Cerah, nikmati sesuatu yang ringan dan segar." }
  };

  // Ambil 3 rekomendasi: skor cocok cuaca, lalu usahakan beda kategori.
  function rekomendasi(menu, kondisi, jumlah) {
    jumlah = jumlah || 3;
    const skor = (m) => (m.cocok.includes(kondisi) ? 2 : 0) +
      (kondisi === "panas" && m.suhu === "dingin" ? 1 : 0) +
      (kondisi === "hujan" || kondisi === "dingin" ? (m.suhu === "panas" ? 1 : -1) : 0);
    const urut = menu.slice().sort((a, b) => skor(b) - skor(a) || a.id - b.id);
    const hasil = [], kategoriTerpakai = new Set();
    for (const m of urut) {
      if (hasil.length >= jumlah) break;
      if (skor(m) > 0 && !kategoriTerpakai.has(m.kategori)) { hasil.push(m); kategoriTerpakai.add(m.kategori); }
    }
    for (const m of urut) { // isi sisa jika kategori kurang beragam
      if (hasil.length >= jumlah) break;
      if (!hasil.includes(m)) hasil.push(m);
    }
    return hasil;
  }

  const api = { kondisiDariCuaca, rekomendasi, LABEL };
  if (typeof module !== "undefined") module.exports = api; else root.Rekom = api;
})(typeof window !== "undefined" ? window : globalThis);
