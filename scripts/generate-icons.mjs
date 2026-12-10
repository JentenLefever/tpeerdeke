import sharp from 'sharp';
import { readFileSync } from 'fs';

// Generate apple-touch-icon (180x180)
const faviconSvg = readFileSync('public/favicon.svg');
await sharp(faviconSvg)
  .resize(180, 180)
  .png()
  .toFile('public/apple-touch-icon.png');

console.log('✓ apple-touch-icon.png created (180x180)');

// Generate og.jpg (1200x630) with logo and background
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#24352A"/>
  <g transform="translate(600, 250)">
    <g transform="scale(3.5)" fill="#D4A03A" stroke="#D4A03A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-35,-25 L-35,25 M-35,-25 Q-10,-25 -10,0 Q-10,25 -35,25" fill="none"/>
      <path d="M10,-25 L10,25 M10,0 L40,0 M40,-25 L40,25" fill="none"/>
    </g>
  </g>
  <text x="600" y="480" font-family="Georgia, serif" font-size="52" fill="#F5EDDC" text-anchor="middle" font-weight="600">EETCAFÉ DEN HERTOG</text>
  <text x="600" y="540" font-family="Arial, sans-serif" font-size="28" fill="#9CB08F" text-anchor="middle">Lenestraat 27 · 8970 Poperinge</text>
</svg>`;

await sharp(Buffer.from(ogSvg))
  .jpeg({ quality: 90 })
  .toFile('public/og.jpg');

console.log('✓ og.jpg created (1200x630)');
