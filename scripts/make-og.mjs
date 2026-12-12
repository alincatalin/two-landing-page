import sharp from 'sharp';
await sharp('public/two-og-image.svg', { density: 144 }).resize(1200, 630).png().toFile('public/two-og-image.png');
console.log('wrote public/two-og-image.png');
