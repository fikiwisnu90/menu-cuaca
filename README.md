# Menu Kedai Kopi Senja

Aplikasi web statis yang menampilkan **3 rekomendasi menu berdasarkan cuaca**.
Data menu hanyalah contoh (dummy) di `menu.js`.

- Cuaca diambil dari [Open-Meteo](https://open-meteo.com) (gratis, tanpa API key) memakai lokasi browser; jika ditolak, dipakai Jakarta.
- Bisa juga memilih cuaca manual (hujan, panas, dingin, mendung, cerah).

## Menjalankan
```bash
python3 -m http.server 8000   # lalu buka http://localhost:8000 (atau buka index.html langsung)
```
## Struktur
Semua kode (HTML, CSS, JS, dan data menu dummy) ada dalam satu file: `index.html`.
Bisa langsung dibuka dengan klik dua kali di browser, tanpa server.
