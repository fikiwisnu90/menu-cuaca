const assert = require("assert");
global.window = {}; require("./menu.js");
const { kondisiDariCuaca, rekomendasi } = require("./recommend.js");
const MENU = window.MENU;
assert.equal(kondisiDariCuaca(61, 25), "hujan");
assert.equal(kondisiDariCuaca(0, 34), "panas");
assert.equal(kondisiDariCuaca(0, 20), "dingin");
assert.equal(kondisiDariCuaca(3, 27), "mendung");
assert.equal(kondisiDariCuaca(0, 28), "cerah");
for (const k of ["hujan","panas","dingin","mendung","cerah"]) {
  const r = rekomendasi(MENU, k, 3);
  assert.equal(r.length, 3); assert.equal(new Set(r.map(x => x.id)).size, 3);
  console.log(k.padEnd(8), r.map(x => x.nama).join(" | "));
}
assert(rekomendasi(MENU, "panas").some(m => m.suhu === "dingin"));
assert(rekomendasi(MENU, "hujan").every(m => m.suhu === "panas"));
console.log("OK");
