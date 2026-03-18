const sharp = require('sharp');

async function cropLogo() {
  const input = '/home/cristian/Desktop/clieni/cannigione expert/logo.png';

  // 1. Trim white margins from full logo
  await sharp(input)
    .trim({ background: { r: 250, g: 248, b: 244 }, threshold: 30 })
    .png()
    .toFile('./public/images/logo-cropped.png');

  const meta = await sharp('./public/images/logo-cropped.png').metadata();
  console.log('Cropped logo:', meta.width, 'x', meta.height);

  // 2. Create favicon — just the boat illustration (top portion)
  // Original is 1536x2752, boat is roughly in top 60%
  await sharp(input)
    .extract({ left: 100, top: 80, width: 1336, height: 1200 })
    .resize(512, 512, { fit: 'contain', background: { r: 248, g: 249, b: 251, alpha: 1 } })
    .png()
    .toFile('./public/favicon-512.png');

  await sharp('./public/favicon-512.png')
    .resize(32, 32)
    .png()
    .toFile('./public/favicon.png');

  console.log('Favicon created');
}

cropLogo().catch(console.error);
