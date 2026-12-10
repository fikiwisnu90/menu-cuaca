// Data menu DUMMY Kedai Kopi Senja. Harga dalam Rupiah.
// cocok: kondisi cuaca yang cocok untuk menu ini (hujan, mendung, cerah, panas, dingin)
// suhu: "panas" (disajikan hangat) | "dingin" (disajikan es)
window.MENU = [
  { id: 1,  nama: "Kopi Senja Signature", kategori: "Kopi", suhu: "panas",  harga: 28000, emoji: "☕", deskripsi: "Espresso, susu, dan gula aren dengan sentuhan karamel.", cocok: ["hujan", "mendung", "dingin"] },
  { id: 2,  nama: "Americano Panas",      kategori: "Kopi", suhu: "panas",  harga: 22000, emoji: "☕", deskripsi: "Espresso ganda dengan air panas, bersih dan pekat.",     cocok: ["mendung", "dingin"] },
  { id: 3,  nama: "Cappuccino",           kategori: "Kopi", suhu: "panas",  harga: 27000, emoji: "☕", deskripsi: "Busa susu tebal di atas espresso yang seimbang.",        cocok: ["hujan", "mendung", "dingin"] },
  { id: 4,  nama: "Es Kopi Gula Aren",    kategori: "Kopi", suhu: "dingin", harga: 25000, emoji: "🧋", deskripsi: "Kopi susu dingin dengan gula aren asli, segar manis.",   cocok: ["cerah", "panas"] },
  { id: 5,  nama: "Cold Brew Citrus",     kategori: "Kopi", suhu: "dingin", harga: 30000, emoji: "🍊", deskripsi: "Seduh dingin 18 jam dengan irisan jeruk, ringan segar.", cocok: ["panas", "cerah"] },
  { id: 6,  nama: "Affogato",             kategori: "Kopi", suhu: "dingin", harga: 32000, emoji: "🍨", deskripsi: "Es krim vanila disiram espresso panas.",                  cocok: ["panas", "cerah"] },
  { id: 7,  nama: "Es Teh Lemon Senja",   kategori: "Non-Kopi", suhu: "dingin", harga: 18000, emoji: "🍋", deskripsi: "Teh dingin dengan lemon dan madu.",                   cocok: ["panas", "cerah"] },
  { id: 8,  nama: "Matcha Latte",         kategori: "Non-Kopi", suhu: "panas", harga: 29000, emoji: "🍵", deskripsi: "Matcha Jepang dengan susu hangat yang lembut.",       cocok: ["mendung", "dingin", "hujan"] },
  { id: 9,  nama: "Cokelat Panas",        kategori: "Non-Kopi", suhu: "panas", harga: 26000, emoji: "🍫", deskripsi: "Cokelat pekat dengan marshmallow.",                   cocok: ["hujan", "dingin"] },
  { id: 10, nama: "Wedang Jahe Susu",     kategori: "Non-Kopi", suhu: "panas", harga: 20000, emoji: "🫚", deskripsi: "Jahe merah, susu, dan sedikit kayu manis untuk menghangatkan badan.", cocok: ["hujan", "dingin"] },
  { id: 11, nama: "Es Cokelat Oreo",      kategori: "Non-Kopi", suhu: "dingin", harga: 27000, emoji: "🍪", deskripsi: "Cokelat dingin dengan remahan oreo.",                cocok: ["panas", "cerah"] },
  { id: 12, nama: "Roti Bakar Cokelat Keju", kategori: "Makanan", suhu: "panas", harga: 21000, emoji: "🍞", deskripsi: "Roti tebal bakar dengan cokelat dan keju parut.",    cocok: ["hujan", "mendung", "dingin"] },
  { id: 13, nama: "Pisang Goreng Madu",   kategori: "Makanan", suhu: "panas", harga: 19000, emoji: "🍌", deskripsi: "Pisang kepok goreng renyah dengan siraman madu.",     cocok: ["hujan", "mendung"] },
  { id: 14, nama: "Mie Goreng Senja",     kategori: "Makanan", suhu: "panas", harga: 24000, emoji: "🍜", deskripsi: "Mie goreng bumbu rempah, telur, dan acar.",           cocok: ["hujan", "mendung", "dingin"] },
  { id: 15, nama: "Croissant Almond",     kategori: "Makanan", suhu: "panas", harga: 23000, emoji: "🥐", deskripsi: "Croissant berlapis dengan isian krim almond.",        cocok: ["cerah", "mendung"] },
  { id: 16, nama: "Salad Buah Yoghurt",   kategori: "Makanan", suhu: "dingin", harga: 22000, emoji: "🥗", deskripsi: "Buah segar dengan saus yoghurt madu.",               cocok: ["panas", "cerah"] },
  { id: 17, nama: "Kentang Goreng",       kategori: "Makanan", suhu: "panas", harga: 18000, emoji: "🍟", deskripsi: "Kentang goreng renyah dengan saus sambal dan mayo.",  cocok: ["cerah", "mendung", "hujan"] },
  { id: 18, nama: "Latte Vanila",         kategori: "Kopi", suhu: "panas",  harga: 28000, emoji: "☕", deskripsi: "Espresso, susu steam, dan sirup vanila.",               cocok: ["cerah", "mendung"] }
];
