# Menu Kedai Kopi Senja

Web menu kedai kopi yang menampilkan **3 rekomendasi menu berdasarkan cuaca**, dengan **login** yang terhubung ke database Cloudflare D1.
Data menu hanyalah contoh (dummy) di `public/index.html`.

## Struktur
- `public/index.html` – aplikasi menu (hanya bisa dibuka setelah login)
- `public/login.html` – halaman masuk
- `src/worker.js` – Cloudflare Worker: `/api/login`, `/api/logout`, `/api/me`, dan penjaga akses halaman
- `src/auth.js` – hash password (PBKDF2-SHA256) dan token sesi
- `migrations/0001_init.sql` – tabel `users`, `sessions`, `login_attempts`
- `scripts/seed-user.mjs` – membuat SQL untuk menambah user (password tidak disimpan di repo)
- `wrangler.jsonc` – konfigurasi Worker + binding D1

## Keamanan
Password disimpan sebagai hash PBKDF2 dengan salt acak. Sesi memakai token acak (yang disimpan di DB hanya hash-nya) di cookie `HttpOnly; Secure; SameSite=Lax`, berlaku 7 hari. Setelah 5 kali salah dalam 15 menit, username dikunci sementara.

## Mencoba secara lokal
```bash
npm install
npx wrangler d1 migrations apply DB --local
node scripts/seed-user.mjs <username> <password> > seed.sql
npx wrangler d1 execute DB --local --file=seed.sql
npx wrangler dev
```
## Setup di Cloudflare (dilakukan manual, belum dijalankan)
```bash
# (database menu-cuaca-db sudah dibuat dan dimigrasi; langkah d1 create/migrations/seed di bawah hanya untuk akun lain)
npx wrangler d1 create menu-cuaca-db          # salin database_id ke wrangler.jsonc
npx wrangler d1 migrations apply DB --remote
node scripts/seed-user.mjs <username> <password> > seed.sql
npx wrangler d1 execute DB --remote --file=seed.sql
npx wrangler deploy
```
## Tes
```bash
npm test
```
