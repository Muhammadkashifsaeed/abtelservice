const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '..', 'public', 'uploads');
const blogImages = [
  'The-ROI-of-a-Professional-Website.png',
  'Why-DIY-Website-Builders-Cost-You-More-in-the-Long-Run-768x512.png',
  'Man-Working-At-Laptop-768x768.png',
  'Abner Hill.png'
];

async function optimizeImage(filename) {
  const inputPath = path.join(uploadsDir, filename);
  const outputPath = path.join(uploadsDir, filename.replace('.png', '-optimized.webp'));
  
  if (!fs.existsSync(inputPath)) {
    console.log(`Not found: ${filename}`);
    return;
  }

  const stats = fs.statSync(inputPath);
  console.log(`Processing: ${filename} (${(stats.size / 1024).toFixed(1)} KB)`);

  try {
    await sharp(inputPath)
      .webp({ quality: 80, effort: 6 })
      .resize(1200, null, { withoutEnlargement: true })
      .toFile(outputPath);

    const outStats = fs.statSync(outputPath);
    console.log(`  -> ${filename.replace('.png', '-optimized.webp')} (${(outStats.size / 1024).toFixed(1)} KB) - ${((1 - outStats.size / stats.size) * 100).toFixed(1)}% smaller`);
  } catch (err) {
    console.error(`Error processing ${filename}:`, err.message);
  }
}

async function main() {
  for (const img of blogImages) {
    await optimizeImage(img);
  }
  console.log('\nDone!');
}

main();