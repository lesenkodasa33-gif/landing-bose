import sharp from 'sharp';
import { readdirSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const input = 'src/assets/images-src';
const output = 'src/assets/images';

const sets = {
  hero: [720, 1440],
  banner: [720, 1440],
  product: [392, 784],
  wide: [392, 784],
  narrow: [184, 368],
};
const kind = (name) => (/-(wide|narrow)$/.test(name) ? name.split('-').pop() : name.split('-')[0]);
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const file of readdirSync(input)) {
  const { name, ext } = path.parse(file);
  if (!/^\.(png|jpe?g)$/i.test(ext)) continue;

  const widths = sets[kind(name)];
  if (!widths) {
    console.warn(`Пропущено ${file}: невідомий префікс`);
    continue;
  }

  for (const w of widths) {
    const img = sharp(path.join(input, file)).resize({ width: w, withoutEnlargement: true });

    await img.clone().avif({ quality: 50 }).toFile(`${output}/${name}-${w}.avif`);
    await img.clone().webp({ quality: 75 }).toFile(`${output}/${name}-${w}.webp`);
    await img
      .clone()
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 80 })
      .toFile(`${output}/${name}-${w}.jpg`);
  }
  console.log(`Готово: ${file}`);
}
