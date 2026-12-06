// Painted scenes for The Last Light of Gull Rock.
//
// Each scene is a hand-drawn inline SVG (no downloaded art) plus the list
// of hotspots that sit on top of it. Hotspot coordinates are percentages of
// the 16:9 stage, so the layout holds at any width. A hotspot answers with
// one verb — talk, take, look, go, or use — and the engine decides what
// actually happens from the story state.

export const WREN_SVG = `
<svg viewBox="0 0 74 132" role="img" aria-label="Wren, the young keeper">
  <defs>
    <linearGradient id="cloakGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2f6f6a"/>
      <stop offset="1" stop-color="#173f3c"/>
    </linearGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#f2b544" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="58" cy="72" r="26" fill="url(#lampGlow)"/>
  <path d="M37 8 C24 8 20 22 20 34 C20 44 16 52 12 66 L10 96 C9 108 14 114 20 114 L54 114 C60 114 65 108 64 96 L62 66 C58 52 54 44 54 34 C54 22 50 8 37 8 Z" fill="url(#cloakGrad)" stroke="#0f2a28" stroke-width="2"/>
  <path d="M37 8 C28 8 24 16 24 24 L50 24 C50 16 46 8 37 8 Z" fill="#173f3c"/>
  <circle cx="37" cy="30" r="9" fill="#e8c39a"/>
  <path d="M28 28 C28 18 32 12 37 12 C42 12 46 18 46 28 L44 30 C40 24 34 24 30 30 Z" fill="#3a2a1c"/>
  <circle cx="34" cy="30" r="1.4" fill="#1c1410"/>
  <circle cx="40" cy="30" r="1.4" fill="#1c1410"/>
  <path d="M35 35 Q37 37 39 35" stroke="#8a5a3a" stroke-width="1.2" fill="none"/>
  <path d="M54 62 C60 66 62 72 60 80" stroke="#e8c39a" stroke-width="4" stroke-linecap="round" fill="none"/>
  <rect x="56" y="76" width="10" height="14" rx="3" fill="#3a2a1c" stroke="#f2b544" stroke-width="1.5"/>
  <rect x="58" y="79" width="6" height="8" rx="1" fill="#ffd97a"/>
  <path d="M16 96 L12 122" stroke="#0f2a28" stroke-width="5" stroke-linecap="round"/>
  <path d="M58 96 L62 122" stroke="#0f2a28" stroke-width="5" stroke-linecap="round"/>
  <path d="M20 58 C14 62 12 70 14 78" stroke="#173f3c" stroke-width="4" stroke-linecap="round" fill="none"/>
</svg>`;

// The old keeper, Anselm, standing by the lighthouse door.
export const ANSELM_SVG = `
<svg viewBox="0 0 90 150" role="img" aria-label="Anselm, the old keeper">
  <defs>
    <linearGradient id="coatGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a6068"/>
      <stop offset="1" stop-color="#2c3138"/>
    </linearGradient>
  </defs>
  <path d="M45 6 C30 6 24 20 24 34 C24 46 20 54 15 70 L12 112 C11 126 17 132 24 132 L66 132 C73 132 79 126 78 112 L75 70 C70 54 66 46 66 34 C66 20 60 6 45 6 Z" fill="url(#coatGrad)" stroke="#171b20" stroke-width="2"/>
  <circle cx="45" cy="32" r="11" fill="#d9b48f"/>
  <path d="M34 30 C34 18 38 10 45 10 C52 10 56 18 56 30 L54 33 C50 26 40 26 36 33 Z" fill="#e8e4da"/>
  <path d="M36 38 C36 52 40 62 45 62 C50 62 54 52 54 38 L50 40 C48 50 42 50 40 40 Z" fill="#f2efe8"/>
  <circle cx="41" cy="32" r="1.5" fill="#1c1410"/>
  <circle cx="49" cy="32" r="1.5" fill="#1c1410"/>
  <path d="M43 37 Q45 39 47 37" stroke="#8a5a3a" stroke-width="1.3" fill="none"/>
  <path d="M20 60 C14 66 12 76 14 86" stroke="#2c3138" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M70 60 C76 66 78 76 76 86" stroke="#2c3138" stroke-width="5" stroke-linecap="round" fill="none"/>
  <rect x="72" y="80" width="6" height="34" rx="3" fill="#6b4a2a"/>
  <circle cx="75" cy="78" r="5" fill="#8a6a3a"/>
  <path d="M22 112 L18 142" stroke="#171b20" stroke-width="6" stroke-linecap="round"/>
  <path d="M68 112 L72 142" stroke="#171b20" stroke-width="6" stroke-linecap="round"/>
</svg>`;

// Small item icons for the inventory strip (inline SVG, drawn here).
export const ITEM_ICONS = {
  key: `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="#f2b544" stroke-width="3"/><path d="M16 16 L28 28 M24 24 L28 20 M20 20 L24 16" stroke="#f2b544" stroke-width="3" stroke-linecap="round"/></svg>`,
  oil: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 14 L14 6 L20 14 L24 14 L24 26 L8 26 Z" fill="#8a6a3a" stroke="#f2b544" stroke-width="1.5"/><rect x="13" y="4" width="8" height="4" rx="1" fill="#5a4630"/><path d="M12 18 h8 M12 22 h8" stroke="#ffd97a" stroke-width="1.5"/></svg>`,
  flint: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 22 L14 8 L26 12 L22 24 Z" fill="#7a828c" stroke="#c9d2da" stroke-width="1.5"/><path d="M12 12 L18 20 M16 10 L22 18" stroke="#e8eef2" stroke-width="1.2"/></svg>`,
  note: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="4" width="18" height="24" rx="2" fill="#f4ead8" stroke="#8a7a5a" stroke-width="1.5"/><path d="M11 11 h10 M11 16 h10 M11 21 h6" stroke="#5a4a30" stroke-width="1.5"/></svg>`,
};

const CLIFF_SVG = `
<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c3e55"/><stop offset="0.55" stop-color="#7a5a6e"/>
      <stop offset="0.8" stop-color="#e07856"/><stop offset="1" stop-color="#f2b544"/>
    </linearGradient>
    <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a5a74"/><stop offset="1" stop-color="#1d3348"/>
    </linearGradient>
    <linearGradient id="rockGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5a52"/><stop offset="1" stop-color="#2e2e2a"/>
    </linearGradient>
    <linearGradient id="towerGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f4ead8"/><stop offset="0.5" stop-color="#e8dcc0"/>
      <stop offset="1" stop-color="#c9bda3"/>
    </linearGradient>
    <radialGradient id="lampDark" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#3a4a5c"/><stop offset="1" stop-color="#141c26"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#duskSky)"/>
  <circle cx="1080" cy="150" r="46" fill="#ffd97a" opacity="0.9"/>
  <circle cx="1080" cy="150" r="70" fill="#ffd97a" opacity="0.18"/>
  <path d="M0 470 Q320 440 640 460 T1280 450 L1280 720 L0 720 Z" fill="url(#seaGrad)"/>
  <path d="M0 480 Q160 468 300 482 T640 478 T980 484 T1280 476" stroke="#8fb2cc" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M120 520 Q260 510 380 522 T700 518" stroke="#8fb2cc" stroke-width="2" fill="none" opacity="0.35"/>
  <path d="M900 540 l26 -8 l20 14 l-14 10 Z" fill="#e8e4da" opacity="0.9"/>
  <path d="M0 560 Q200 520 420 560 T900 600 T1280 580 L1280 720 L0 720 Z" fill="url(#rockGrad)"/>
  <path d="M60 640 Q300 600 520 640 T1100 660" stroke="#7a7a70" stroke-width="2" fill="none" opacity="0.5"/>
  <path d="M520 720 L600 600 L680 600 L760 720 Z" fill="#6b5a44"/>
  <path d="M540 700 L610 610 L670 610 L740 700" stroke="#8a7a5a" stroke-width="2" fill="none" opacity="0.6"/>
  <ellipse cx="640" cy="606" rx="130" ry="14" fill="#4a4030"/>
  <!-- lighthouse -->
  <g>
    <rect x="880" y="180" width="120" height="380" fill="url(#towerGrad)" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M880 260 h120 M880 340 h120 M880 420 h120" stroke="#b0413e" stroke-width="26" opacity="0.85"/>
    <rect x="868" y="540" width="144" height="20" fill="#3a2a1c"/>
    <rect x="898" y="120" width="84" height="64" rx="6" fill="#2c3138" stroke="#141c26" stroke-width="2"/>
    <rect x="908" y="130" width="64" height="44" rx="4" fill="url(#lampDark)"/>
    <path d="M888 120 L940 88 L992 120 Z" fill="#b0413e" stroke="#7a2a28" stroke-width="2"/>
    <circle cx="940" cy="82" r="6" fill="#f2b544"/>
    <rect x="928" y="300" width="24" height="34" rx="10" fill="#3a2a1c"/>
    <rect x="928" y="470" width="26" height="70" rx="4" fill="#3a2a1c" stroke="#f2b544" stroke-width="2"/>
  </g>
  <!-- wooden shed -->
  <g>
    <rect x="180" y="470" width="150" height="110" fill="#6b4a2a" stroke="#3a2a1c" stroke-width="2"/>
    <path d="M168 472 L255 428 L342 472 Z" fill="#8a5a3a" stroke="#3a2a1c" stroke-width="2"/>
    <rect x="228" y="510" width="54" height="70" fill="#4a3220" stroke="#2c1e10" stroke-width="2"/>
    <circle cx="276" cy="548" r="4" fill="#f2b544"/>
    <path d="M190 500 h130 M190 530 h130" stroke="#4a3220" stroke-width="2"/>
  </g>
  <!-- loose stone with the key under it -->
  <g>
    <ellipse cx="470" cy="660" rx="46" ry="16" fill="#3a3a34"/>
    <path d="M430 660 Q450 624 470 624 Q496 624 510 660 Z" fill="#6a6a60" stroke="#2e2e2a" stroke-width="2"/>
    <path d="M448 640 Q460 632 472 638" stroke="#8a8a80" stroke-width="2" fill="none"/>
  </g>
  <!-- gulls -->
  <path d="M300 140 q12 -10 24 0 q12 -10 24 0" stroke="#1d2733" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M420 110 q10 -8 20 0 q10 -8 20 0" stroke="#1d2733" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M620 180 q10 -8 20 0 q10 -8 20 0" stroke="#1d2733" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- grass tufts -->
  <path d="M120 690 q4 -18 8 0 q4 -20 8 0 q4 -16 8 0" stroke="#4a6a3a" stroke-width="2.5" fill="none"/>
  <path d="M760 690 q4 -18 8 0 q4 -20 8 0 q4 -16 8 0" stroke="#4a6a3a" stroke-width="2.5" fill="none"/>
  <path d="M1060 690 q4 -18 8 0 q4 -20 8 0 q4 -16 8 0" stroke="#4a6a3a" stroke-width="2.5" fill="none"/>
</svg>`;

const INTERIOR_SVG = `
<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6b5a44"/><stop offset="1" stop-color="#3a2f22"/>
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3626"/><stop offset="1" stop-color="#2c1e12"/>
    </linearGradient>
    <radialGradient id="candleGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd97a" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#f2b544" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#wallGrad)"/>
  <rect y="520" width="1280" height="200" fill="url(#floorGrad)"/>
  <path d="M0 520 h1280" stroke="#2c1e12" stroke-width="4"/>
  <path d="M0 560 h1280 M0 620 h1280" stroke="#3a2a1c" stroke-width="2" opacity="0.6"/>
  <!-- round window with the sea -->
  <circle cx="640" cy="200" r="110" fill="#3a5a74" stroke="#2c1e12" stroke-width="10"/>
  <circle cx="640" cy="200" r="96" fill="#7a9ab2"/>
  <path d="M560 210 q40 -14 80 0 t80 0" stroke="#e8f2f8" stroke-width="5" fill="none"/>
  <path d="M580 240 q30 -10 60 0" stroke="#e8f2f8" stroke-width="4" fill="none"/>
  <path d="M640 104 v192 M544 200 h192" stroke="#2c1e12" stroke-width="8"/>
  <!-- portrait of the first keeper -->
  <g>
    <rect x="120" y="110" width="150" height="190" rx="6" fill="#8a6a3a" stroke="#3a2a1c" stroke-width="6"/>
    <rect x="132" y="122" width="126" height="166" fill="#2c3e55"/>
    <circle cx="195" cy="190" r="34" fill="#d9b48f"/>
    <path d="M160 288 q35 -60 70 0 Z" fill="#3a2a1c"/>
    <path d="M165 168 q30 -26 60 0 l-4 10 q-26 -18 -52 0 Z" fill="#e8e4da"/>
  </g>
  <!-- logbook on the desk -->
  <g>
    <rect x="880" y="430" width="240" height="90" fill="#6b4a2a" stroke="#3a2a1c" stroke-width="3"/>
    <rect x="900" y="400" width="200" height="34" rx="3" fill="#f4ead8" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M910 410 h80 M910 420 h80 M910 428 h50" stroke="#5a4a30" stroke-width="2"/>
    <rect x="1000" y="396" width="90" height="30" rx="3" fill="#e8dcc0" stroke="#8a7a5a" stroke-width="2" transform="rotate(-4 1045 411)"/>
  </g>
  <!-- drawer chest -->
  <g>
    <rect x="180" y="430" width="190" height="150" fill="#5a4630" stroke="#2c1e12" stroke-width="3"/>
    <rect x="192" y="444" width="166" height="56" rx="4" fill="#6b4a2a" stroke="#3a2a1c" stroke-width="2"/>
    <rect x="192" y="512" width="166" height="56" rx="4" fill="#6b4a2a" stroke="#3a2a1c" stroke-width="2"/>
    <circle cx="275" cy="472" r="7" fill="#f2b544"/>
    <circle cx="275" cy="540" r="7" fill="#f2b544"/>
  </g>
  <!-- spiral stairs up -->
  <g>
    <path d="M1120 520 L1120 240" stroke="#2c1e12" stroke-width="10"/>
    <path d="M1120 520 L1120 240" stroke="#8a7a5a" stroke-width="4"/>
    <path d="M1120 500 L1180 480 M1120 460 L1180 440 M1120 420 L1180 400 M1120 380 L1180 360 M1120 340 L1180 320 M1120 300 L1180 280" stroke="#c9bda3" stroke-width="10" stroke-linecap="round"/>
    <path d="M1180 520 L1180 250" stroke="#8a7a5a" stroke-width="4"/>
  </g>
  <!-- candle on the wall -->
  <g>
    <circle cx="420" cy="330" r="90" fill="url(#candleGlow)"/>
    <rect x="412" y="330" width="16" height="40" rx="3" fill="#f4ead8"/>
    <ellipse cx="420" cy="322" rx="6" ry="12" fill="#ffd97a"/>
    <rect x="404" y="370" width="32" height="10" rx="3" fill="#8a6a3a"/>
  </g>
  <!-- rope coil and bucket -->
  <g>
    <circle cx="520" cy="620" r="34" fill="none" stroke="#c9bda3" stroke-width="10"/>
    <circle cx="520" cy="620" r="18" fill="none" stroke="#8a7a5a" stroke-width="8"/>
    <path d="M700 600 h60 l-8 60 h-44 Z" fill="#5a6068" stroke="#2c3138" stroke-width="2"/>
    <path d="M700 600 q30 -22 60 0" stroke="#8a7a5a" stroke-width="4" fill="none"/>
  </g>
</svg>`;

const LAMP_SVG = `
<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1622"/><stop offset="0.7" stop-color="#2c3e55"/>
      <stop offset="1" stop-color="#7a5a6e"/>
    </linearGradient>
    <linearGradient id="lensGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#bcd6e8" stop-opacity="0.35"/>
      <stop offset="0.5" stop-color="#e8f2f8" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#bcd6e8" stop-opacity="0.35"/>
    </linearGradient>
    <radialGradient id="lampLit" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff3c4"/><stop offset="0.4" stop-color="#ffd97a" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#f2b544" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#nightSky)"/>
  <circle cx="180" cy="110" r="3" fill="#fff"/><circle cx="320" cy="70" r="2.5" fill="#fff"/>
  <circle cx="520" cy="120" r="3" fill="#fff"/><circle cx="760" cy="80" r="2.5" fill="#fff"/>
  <circle cx="980" cy="130" r="3" fill="#fff"/><circle cx="1120" cy="70" r="2" fill="#fff"/>
  <circle cx="640" cy="60" r="2" fill="#fff"/><circle cx="60" cy="220" r="2" fill="#fff"/>
  <!-- horizon sea and the ship -->
  <rect y="470" width="1280" height="250" fill="#16283c"/>
  <path d="M0 480 Q320 468 640 478 T1280 474" stroke="#8fb2cc" stroke-width="3" fill="none" opacity="0.5"/>
  <g>
    <path d="M180 560 L260 560 L250 600 L190 600 Z" fill="#2c1e12"/>
    <path d="M220 560 L220 470" stroke="#8a7a5a" stroke-width="5"/>
    <path d="M220 470 L280 540 L220 540 Z" fill="#f4ead8"/>
    <path d="M220 480 L180 540 L220 540 Z" fill="#e8dcc0"/>
    <path d="M150 600 Q220 620 290 600" stroke="#8fb2cc" stroke-width="3" fill="none"/>
  </g>
  <!-- lamp room floor and brass railing -->
  <rect y="600" width="1280" height="120" fill="#3a2f22"/>
  <path d="M0 600 h1280" stroke="#2c1e12" stroke-width="4"/>
  <g stroke="#8a6a3a" stroke-width="5">
    <path d="M80 600 V520 M240 600 V520 M400 600 V520 M880 600 V520 M1040 600 V520 M1200 600 V520"/>
    <path d="M60 520 H1220" stroke-width="6"/>
  </g>
  <!-- the great lamp -->
  <g>
    <ellipse cx="640" cy="600" rx="150" ry="18" fill="#2c1e12"/>
    <rect x="560" y="520" width="160" height="80" rx="8" fill="#5a4630" stroke="#2c1e12" stroke-width="3"/>
    <rect x="600" y="540" width="80" height="40" rx="4" fill="#3a2a1c"/>
    <circle id="lamp-flame" cx="640" cy="560" r="14" fill="#ffd97a" opacity="0.9"/>
    <circle cx="640" cy="400" r="170" fill="url(#lampLit)" opacity="0.0" id="lamp-glow"/>
    <g id="lens-rings">
      <ellipse cx="640" cy="400" rx="120" ry="150" fill="url(#lensGrad)" stroke="#8a6a3a" stroke-width="4"/>
      <ellipse cx="640" cy="400" rx="80" ry="110" fill="none" stroke="#c9bda3" stroke-width="2"/>
      <ellipse cx="640" cy="400" rx="44" ry="66" fill="none" stroke="#c9bda3" stroke-width="2"/>
      <circle cx="640" cy="400" r="26" fill="#ffd97a" opacity="0.25" id="lamp-core"/>
    </g>
    <path d="M560 250 L640 180 L720 250" stroke="#8a6a3a" stroke-width="6" fill="none"/>
    <rect x="520" y="240" width="240" height="14" rx="4" fill="#5a4630"/>
  </g>
  <!-- oil gauge on the wall -->
  <g>
    <rect x="980" y="300" width="90" height="130" rx="8" fill="#22303f" stroke="#8a6a3a" stroke-width="3"/>
    <text x="1025" y="330" fill="#c9bda3" font-size="16" text-anchor="middle" font-family="Georgia, serif">OIL</text>
    <rect x="995" y="345" width="60" height="70" rx="4" fill="#141c26" stroke="#3a4a5c" stroke-width="2"/>
    <rect id="oil-level" x="997" y="400" width="56" height="13" fill="#f2b544"/>
    <text id="oil-label" x="1025" y="435" fill="#8fa8b8" font-size="11" text-anchor="middle" font-family="Georgia, serif">EMPTY</text>
  </g>
  <!-- logbook hook and spare lens -->
  <g>
    <circle cx="180" cy="360" r="60" fill="url(#lensGrad)" stroke="#8a6a3a" stroke-width="4"/>
    <circle cx="180" cy="360" r="30" fill="none" stroke="#c9bda3" stroke-width="2"/>
  </g>
</svg>`;

// Hotspot layout. x/y/w/h are percentages of the stage. walkTo is where
// Wren stands when she uses it. hiddenWhile lets the engine retire a
// hotspot once its job is done.
export const SCENES = {
  cliff: {
    title: 'Gull Rock — Cliff Path',
    art: CLIFF_SVG,
    wrenStart: { x: 30, y: 88 },
    anselm: { x: 66, y: 80 },
    hotspots: [
      { id: 'anselm', label: 'Talk to Anselm', verb: 'talk', x: 62, y: 60, w: 8, h: 20, walkTo: { x: 60, y: 84 } },
      { id: 'lighthouse-door', label: 'Lighthouse door', verb: 'go', x: 71, y: 63, w: 7, h: 14, walkTo: { x: 74, y: 88 } },
      { id: 'loose-stone', label: 'Loose stone', verb: 'look', x: 33, y: 86, w: 8, h: 10, walkTo: { x: 38, y: 90 } },
      { id: 'shed', label: 'Tool shed', verb: 'look', x: 13, y: 62, w: 13, h: 18, walkTo: { x: 20, y: 88 } },
      { id: 'sea', label: 'The sea', verb: 'look', x: 2, y: 58, w: 12, h: 12, walkTo: { x: 8, y: 84 } },
    ],
  },
  interior: {
    title: 'Gull Rock — Lighthouse Stair Room',
    art: INTERIOR_SVG,
    wrenStart: { x: 50, y: 88 },
    hotspots: [
      { id: 'logbook', label: 'Keeper\u2019s logbook', verb: 'look', x: 68, y: 52, w: 19, h: 14, walkTo: { x: 76, y: 86 } },
      { id: 'drawer', label: 'Old drawer', verb: 'look', x: 13, y: 58, w: 16, h: 22, walkTo: { x: 22, y: 88 } },
      { id: 'stairs', label: 'Spiral stairs up', verb: 'go', x: 86, y: 30, w: 12, h: 42, walkTo: { x: 90, y: 86 } },
      { id: 'portrait', label: 'Portrait of the first keeper', verb: 'look', x: 8, y: 14, w: 13, h: 28, walkTo: { x: 16, y: 84 } },
      { id: 'window', label: 'Round window', verb: 'look', x: 43, y: 12, w: 14, h: 26, walkTo: { x: 50, y: 84 } },
      { id: 'door-out', label: 'Door to the cliff', verb: 'go', x: 44, y: 84, w: 12, h: 12, walkTo: { x: 50, y: 92 } },
    ],
  },
  lamp: {
    title: 'Gull Rock — The Lamp Room',
    art: LAMP_SVG,
    wrenStart: { x: 30, y: 88 },
    hotspots: [
      { id: 'great-lamp', label: 'The great lamp', verb: 'use', x: 42, y: 30, w: 16, h: 40, walkTo: { x: 50, y: 86 } },
      { id: 'oil-gauge', label: 'Oil gauge', verb: 'look', x: 75, y: 40, w: 8, h: 20, walkTo: { x: 80, y: 86 } },
      { id: 'ship', label: 'Ship on the horizon', verb: 'look', x: 12, y: 62, w: 12, h: 12, walkTo: { x: 18, y: 84 } },
      { id: 'spare-lens', label: 'Spare lens', verb: 'look', x: 10, y: 42, w: 9, h: 16, walkTo: { x: 14, y: 86 } },
      { id: 'stairs-down', label: 'Stairs down', verb: 'go', x: 88, y: 80, w: 10, h: 14, walkTo: { x: 92, y: 90 } },
    ],
  },
};

export const ITEMS = {
  key: { name: 'Brass key', blurb: 'Heavy, warm from the sun. It fits the lighthouse door.' },
  oil: { name: 'Oil can', blurb: 'Lamp oil, sloshing. Enough for one long night.' },
  flint: { name: 'Flint', blurb: 'A grey shard that throws sparks when struck.' },
  note: { name: 'Logbook page', blurb: 'Anselm\u2019s hand: "Oil first. Then flint. Never flint on a dry wick."' },
};
