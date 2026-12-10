# Menu Kedai Kopi Senja

Aplikasi web statis yang menampilkan **3 rekomendasi menu berdasarkan cuaca**.
Data menu hanyalah contoh (dummy) di `menu.js`.

- Cuaca diambil dari [Open-Meteo](https://open-meteo.com) (gratis, tanpa API key) memakai lokasi browser; jika ditolak, dipakai Jakarta.
- Bisa juga memilih cuaca manual (hujan, panas, dingin, mendung, cerah).

## Menjalankan
```bash
python3 -m http.server 8000   # lalu buka http://localhost:8000
```
## Tes logika rekomendasi
```bash
node test.js
```
## Struktur
`index.html`, `style.css`, `app.js` (UI), `recommend.js` (logika), `menu.js` (data dummy), `test.js`.
