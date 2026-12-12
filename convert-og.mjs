import sharp from 'sharp';
import { writeFileSync } from 'fs';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <filter id="noise" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
      <feBlend in="SourceGraphic" in2="noise" mode="overlay"/>
    </filter>
    <clipPath id="eye-aperture">
      <path d="M300 315 C480 120 720 120 900 315 C720 510 480 510 300 315 Z"/>
    </clipPath>
    <linearGradient id="wine-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#941b35"/>
      <stop offset="100%" stop-color="#e0526d"/>
    </linearGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="#0b0b0b" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0b0b0b" stop-opacity="0.45"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0b0b0b"/>
  <rect width="1200" height="630" fill="#0b0b0b" filter="url(#noise)" opacity="0.06"/>
  <rect width="1200" height="630" fill="url(#vignette)"/>
  <line x1="120" y1="80" x2="1080" y2="80" stroke="rgba(148,27,53,0.25)" stroke-width="1"/>
  <line x1="120" y1="550" x2="1080" y2="550" stroke="rgba(148,27,53,0.25)" stroke-width="1"/>
  <rect x="100" y="120" width="4" height="390" fill="url(#wine-gradient)" opacity="0.6"/>
  <g stroke="#941b35" stroke-opacity="0.25" stroke-width="1.5">
    <path d="M100 110 V80 H130 M1100 80 H1070 V110 M100 520 V550 H130 M1100 550 H1070 V520"/>
  </g>
  <g font-family="'Space Grotesk', 'IBM Plex Sans', sans-serif" fill="#f7f5f0">
    <text x="180" y="175" font-family="'Doto', sans-serif" font-size="18" font-weight="700"
          letter-spacing="0.18em" text-transform="uppercase" fill="#e0526d">
      GUILHERME GARCIA
    </text>
    <text x="180" y="255" font-size="68" font-weight="700" line-height="1" letter-spacing="-0.03em">
      Data, Art &amp; Technology
    </text>
    <text x="180" y="335" font-family="'IBM Plex Sans', sans-serif" font-size="22" font-weight="400"
          line-height="1.5" width="720" fill="#c8c5bd">
      Information designer · Researcher · Visual artist
      <tspan x="180" dy="33">Translating public statistics into meaningful visual experiences</tspan>
    </text>
    <g font-family="'Doto', sans-serif" font-size="13" font-weight="700" letter-spacing="0.1em">
      <g transform="translate(180, 440)">
        <rect width="52" height="28" rx="2" fill="#941b35"/>
        <text x="26" y="19.5" text-anchor="middle" fill="#f7f5f0">01</text>
      </g>
      <text x="250" y="460" fill="#c8c5bd" letter-spacing="0.05em">Lab · Data Art &amp; Sovereign AI</text>
      <g transform="translate(180, 485)">
        <rect width="52" height="28" rx="2" fill="rgba(148,27,53,0.15)" stroke="#941b35" stroke-width="1"/>
        <text x="26" y="19.5" text-anchor="middle" fill="#941b35">02</text>
      </g>
      <text x="250" y="505" fill="#c8c5bd" letter-spacing="0.05em">Research · Evidence &amp; Education</text>
      <g transform="translate(180, 530)">
        <rect width="52" height="28" rx="2" fill="rgba(148,27,53,0.15)" stroke="#941b35" stroke-width="1"/>
        <text x="26" y="19.5" text-anchor="middle" fill="#941b35">03</text>
      </g>
      <text x="250" y="550" fill="#c8c5bd" letter-spacing="0.05em">Public Systems Dissected</text>
    </g>
    <text x="180" y="600" font-family="'IBM Plex Sans', sans-serif" font-size="16" font-weight="500"
          fill="#c8c5bd" letter-spacing="0.02em">
      garciagui.com
    </text>
  </g>
  <g transform="translate(840, 165)" clip-path="url(#eye-aperture)">
    <path d="M0 150 C180 30 420 30 600 150 C420 270 180 270 0 150 Z" fill="#f7f5f0"/>
    <path d="M-10 140 C160 40 440 40 610 140 L610 0 L-10 0 Z" fill="#0b0b0b" fill-opacity="0.08"/>
    <g transform="translate(300, 148)">
      <circle cx="0" cy="0" r="85" fill="#0b0b0b"/>
      <circle cx="0" cy="0" r="78" fill="#941b35"/>
      <circle cx="0" cy="0" r="66" stroke="#e0526d" stroke-opacity="0.85" stroke-width="4" stroke-dasharray="4.4 7.2" fill="none"/>
      <circle cx="0" cy="0" r="53" stroke="#f7f5f0" stroke-opacity="0.32" stroke-width="2.8" stroke-dasharray="3.2 6.8" fill="none"/>
      <circle cx="0" cy="0" r="37" fill="#0b0b0b"/>
      <rect x="26" y="-26" width="26" height="26" fill="#f7f5f0"/>
      <rect x="-15" y="35" width="11" height="11" fill="#e0526d"/>
    </g>
    <path d="M0 150 C180 30 420 30 600 150 C420 270 180 270 0 150 Z" stroke="#f7f5f0" stroke-width="4" fill="none"/>
  </g>
  <g fill="#e0526d" opacity="0.7">
    <circle cx="150" cy="150" r="4"/>
    <circle cx="1050" cy="140" r="4"/>
    <circle cx="140" cy="480" r="4"/>
    <circle cx="1060" cy="490" r="4"/>
    <circle cx="400" cy="100" r="3"/>
    <circle cx="800" cy="530" r="3"/>
    <circle cx="950" cy="200" r="3"/>
    <circle cx="250" cy="580" r="3"/>
  </g>
</svg>
`;

const svgBuffer = Buffer.from(svg);

// Try JPEG at different qualities
for (const quality of [85, 80, 75, 70, 65]) {
  const jpgBuffer = await sharp(svgBuffer, { density: 300 })
    .resize(1200, 630, { fit: 'fill' })
    .jpeg({ quality, mozjpeg: true, progressive: true })
    .toBuffer();
  
  const kb = (jpgBuffer.length / 1024).toFixed(1);
  console.log(`JPEG q${quality}: ${kb} KB`);
  
  if (jpgBuffer.length <= 300 * 1024) {
    writeFileSync('og-image.jpg', jpgBuffer);
    console.log(`\n✅ og-image.jpg salvo (${kb} KB) — dentro do limite!`);
    break;
  }
}

// Also try optimized PNG
const pngBuffer = await sharp(svgBuffer, { density: 300 })
  .resize(1200, 630, { fit: 'fill' })
  .png({ compressionLevel: 9, palette: true, colors: 256, dither: 1 })
  .toBuffer();

const pngKb = (pngBuffer.length / 1024).toFixed(1);
console.log(`\nPNG otimizado (256 cores): ${pngKb} KB`);

if (pngBuffer.length <= 300 * 1024) {
  writeFileSync('og-image.png', pngBuffer);
  console.log('✅ og-image.png salvo — dentro do limite!');
}