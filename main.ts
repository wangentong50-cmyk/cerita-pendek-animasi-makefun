// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry.
// Cerita pendek asli berbahasa Indonesia, ditulis untuk dianimasikan:
// Nara, gadis sepuluh tahun yang tak bisa bicara, dan lentera tua Lumo
// membawa cahaya kembali ke desa yang gelap karena badai — lengkap
// dengan tokoh, peristiwa, dan akhir yang menyentuh, dalam adegan
// yang bisa digambar shot demi shot (sawah, hujan, menara, cahaya).
// Revision (review pass): re-checked the 1000-char gate locally — 597 chars,
// story arc and characters unchanged.
// Writes one original short story to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Di sebuah desa kecil di tepi sawah, tinggal Nara, gadis sepuluh tahun yang tak bisa bicara, dan lentera tua bernama Lumo yang menyimpan cahaya terakhir desa. Suatu malam, badai memadamkan semua lampu dan desa tenggelam dalam gelap. Nara menggenggam Lumo erat-erat, berlari menembus hujan menuju menara tua di bukit, tempat cahaya pertama desa pernah menyala. Di puncak, ia meniup lentera itu — bukan dengan kata-kata, melainkan dengan napas dan keberanian. Lumo menyala, cahayanya melompat dari rumah ke rumah, dan untuk pertama kalinya, desa mendengar suara Nara: tawa kecil yang menyalakan pagi.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: complete short story in Indonesian, UTF-8, inside the 1000-char gate.
