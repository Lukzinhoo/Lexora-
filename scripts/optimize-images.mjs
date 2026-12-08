import sharp from "sharp";
import fs from "node:fs/promises";

const images = [
  {
    input: "public/images/backgrounds/hero-lawyer.jpg",
    width: 1920,
    quality: 88,
  },
  {
    input: "public/images/office/about-office.jpg",
    width: 1400,
    quality: 85,
  },
  {
    input: "public/images/team/lawyer-01.jpg",
    width: 900,
    quality: 88,
  },
  {
    input: "public/images/team/lawyer-02.jpg",
    width: 900,
    quality: 88,
  },
  {
    input: "public/images/team/lawyer-03.jpg",
    width: 900,
    quality: 88,
  },
];

let totalBefore = 0;
let totalAfter = 0;

console.log("\n========================================");
console.log("     LEXORA - OTIMIZACAO DE IMAGENS");
console.log("========================================\n");

for (const image of images) {
  const output = image.input.replace(/\.jpg$/i, ".webp");

  const before = (await fs.stat(image.input)).size;

  await sharp(image.input)
    .rotate()
    .resize({
      width: image.width,
      withoutEnlargement: true,
    })
    .webp({
      quality: image.quality,
      effort: 6,
    })
    .toFile(output);

  const after = (await fs.stat(output)).size;
  const reduction = (1 - after / before) * 100;

  totalBefore += before;
  totalAfter += after;

  console.log(`[OK] ${output}`);
  console.log(`Original: ${(before / 1024).toFixed(2)} KB`);
  console.log(`Otimizada: ${(after / 1024).toFixed(2)} KB`);
  console.log(`Reducao: ${reduction.toFixed(2)}%\n`);
}

console.log("========================================");
console.log("           RESULTADO FINAL");
console.log("========================================");

console.log(
  `Antes: ${(totalBefore / 1024 / 1024).toFixed(2)} MB`
);

console.log(
  `Depois: ${(totalAfter / 1024 / 1024).toFixed(2)} MB`
);

console.log(
  `Reducao total: ${(
    (1 - totalAfter / totalBefore) * 100
  ).toFixed(2)}%`
);

console.log("\n[OK] Imagens originais preservadas.");
