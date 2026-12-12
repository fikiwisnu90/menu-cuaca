// Membuat SQL untuk menambah/mengubah user. Password tidak disimpan di repo, hanya hash-nya.
// Pakai: node scripts/seed-user.mjs <username> <password> > seed.sql
import { hashPassword } from "../src/auth.js";
const [username, password] = process.argv.slice(2);
if (!username || !password) { console.error("Pakai: node scripts/seed-user.mjs <username> <password>"); process.exit(1); }
const hash = await hashPassword(password);
const q = (s) => `'${s.replace(/'/g, "''")}'`;
console.log(`INSERT INTO users (username, password_hash) VALUES (${q(username.toLowerCase())}, ${q(hash)})
ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash;`);
