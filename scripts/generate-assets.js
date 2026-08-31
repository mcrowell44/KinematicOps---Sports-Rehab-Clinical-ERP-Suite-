import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';

const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 1. Vector Favicon SVG (Glowing K Logo on Circuit Grid)
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Background Gradient -->
    <radialGradient id="bgGlow" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#0e1e38" />
      <stop offset="60%" stop-color="#060b17" />
      <stop offset="100%" stop-color="#020409" />
    </radialGradient>

    <!-- Glowing Cyan/Blue Gradients for K Letter -->
    <linearGradient id="kStemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="40%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#0284c7" />
    </linearGradient>

    <linearGradient id="kUpperGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7" />
      <stop offset="50%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#7dd3fc" />
    </linearGradient>

    <linearGradient id="kLowerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0369a1" />
      <stop offset="50%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#38bdf8" />
    </linearGradient>

    <!-- Circuit Line Gradient -->
    <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.4" />
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.1" />
    </linearGradient>

    <!-- Glow Filter -->
    <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur1" />
      <feGaussianBlur stdDeviation="16" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="coreGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="512" height="512" rx="110" fill="url(#bgGlow)" />
  <rect width="512" height="512" rx="110" fill="none" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="4" />

  <!-- Circuit Grid Lines -->
  <g stroke="#0284c7" stroke-opacity="0.3" stroke-width="2" fill="none">
    <path d="M 40 120 L 140 120 L 180 160 L 180 230" />
    <path d="M 40 380 L 140 380 L 180 340 L 180 280" />
    <path d="M 470 120 L 370 120 L 330 160 L 330 220" />
    <path d="M 470 380 L 370 380 L 330 340 L 330 290" />
    <path d="M 120 40 L 120 100 L 160 140" />
    <path d="M 390 40 L 390 100 L 350 140" />
    <path d="M 120 470 L 120 410 L 160 370" />
    <path d="M 390 470 L 390 410 L 350 370" />

    <!-- Trace lines -->
    <path d="M 70 200 L 110 200 L 130 220 L 130 290" />
    <path d="M 440 200 L 400 200 L 380 220 L 380 290" />
  </g>

  <!-- Glowing Nodes / Dots -->
  <g fill="#38bdf8">
    <circle cx="140" cy="120" r="3.5" opacity="0.8" />
    <circle cx="370" cy="120" r="3.5" opacity="0.8" />
    <circle cx="140" cy="380" r="3.5" opacity="0.8" />
    <circle cx="370" cy="380" r="3.5" opacity="0.8" />
    <circle cx="110" cy="200" r="3" opacity="0.7" />
    <circle cx="400" cy="200" r="3" opacity="0.7" />
    <circle cx="160" cy="140" r="3" opacity="0.6" />
    <circle cx="350" cy="140" r="3" opacity="0.6" />
    <circle cx="60" cy="256" r="4" opacity="0.7" />
    <circle cx="452" cy="256" r="4" opacity="0.7" />
  </g>

  <!-- Ambient Glow Behind K -->
  <circle cx="256" cy="256" r="140" fill="#0284c7" opacity="0.25" filter="url(#neonGlow)" />

  <!-- Futuristic K Logo Geometry -->
  <g filter="url(#neonGlow)">
    <!-- Vertical Left Pillar -->
    <polygon points="145,105 205,105 205,407 145,407" fill="url(#kStemGrad)" />
    
    <!-- Top-Right Diagonal Blade -->
    <polygon points="215,245 315,105 385,105 275,255" fill="url(#kUpperGrad)" />

    <!-- Bottom-Right Diagonal Wing Blade -->
    <polygon points="245,225 385,407 315,407 195,260" fill="url(#kLowerGrad)" />

    <!-- High-Tech Inner Facet Accents -->
    <polygon points="155,115 195,115 195,397 155,397" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.6" />
    <polygon points="228,240 318,115 372,115 272,250" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.7" />
    <polygon points="252,235 372,397 320,397 210,265" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.6" />
  </g>

  <!-- Sparkle Accent in bottom right -->
  <path d="M 430 430 Q 430 420 440 420 Q 430 420 430 410 Q 430 420 420 420 Q 430 420 430 430" fill="#bae6fd" opacity="0.85" />
</svg>`;

// 2. Open Graph / Social Media Preview Banner (1200 x 630 px)
const ogBannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <!-- Background Gradient -->
    <radialGradient id="ogBg" cx="35%" cy="50%" r="75%">
      <stop offset="0%" stop-color="#0d1b33" />
      <stop offset="50%" stop-color="#050a14" />
      <stop offset="100%" stop-color="#020408" />
    </radialGradient>

    <linearGradient id="kStemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="40%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#0284c7" />
    </linearGradient>

    <linearGradient id="kUpperGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7" />
      <stop offset="50%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#7dd3fc" />
    </linearGradient>

    <linearGradient id="kLowerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0369a1" />
      <stop offset="50%" stop-color="#0ea5e9" />
      <stop offset="100%" stop-color="#38bdf8" />
    </linearGradient>

    <!-- Glow Filter -->
    <filter id="ogGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#ogBg)" />

  <!-- High-Tech Circuit Overlay Grid -->
  <g stroke="#0284c7" stroke-opacity="0.22" stroke-width="2" fill="none">
    <path d="M 0 100 L 250 100 L 320 170 L 450 170" />
    <path d="M 0 260 L 180 260 L 220 300 L 220 460 L 350 460" />
    <path d="M 0 520 L 300 520 L 360 460 L 500 460" />
    
    <path d="M 1200 120 L 950 120 L 900 170 L 750 170" />
    <path d="M 1200 320 L 1050 320 L 1000 270 L 850 270" />
    <path d="M 1200 500 L 980 500 L 920 440 L 780 440" />

    <path d="M 220 0 L 220 90 L 280 150" />
    <path d="M 480 0 L 480 120 L 530 170" />
    <path d="M 980 0 L 980 110 L 920 170" />
    <path d="M 680 630 L 680 540 L 740 480" />
  </g>

  <!-- Glowing Nodes -->
  <g fill="#38bdf8">
    <circle cx="250" cy="100" r="4" opacity="0.8" />
    <circle cx="320" cy="170" r="4" opacity="0.8" />
    <circle cx="180" cy="260" r="4" opacity="0.7" />
    <circle cx="360" cy="460" r="4" opacity="0.7" />
    <circle cx="950" cy="120" r="4" opacity="0.8" />
    <circle cx="900" cy="170" r="4" opacity="0.8" />
    <circle cx="1000" cy="270" r="4" opacity="0.7" />
    <circle cx="980" cy="500" r="4" opacity="0.7" />
    <circle cx="740" cy="480" r="4" opacity="0.6" />
  </g>

  <!-- Ambient Light Burst behind Left Graphic -->
  <circle cx="270" cy="315" r="220" fill="#0284c7" opacity="0.18" filter="url(#ogGlow)" />
  <circle cx="270" cy="315" r="90" fill="#38bdf8" opacity="0.12" filter="url(#ogGlow)" />

  <!-- Left Side: Iconic Futuristic K Logo from Uploaded Image -->
  <g transform="translate(130, 130) scale(0.65)" filter="url(#ogGlow)">
    <!-- Vertical Left Pillar -->
    <polygon points="145,105 205,105 205,407 145,407" fill="url(#kStemGrad)" />
    
    <!-- Top-Right Diagonal Blade -->
    <polygon points="215,245 315,105 385,105 275,255" fill="url(#kUpperGrad)" />

    <!-- Bottom-Right Diagonal Wing Blade -->
    <polygon points="245,225 385,407 315,407 195,260" fill="url(#kLowerGrad)" />

    <!-- Crisp highlights -->
    <polygon points="155,115 195,115 195,397 155,397" fill="none" stroke="#e0f2fe" stroke-width="2" opacity="0.7" />
    <polygon points="228,240 318,115 372,115 272,250" fill="none" stroke="#e0f2fe" stroke-width="2" opacity="0.8" />
    <polygon points="252,235 372,397 320,397 210,265" fill="none" stroke="#e0f2fe" stroke-width="2" opacity="0.7" />
  </g>

  <!-- Vertical Divider with Tech Accents -->
  <line x1="490" y1="130" x2="490" y2="500" stroke="#0ea5e9" stroke-opacity="0.3" stroke-width="2" stroke-dasharray="8 6" />
  <circle cx="490" cy="315" r="5" fill="#38bdf8" filter="url(#subtleGlow)" />

  <!-- Right Side: Brand & Product Typography -->
  <!-- Microsoft Partner Pill -->
  <g transform="translate(540, 130)">
    <rect width="320" height="34" rx="17" fill="#0c1d38" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1.5" />
    <circle cx="22" cy="17" r="4" fill="#38bdf8" filter="url(#subtleGlow)" />
    <text x="36" y="22" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#38bdf8" letter-spacing="1">OFFICIAL MICROSOFT PARTNER</text>
  </g>

  <!-- Main Headline Title -->
  <text x="540" y="220" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="46" font-weight="900" fill="#ffffff" letter-spacing="1">
    KINEMATIC<tspan fill="#38bdf8">OPS</tspan>
  </text>

  <!-- Powered by Subtitle -->
  <text x="540" y="260" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#34d399" letter-spacing="0.5">
    Powered by zapAI.io &amp; Microsoft Dynamics 365
  </text>

  <!-- Value Proposition Description -->
  <text x="540" y="315" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="19" font-weight="500" fill="#94a3b8">
    Sports Rehabilitation ERP &amp; Ambient Voice Scribing Suite
  </text>
  <text x="540" y="348" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="400" fill="#64748b">
    Eliminate 2.5 hours of daily PT charting with hands-free clinical capture
  </text>
  <text x="540" y="374" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="400" fill="#64748b">
    and automated CPT billing flows into Microsoft Dataverse.
  </text>

  <!-- Feature Pills -->
  <g transform="translate(540, 425)">
    <!-- Tag 1 -->
    <rect x="0" y="0" width="165" height="34" rx="8" fill="#081426" stroke="#0284c7" stroke-opacity="0.4" />
    <text x="14" y="21" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#7dd3fc">✓ Ambient Voice NLP</text>

    <!-- Tag 2 -->
    <rect x="180" y="0" width="165" height="34" rx="8" fill="#081426" stroke="#0284c7" stroke-opacity="0.4" />
    <text x="194" y="21" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#7dd3fc">✓ Dynamics 365 Sync</text>

    <!-- Tag 3 -->
    <rect x="360" y="0" width="170" height="34" rx="8" fill="#081426" stroke="#0284c7" stroke-opacity="0.4" />
    <text x="374" y="21" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="600" fill="#7dd3fc">✓ Patient-to-Pitch RTP</text>
  </g>

  <!-- Bottom Accent Line -->
  <rect x="0" y="624" width="1200" height="6" fill="url(#kUpperGrad)" />
</svg>`;

// Write SVGs
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(publicDir, 'og-image.svg'), ogBannerSvg, 'utf8');

// Render PNGs with Resvg
console.log('Rendering high-res PNG assets...');

// 1. Favicon PNG (64x64)
const resvgFavicon = new Resvg(faviconSvg, { fitTo: { mode: 'width', value: 64 } });
const faviconPng = resvgFavicon.render().asPng();
fs.writeFileSync(path.join(publicDir, 'favicon.png'), faviconPng);
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), faviconPng);

// 2. Apple Touch Icon (180x180)
const resvgTouch = new Resvg(faviconSvg, { fitTo: { mode: 'width', value: 180 } });
const touchPng = resvgTouch.render().asPng();
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), touchPng);

// 3. Web App Icons (192 & 512)
const resvg192 = new Resvg(faviconSvg, { fitTo: { mode: 'width', value: 192 } });
fs.writeFileSync(path.join(publicDir, 'icon-192.png'), resvg192.render().asPng());

const resvg512 = new Resvg(faviconSvg, { fitTo: { mode: 'width', value: 512 } });
fs.writeFileSync(path.join(publicDir, 'icon-512.png'), resvg512.render().asPng());

// 4. Open Graph Image (1200x630 - 1.91:1 standard landscape)
const resvgOg = new Resvg(ogBannerSvg, { fitTo: { mode: 'width', value: 1200 } });
const ogPng = resvgOg.render().asPng();
fs.writeFileSync(path.join(publicDir, 'og-image.png'), ogPng);
fs.writeFileSync(path.join(publicDir, 'twitter-image.png'), ogPng);

// 5. Square Open Graph Image (800x800 - 1:1 square for WhatsApp, Telegram, Mobile feed fallbacks)
const resvgSquare = new Resvg(faviconSvg, { fitTo: { mode: 'width', value: 800 } });
const squarePng = resvgSquare.render().asPng();
fs.writeFileSync(path.join(publicDir, 'og-square.png'), squarePng);

console.log('All image assets created successfully in public/ directory!');
