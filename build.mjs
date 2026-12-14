import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.dirname(new URL(import.meta.url).pathname);
const SVG_DIR = path.join(OUT_DIR, 'svg');
fs.mkdirSync(SVG_DIR, { recursive: true });

// Exact sampled palette from ody-core-*.png
const COLORS = {
  navy: '#152839',
  cream: '#f9f8f3',
  orange: '#ff6f07',
  blush: '#fbc8a0',
  sweat: '#8fb8e0',
};

const STATES = [
  'wave',
  'happy',
  'celebrate',
  'thinking',
  'concerned',
  'love',
  'surprised',
  'sleep',
  'cool',
  'loading',
];

// Generate the 6 repeating Greek meander (key) units across x=175..310, y=315..347
function buildMeanderPaths() {
  const unitW = 22;
  const startX = 176;
  const yTop = 319;
  const paths = [];
  for (let i = 0; i < 6; i++) {
    const x = startX + i * unitW;
    paths.push(
      `M ${x + 2} ${yTop + 20} L ${x + 2} ${yTop + 2} L ${x + 19} ${yTop + 2} L ${x + 19} ${yTop + 16} L ${x + 8} ${yTop + 16} L ${x + 8} ${yTop + 8} L ${x + 14} ${yTop + 8} L ${x + 14} ${yTop + 12}`
    );
  }
  return paths.join(' ');
}

function buildFacesMarkup(uid) {
  return `
    <!-- FACE: HAPPY (also used for WAVE) -->
    <g class="ody-face ody-face-happy">
      <circle cx="199" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <g class="ody-eyes-happy">
        <g class="ody-eye-left">
          <ellipse cx="218.5" cy="243" rx="9" ry="12.5" fill="${COLORS.navy}" />
          <circle cx="221.5" cy="237.5" r="3.5" fill="#ffffff" />
        </g>
        <g class="ody-eye-right">
          <ellipse cx="267" cy="243" rx="9" ry="12.5" fill="${COLORS.navy}" />
          <circle cx="270" cy="237.5" r="3.5" fill="#ffffff" />
        </g>
      </g>
      <path class="ody-mouth-happy" d="M 226 271 Q 243 285 260 271" fill="none" stroke="${COLORS.navy}" stroke-width="5.5" stroke-linecap="round" />
    </g>

    <!-- FACE: CELEBRATE -->
    <g class="ody-face ody-face-celebrate">
      <circle cx="199" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <g class="ody-eyes-celebrate">
        <path d="M 208 246 Q 218.5 230 229 246" fill="none" stroke="${COLORS.navy}" stroke-width="5.5" stroke-linecap="round" />
        <path d="M 257 246 Q 267.5 230 278 246" fill="none" stroke="${COLORS.navy}" stroke-width="5.5" stroke-linecap="round" />
      </g>
      <g class="ody-mouth-celebrate">
        <clipPath id="${uid}-mouth-clip">
          <path d="M 226 266 L 260 266 C 260 284 252 290 243 290 C 234 290 226 284 226 266 Z" />
        </clipPath>
        <path d="M 226 266 L 260 266 C 260 284 252 290 243 290 C 234 290 226 284 226 266 Z" fill="${COLORS.navy}" />
        <ellipse cx="243" cy="286" rx="9" ry="5.5" fill="${COLORS.orange}" clip-path="url(#${uid}-mouth-clip)" />
      </g>
    </g>

    <!-- FACE: THINKING -->
    <g class="ody-face ody-face-thinking">
      <circle cx="199" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <g class="ody-eyes-thinking">
        <g class="ody-eye-left">
          <ellipse cx="222" cy="239" rx="8.5" ry="11.5" fill="${COLORS.navy}" />
          <circle cx="224.5" cy="234.5" r="3.2" fill="#ffffff" />
        </g>
        <g class="ody-eye-right">
          <ellipse cx="270.5" cy="239" rx="8.5" ry="11.5" fill="${COLORS.navy}" />
          <circle cx="273" cy="234.5" r="3.2" fill="#ffffff" />
        </g>
      </g>
      <path class="ody-brow-thinking" d="M 258 220 L 281 214" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
      <path class="ody-mouth-thinking" d="M 230 275.5 L 256 275.5" fill="none" stroke="${COLORS.navy}" stroke-width="5" stroke-linecap="round" />
    </g>

    <!-- FACE: CONCERNED -->
    <g class="ody-face ody-face-concerned">
      <g class="ody-brows-concerned">
        <path d="M 206 224 L 229 217" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 256 217 L 279 224" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
      </g>
      <g class="ody-eyes-concerned">
        <g class="ody-eye-left">
          <ellipse cx="218.5" cy="244.5" rx="8.5" ry="11.5" fill="${COLORS.navy}" />
          <circle cx="221" cy="240" r="3.2" fill="#ffffff" />
        </g>
        <g class="ody-eye-right">
          <ellipse cx="267" cy="244.5" rx="8.5" ry="11.5" fill="${COLORS.navy}" />
          <circle cx="269.5" cy="240" r="3.2" fill="#ffffff" />
        </g>
      </g>
      <path class="ody-mouth-concerned" d="M 229 277 Q 236 270 243 277 T 257 277" fill="none" stroke="${COLORS.navy}" stroke-width="5" stroke-linecap="round" />
      <path class="ody-sweat" d="M 300 212 C 300 212 304.5 220 304.5 224 C 304.5 226.8 302.5 229 300 229 C 297.5 229 295.5 226.8 295.5 224 C 295.5 220 300 212 300 212 Z" fill="${COLORS.sweat}" />
    </g>

    <!-- FACE: LOVE (Heart eyes + warm smile) -->
    <g class="ody-face ody-face-love">
      <circle cx="199" cy="270.5" r="10.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="270.5" r="10.5" fill="${COLORS.blush}" />
      <g class="ody-eyes-love">
        <path class="ody-heart-eye-l" d="M 218.5 254 C 218.5 254 205.5 245.5 205.5 237.5 C 205.5 233 209 230 213 230 C 215.8 230 217.6 231.6 218.5 233.5 C 219.4 231.6 221.2 230 224 230 C 228 230 231.5 233 231.5 237.5 C 231.5 245.5 218.5 254 218.5 254 Z" fill="${COLORS.orange}" />
        <path class="ody-heart-eye-r" d="M 267 254 C 267 254 254 245.5 254 237.5 C 254 233 257.5 230 261.5 230 C 264.3 230 266.1 231.6 267 233.5 C 267.9 231.6 269.7 230 272.5 230 C 276.5 230 280 233 280 237.5 C 280 245.5 267 254 267 254 Z" fill="${COLORS.orange}" />
      </g>
      <path d="M 227 270 Q 243 284 259 270" fill="none" stroke="${COLORS.navy}" stroke-width="5.5" stroke-linecap="round" />
    </g>

    <!-- FACE: SURPRISED (Wide eyes, arched brows, O mouth) -->
    <g class="ody-face ody-face-surprised">
      <circle cx="199" cy="271" r="9" fill="${COLORS.blush}" />
      <circle cx="286" cy="271" r="9" fill="${COLORS.blush}" />
      <g class="ody-brows-surprised">
        <path d="M 207 220 Q 218.5 211 230 220" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 255.5 220 Q 267 211 278.5 220" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
      </g>
      <g class="ody-eyes-surprised">
        <ellipse cx="218.5" cy="243" rx="10.5" ry="13.5" fill="${COLORS.navy}" />
        <circle cx="222" cy="237" r="4" fill="#ffffff" />
        <ellipse cx="267" cy="243" rx="10.5" ry="13.5" fill="${COLORS.navy}" />
        <circle cx="270.5" cy="237" r="4" fill="#ffffff" />
      </g>
      <ellipse class="ody-mouth-surprised" cx="243" cy="277" rx="9" ry="11.5" fill="${COLORS.navy}" />
    </g>

    <!-- FACE: SLEEP (Closed peaceful arcs + soft breathing mouth) -->
    <g class="ody-face ody-face-sleep">
      <circle cx="199" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <path d="M 208 244 Q 218.5 256 229 244" fill="none" stroke="${COLORS.navy}" stroke-width="5" stroke-linecap="round" />
      <path d="M 257 244 Q 267.5 256 278 244" fill="none" stroke="${COLORS.navy}" stroke-width="5" stroke-linecap="round" />
      <ellipse class="ody-mouth-sleep" cx="243" cy="276" rx="6.5" ry="5" fill="${COLORS.navy}" />
    </g>

    <!-- FACE: COOL (Sleek sunglasses with animated glint + smirk) -->
    <g class="ody-face ody-face-cool">
      <circle cx="199" cy="272" r="8.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="272" r="8.5" fill="${COLORS.blush}" />
      <g class="ody-shades">
        <clipPath id="${uid}-shades-clip">
          <rect x="197" y="229" width="41" height="25" rx="9" />
          <rect x="248" y="229" width="41" height="25" rx="9" />
        </clipPath>
        <!-- Bridge & arms -->
        <rect x="190" y="233" width="106" height="5.5" rx="2.75" fill="${COLORS.navy}" />
        <rect x="197" y="229" width="41" height="25" rx="9" fill="${COLORS.navy}" />
        <rect x="248" y="229" width="41" height="25" rx="9" fill="${COLORS.navy}" />
        <!-- Animated white sheen across lenses -->
        <g clip-path="url(#${uid}-shades-clip)">
          <rect class="ody-shades-glint" x="175" y="222" width="14" height="44" transform="skewX(-22)" fill="#ffffff" opacity="0.55" />
        </g>
      </g>
      <path d="M 229 275 Q 245 282 260 270" fill="none" stroke="${COLORS.navy}" stroke-width="5.2" stroke-linecap="round" />
    </g>

    <!-- FACE: LOADING / MARCHING (Determined focused eyes + eager smile) -->
    <g class="ody-face ody-face-loading">
      <circle cx="199" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <circle cx="286" cy="270.5" r="9.5" fill="${COLORS.blush}" />
      <path d="M 208 220 L 230 227" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
      <path d="M 278 220 L 256 227" fill="none" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
      <g class="ody-eyes-loading">
        <ellipse cx="220" cy="244" rx="8.5" ry="11.5" fill="${COLORS.navy}" />
        <circle cx="223" cy="239.5" r="3.2" fill="#ffffff" />
        <ellipse cx="268.5" cy="244" rx="8.5" ry="11.5" fill="${COLORS.navy}" />
        <circle cx="271.5" cy="239.5" r="3.2" fill="#ffffff" />
      </g>
      <path d="M 227 270 Q 243 282 259 270" fill="none" stroke="${COLORS.navy}" stroke-width="5.5" stroke-linecap="round" />
    </g>
  `;
}

function buildEffectsMarkup() {
  return `
    <!-- CELEBRATE SPARKLES -->
    <g class="ody-fx-celebrate" aria-hidden="true">
      <path class="ody-sparkle s1" d="M 88 128 L 92 116 L 96 128 L 108 132 L 96 136 L 92 148 L 88 136 L 76 132 Z" fill="${COLORS.orange}" />
      <path class="ody-sparkle s2" d="M 366 96 L 369 87 L 372 96 L 381 99 L 372 102 L 369 111 L 366 102 L 357 99 Z" fill="${COLORS.orange}" />
      <circle class="ody-sparkle s3" cx="122" cy="84" r="6" fill="${COLORS.navy}" />
      <circle class="ody-sparkle s4" cx="352" cy="156" r="5" fill="${COLORS.orange}" />
      <path class="ody-sparkle s5" d="M 164 60 L 167 52 L 170 60 L 178 63 L 170 66 L 167 74 L 164 66 L 156 63 Z" fill="${COLORS.navy}" />
    </g>

    <!-- THINKING DOTS -->
    <g class="ody-fx-thinking" aria-hidden="true">
      <circle class="ody-dot d1" cx="328" cy="120" r="5.5" fill="${COLORS.orange}" />
      <circle class="ody-dot d2" cx="348" cy="100" r="7.5" fill="${COLORS.orange}" />
      <circle class="ody-dot d3" cx="372" cy="76" r="10" fill="${COLORS.navy}" />
    </g>

    <!-- LOVE FLOATING HEARTS -->
    <g class="ody-fx-love" aria-hidden="true">
      <path class="ody-float-heart h1" d="M 132 104 C 132 104 120 96 120 88.5 C 120 84.5 123 81.5 126.8 81.5 C 129.3 81.5 131.1 83 132 84.8 C 132.9 83 134.7 81.5 137.2 81.5 C 141 81.5 144 84.5 144 88.5 C 144 96 132 104 132 104 Z" fill="${COLORS.orange}" />
      <path class="ody-float-heart h2" d="M 346 118 C 346 118 336 111.5 336 105 C 336 101.8 338.5 99.5 341.6 99.5 C 343.6 99.5 345.2 100.7 346 102.2 C 346.8 100.7 348.4 99.5 350.4 99.5 C 353.5 99.5 356 101.8 356 105 C 356 111.5 346 118 346 118 Z" fill="${COLORS.orange}" />
      <path class="ody-float-heart h3" d="M 176 74 C 176 74 168 68.8 168 63.8 C 168 61.2 170 59.3 172.5 59.3 C 174.1 59.3 175.3 60.2 176 61.5 C 176.7 60.2 177.9 59.3 179.5 59.3 C 182 59.3 184 61.2 184 63.8 C 184 68.8 176 74 176 74 Z" fill="${COLORS.blush}" />
    </g>

    <!-- SURPRISED EXCLAMATION BURST -->
    <g class="ody-fx-surprised" aria-hidden="true">
      <g class="ody-exclaim e1">
        <rect x="136" y="66" width="9" height="30" rx="4.5" fill="${COLORS.orange}" transform="rotate(-14 140 81)" />
        <circle cx="145" cy="107" r="5" fill="${COLORS.orange}" />
      </g>
      <g class="ody-exclaim e2">
        <rect x="342" y="72" width="8" height="24" rx="4" fill="${COLORS.navy}" transform="rotate(14 346 84)" />
        <circle cx="342" cy="106" r="4.5" fill="${COLORS.navy}" />
      </g>
    </g>

    <!-- SLEEP FLOATING Zzz -->
    <g class="ody-fx-sleep" aria-hidden="true">
      <text class="ody-zzz z1" x="318" y="138" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="22" fill="${COLORS.navy}">z</text>
      <text class="ody-zzz z2" x="338" y="110" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="28" fill="${COLORS.orange}">Z</text>
      <text class="ody-zzz z3" x="362" y="80" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="34" fill="${COLORS.navy}">Z</text>
    </g>

    <!-- LOADING SPEED LINES -->
    <g class="ody-fx-loading" aria-hidden="true">
      <line class="ody-speed sp1" x1="18" y1="188" x2="64" y2="188" stroke="${COLORS.orange}" stroke-width="5" stroke-linecap="round" />
      <line class="ody-speed sp2" x1="6" y1="224" x2="54" y2="224" stroke="${COLORS.navy}" stroke-width="4.5" stroke-linecap="round" />
      <line class="ody-speed sp3" x1="22" y1="408" x2="72" y2="408" stroke="${COLORS.orange}" stroke-width="4.5" stroke-linecap="round" />
    </g>
  `;
}

function buildOdyRig(uid) {
  return `
  <defs>
    <clipPath id="${uid}-cream-clip">
      <rect x="176" y="174" width="134" height="210" rx="67" />
    </clipPath>
  </defs>

  <!-- Soft ground shadow -->
  <ellipse class="ody-shadow" cx="243" cy="482" rx="108" ry="12" fill="${COLORS.navy}" opacity="0.10" />

  ${buildEffectsMarkup()}

  <g class="ody-character">
    <!-- LEGS -->
    <g class="ody-legs">
      <g class="ody-leg-left">
        <rect x="186" y="422" width="35" height="42" rx="6" fill="${COLORS.navy}" />
        <line x1="189" y1="430" x2="218" y2="450" stroke="${COLORS.orange}" stroke-width="5" stroke-linecap="round" />
        <line x1="218" y1="430" x2="189" y2="450" stroke="${COLORS.orange}" stroke-width="5" stroke-linecap="round" />
        <rect x="174" y="456" width="56" height="23" rx="11.5" fill="${COLORS.navy}" />
      </g>
      <g class="ody-leg-right">
        <rect x="265" y="422" width="35" height="42" rx="6" fill="${COLORS.navy}" />
        <line x1="268" y1="430" x2="297" y2="450" stroke="${COLORS.orange}" stroke-width="5" stroke-linecap="round" />
        <line x1="297" y1="430" x2="268" y2="450" stroke="${COLORS.orange}" stroke-width="5" stroke-linecap="round" />
        <rect x="256" y="456" width="56" height="23" rx="11.5" fill="${COLORS.navy}" />
      </g>
    </g>

    <!-- UPPER BODY GROUP (torso + crest + arms + face) -->
    <g class="ody-upper">
      <!-- TOP CREST (mast + sail) -->
      <g class="ody-crest">
        <rect x="237" y="21" width="11.5" height="106" rx="2.5" fill="${COLORS.navy}" />
        <g class="ody-crest-sail">
          <path d="M 257 21 C 296 42 321 78 322 122 L 257 122 Z" fill="${COLORS.orange}" />
        </g>
      </g>

      <!-- RIGHT ARM + SPEAR -->
      <g class="ody-right-arm">
        <line x1="348" y1="274" x2="412" y2="246" stroke="${COLORS.navy}" stroke-width="31" stroke-linecap="round" />
        <g class="ody-spear">
          <rect x="407" y="108" width="10.5" height="341" rx="5.25" fill="${COLORS.navy}" />
          <rect x="403" y="102" width="18.5" height="9.5" rx="3" fill="${COLORS.navy}" />
          <path d="M 412 24 C 423 44 426 68 416 102 L 408 102 C 398 68 401 44 412 24 Z" fill="${COLORS.orange}" />
          <circle cx="412" cy="246" r="19" fill="${COLORS.navy}" />
        </g>
      </g>

      <!-- MAIN CAPSULE BODY -->
      <g class="ody-torso">
        <rect x="126" y="124" width="233" height="311" rx="116.5" fill="${COLORS.navy}" />
        <rect x="160" y="158" width="165" height="242" rx="82.5" fill="${COLORS.orange}" />
        <rect x="176" y="174" width="134" height="210" rx="67" fill="${COLORS.cream}" />

        <g clip-path="url(#${uid}-cream-clip)">
          <rect x="174" y="315" width="138" height="32" fill="${COLORS.orange}" />
          <path d="${buildMeanderPaths()}" fill="none" stroke="${COLORS.navy}" stroke-width="3.2" stroke-linecap="square" stroke-linejoin="miter" />
          <rect x="174" y="341.5" width="138" height="3.2" fill="${COLORS.navy}" />
        </g>

        <g class="ody-faces">
          ${buildFacesMarkup(uid)}
        </g>
      </g>

      <!-- LEFT ARM + SHIELD -->
      <g class="ody-left-arm">
        <line x1="136" y1="296" x2="108" y2="308" stroke="${COLORS.navy}" stroke-width="30" stroke-linecap="round" />
        <g class="ody-shield">
          <circle cx="79" cy="319" r="59" fill="${COLORS.navy}" />
          <circle cx="79" cy="319" r="46" fill="${COLORS.orange}" />
          <circle cx="79" cy="319" r="37" fill="${COLORS.cream}" />
          <rect x="69" y="297" width="4.5" height="43" rx="1" fill="${COLORS.navy}" />
          <path d="M 77 297 C 96 307 107 323 107 340 L 77 340 Z" fill="${COLORS.orange}" />
        </g>
      </g>
    </g>
  </g>`;
}

const ANIMATION_CSS = `
  .ody-svg { overflow: visible; }
  .ody-character { transform-origin: 243px 478px; }
  .ody-upper { transform-origin: 243px 426px; }
  .ody-torso { transform-origin: 243px 300px; }
  .ody-crest { transform-origin: 243px 124px; }
  .ody-crest-sail { transform-origin: 257px 122px; }
  .ody-left-arm { transform-origin: 136px 296px; }
  .ody-right-arm { transform-origin: 350px 273px; }
  .ody-spear { transform-origin: 412px 246px; }
  .ody-leg-left { transform-origin: 203px 424px; }
  .ody-leg-right { transform-origin: 282px 424px; }
  .ody-shadow { transform-origin: 243px 482px; }
  .ody-eye-left { transform-origin: 218.5px 243px; }
  .ody-eye-right { transform-origin: 267px 243px; }
  .ody-eyes-thinking .ody-eye-left { transform-origin: 222px 239px; }
  .ody-eyes-thinking .ody-eye-right { transform-origin: 270.5px 239px; }
  .ody-brow-thinking { transform-origin: 269px 217px; }
  .ody-brows-concerned { transform-origin: 243px 220px; }
  .ody-sweat { transform-origin: 300px 220px; }
  .ody-heart-eye-l { transform-origin: 218.5px 242px; }
  .ody-heart-eye-r { transform-origin: 267px 242px; }
  .ody-mouth-surprised { transform-origin: 243px 277px; }
  .ody-mouth-sleep { transform-origin: 243px 276px; }
  .ody-shades { transform-origin: 243px 241px; }
  .ody-sparkle, .ody-dot, .ody-float-heart, .ody-exclaim, .ody-zzz, .ody-speed {
    transform-box: fill-box;
    transform-origin: center;
  }

  /* Hide inactive faces and effects */
  .ody-face,
  .ody-fx-celebrate,
  .ody-fx-thinking,
  .ody-fx-love,
  .ody-fx-surprised,
  .ody-fx-sleep,
  .ody-fx-loading { opacity: 0; pointer-events: none; }

  /* State visibility */
  .ody-state-happy .ody-face-happy,
  .ody-state-wave .ody-face-happy,
  .ody-state-celebrate .ody-face-celebrate,
  .ody-state-thinking .ody-face-thinking,
  .ody-state-concerned .ody-face-concerned,
  .ody-state-love .ody-face-love,
  .ody-state-surprised .ody-face-surprised,
  .ody-state-sleep .ody-face-sleep,
  .ody-state-cool .ody-face-cool,
  .ody-state-loading .ody-face-loading { opacity: 1; }

  .ody-state-celebrate .ody-fx-celebrate,
  .ody-state-thinking .ody-fx-thinking,
  .ody-state-love .ody-fx-love,
  .ody-state-surprised .ody-fx-surprised,
  .ody-state-sleep .ody-fx-sleep,
  .ody-state-loading .ody-fx-loading { opacity: 1; }

  /* =========================================================
     1. HAPPY (Smooth organic idle / breathing + natural blink)
     ========================================================= */
  .ody-state-happy .ody-upper { animation: ody-happy-breathe 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
  .ody-state-happy .ody-crest-sail { animation: ody-sail-breeze 3.2s ease-in-out infinite; }
  .ody-state-happy .ody-left-arm { animation: ody-happy-shield 3.2s ease-in-out infinite; }
  .ody-state-happy .ody-right-arm { animation: ody-happy-spear-arm 3.2s ease-in-out infinite; }
  .ody-state-happy .ody-eye-left,
  .ody-state-happy .ody-eye-right { animation: ody-blink 4.2s ease-in-out infinite; }
  .ody-state-happy .ody-shadow { animation: ody-happy-shadow 3.2s ease-in-out infinite; }

  @keyframes ody-happy-breathe { 0%, 100% { transform: translateY(0) scale(1, 1); } 50% { transform: translateY(-5px) scale(0.988, 1.018); } }
  @keyframes ody-sail-breeze { 0%, 100% { transform: skewX(0deg) scaleX(1); } 50% { transform: skewX(3deg) scaleX(1.03); } }
  @keyframes ody-happy-shield { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(3.5deg) translateY(-2px); } }
  @keyframes ody-happy-spear-arm { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-3deg) translateY(-2px); } }
  @keyframes ody-happy-shadow { 0%, 100% { transform: scaleX(1); opacity: 0.10; } 50% { transform: scaleX(0.95); opacity: 0.08; } }
  @keyframes ody-blink { 0%, 84%, 90%, 100% { transform: scaleY(1); } 87% { transform: scaleY(0.08); } }

  /* =========================================================
     2. WAVE (Accurate friendly mascot waving with follow-through)
     ========================================================= */
  .ody-state-wave .ody-upper { animation: ody-wave-body 2.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
  .ody-state-wave .ody-right-arm { animation: ody-wave-arm 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  .ody-state-wave .ody-spear { animation: ody-wave-spear 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  .ody-state-wave .ody-left-arm { animation: ody-wave-shield 2.2s ease-in-out infinite; }
  .ody-state-wave .ody-crest { animation: ody-wave-crest 2.2s ease-in-out infinite; }
  .ody-state-wave .ody-eye-left,
  .ody-state-wave .ody-eye-right { animation: ody-wave-blink 2.2s ease-in-out infinite; }
  .ody-state-wave .ody-shadow { animation: ody-wave-shadow 2.2s ease-in-out infinite; }

  @keyframes ody-wave-body {
    0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1, 1); }
    14%      { transform: translate(-4px, -4px) rotate(-4.5deg) scale(0.99, 1.015); }
    32%      { transform: translate(-2px, -7px) rotate(-3deg) scale(0.99, 1.02); }
    50%      { transform: translate(-5px, -4px) rotate(-5deg) scale(0.99, 1.015); }
    68%      { transform: translate(-2px, -6px) rotate(-3deg) scale(0.99, 1.02); }
    84%      { transform: translate(-1px, -1px) rotate(-1deg) scale(1, 1); }
  }
  @keyframes ody-wave-arm {
    0%, 100% { transform: rotate(0deg); }
    14%      { transform: rotate(-28deg); }
    28%      { transform: rotate(-5deg); }
    42%      { transform: rotate(-28deg); }
    56%      { transform: rotate(-6deg); }
    70%      { transform: rotate(-25deg); }
    86%      { transform: rotate(2deg); }
  }
  @keyframes ody-wave-spear {
    0%, 100% { transform: rotate(0deg); }
    18%      { transform: rotate(8deg); }
    32%      { transform: rotate(-7deg); }
    46%      { transform: rotate(8deg); }
    60%      { transform: rotate(-6deg); }
    74%      { transform: rotate(6deg); }
    90%      { transform: rotate(-2deg); }
  }
  @keyframes ody-wave-shield { 0%, 100% { transform: rotate(0deg); } 20%, 68% { transform: rotate(6deg) translateY(2px); } 86% { transform: rotate(-1deg); } }
  @keyframes ody-wave-crest { 0%, 100% { transform: rotate(0deg); } 20% { transform: rotate(-7deg); } 45% { transform: rotate(4deg); } 70% { transform: rotate(-5deg); } }
  @keyframes ody-wave-blink { 0%, 56%, 64%, 100% { transform: scaleY(1); } 60% { transform: scaleY(0.1); } }
  @keyframes ody-wave-shadow { 0%, 100% { transform: translateX(0) scaleX(1); opacity: 0.10; } 35%, 65% { transform: translateX(-4px) scaleX(0.94); opacity: 0.08; } }

  /* =========================================================
     3. CELEBRATE (Anticipation crouch -> joyful jump -> cheer)
     ========================================================= */
  .ody-state-celebrate .ody-character { animation: ody-celebrate-jump 1.7s cubic-bezier(0.35, 0, 0.25, 1) infinite; }
  .ody-state-celebrate .ody-right-arm { animation: ody-celebrate-spear-arm 1.7s cubic-bezier(0.35, 0, 0.25, 1) infinite; }
  .ody-state-celebrate .ody-left-arm { animation: ody-celebrate-shield 1.7s cubic-bezier(0.35, 0, 0.25, 1) infinite; }
  .ody-state-celebrate .ody-leg-left { animation: ody-celebrate-leg-l 1.7s ease-in-out infinite; }
  .ody-state-celebrate .ody-leg-right { animation: ody-celebrate-leg-r 1.7s ease-in-out infinite; }
  .ody-state-celebrate .ody-crest-sail { animation: ody-celebrate-sail 1.7s ease-in-out infinite; }
  .ody-state-celebrate .ody-shadow { animation: ody-celebrate-shadow 1.7s cubic-bezier(0.35, 0, 0.25, 1) infinite; }
  .ody-state-celebrate .ody-sparkle.s1 { animation: ody-sparkle-pop 1.7s ease-out infinite 0.18s; }
  .ody-state-celebrate .ody-sparkle.s2 { animation: ody-sparkle-pop 1.7s ease-out infinite 0.26s; }
  .ody-state-celebrate .ody-sparkle.s3 { animation: ody-sparkle-pop 1.7s ease-out infinite 0.34s; }
  .ody-state-celebrate .ody-sparkle.s4 { animation: ody-sparkle-pop 1.7s ease-out infinite 0.22s; }
  .ody-state-celebrate .ody-sparkle.s5 { animation: ody-sparkle-pop 1.7s ease-out infinite 0.30s; }

  @keyframes ody-celebrate-jump {
    0%, 100% { transform: translateY(0) scale(1, 1); }
    14%      { transform: translateY(8px) scale(1.06, 0.92); }
    38%      { transform: translateY(-34px) scale(0.95, 1.06); }
    52%      { transform: translateY(-30px) scale(0.98, 1.03); }
    72%      { transform: translateY(6px) scale(1.06, 0.93); }
    86%      { transform: translateY(-2px) scale(0.99, 1.01); }
  }
  @keyframes ody-celebrate-spear-arm { 0%, 100% { transform: rotate(0deg); } 14% { transform: rotate(8deg); } 38%, 54% { transform: rotate(-24deg) translateY(-4px); } 74% { transform: rotate(4deg); } }
  @keyframes ody-celebrate-shield { 0%, 100% { transform: rotate(0deg); } 14% { transform: rotate(-8deg); } 38%, 54% { transform: rotate(18deg) translateY(-4px); } 74% { transform: rotate(-4deg); } }
  @keyframes ody-celebrate-leg-l { 0%, 14%, 72%, 100% { transform: rotate(0deg); } 42% { transform: rotate(14deg); } }
  @keyframes ody-celebrate-leg-r { 0%, 14%, 72%, 100% { transform: rotate(0deg); } 42% { transform: rotate(-14deg); } }
  @keyframes ody-celebrate-sail { 0%, 100% { transform: skewX(0deg); } 14% { transform: skewX(-5deg); } 40% { transform: skewX(8deg) scaleY(1.05); } 72% { transform: skewX(-6deg); } }
  @keyframes ody-celebrate-shadow { 0%, 100% { transform: scale(1); opacity: 0.10; } 14% { transform: scale(1.08, 1.1); opacity: 0.13; } 42% { transform: scale(0.68, 0.72); opacity: 0.05; } 72% { transform: scale(1.08, 1.1); opacity: 0.13; } }
  @keyframes ody-sparkle-pop {
    0%, 12%  { transform: scale(0) rotate(0deg); opacity: 0; }
    34%      { transform: scale(1.15) rotate(28deg); opacity: 1; }
    62%      { transform: scale(0.85) rotate(60deg) translateY(-10px); opacity: 0.7; }
    82%, 100%{ transform: scale(0) rotate(90deg) translateY(-16px); opacity: 0; }
  }

  /* =========================================================
     4. THINKING (Thoughtful tilt, scanning eyes, tapping foot)
     ========================================================= */
  .ody-state-thinking .ody-upper { animation: ody-think-tilt 3.8s ease-in-out infinite; }
  .ody-state-thinking .ody-eyes-thinking { animation: ody-think-eyes 3.8s ease-in-out infinite; }
  .ody-state-thinking .ody-brow-thinking { animation: ody-think-brow 3.8s ease-in-out infinite; }
  .ody-state-thinking .ody-leg-right { animation: ody-think-tap 1.9s ease-in-out infinite; }
  .ody-state-thinking .ody-right-arm { animation: ody-think-arm 3.8s ease-in-out infinite; }
  .ody-state-thinking .ody-dot.d1 { animation: ody-dot-pulse 2.2s ease-in-out infinite 0s; }
  .ody-state-thinking .ody-dot.d2 { animation: ody-dot-pulse 2.2s ease-in-out infinite 0.3s; }
  .ody-state-thinking .ody-dot.d3 { animation: ody-dot-pulse 2.2s ease-in-out infinite 0.6s; }

  @keyframes ody-think-tilt { 0%, 100% { transform: rotate(0deg) translateY(0); } 30% { transform: rotate(-3.5deg) translateY(-2px); } 70% { transform: rotate(2deg) translateY(-3px); } }
  @keyframes ody-think-eyes { 0%, 100% { transform: translate(0, 0); } 25%, 45% { transform: translate(3px, -2.5px); } 65%, 80% { transform: translate(-4px, -1.5px); } }
  @keyframes ody-think-brow { 0%, 100% { transform: translateY(0) rotate(0deg); } 30%, 60% { transform: translateY(-3.5px) rotate(-5deg); } }
  @keyframes ody-think-tap { 0%, 68%, 100% { transform: rotate(0deg); } 76% { transform: rotate(-7deg); } 84% { transform: rotate(0deg); } 92% { transform: rotate(-6deg); } }
  @keyframes ody-think-arm { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(2.5deg); } }
  @keyframes ody-dot-pulse { 0%, 100% { transform: translateY(0) scale(0.72); opacity: 0.35; } 45% { transform: translateY(-5px) scale(1.08); opacity: 1; } }

  /* =========================================================
     5. CONCERNED (Defensive huddle, nervous shiver, sweat drop)
     ========================================================= */
  .ody-state-concerned .ody-upper { animation: ody-concerned-huddle 2.6s ease-in-out infinite; }
  .ody-state-concerned .ody-left-arm { animation: ody-concerned-shield 2.6s ease-in-out infinite; }
  .ody-state-concerned .ody-right-arm { animation: ody-concerned-arm 2.6s ease-in-out infinite; }
  .ody-state-concerned .ody-brows-concerned { animation: ody-concerned-brows 2.6s ease-in-out infinite; }
  .ody-state-concerned .ody-eyes-concerned { animation: ody-concerned-eyes 2.6s ease-in-out infinite; }
  .ody-state-concerned .ody-sweat { animation: ody-sweat-drop 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }

  @keyframes ody-concerned-huddle {
    0%, 100% { transform: translate(0, 2px) scale(1.01, 0.985); }
    18%      { transform: translate(-1.8px, 4px) scale(1.02, 0.975); }
    24%      { transform: translate(1.8px, 4px) scale(1.02, 0.975); }
    30%      { transform: translate(-1.2px, 4px) scale(1.02, 0.975); }
    36%      { transform: translate(1px, 3px) scale(1.015, 0.98); }
    60%      { transform: translate(0, 5px) scale(1.02, 0.975); }
  }
  @keyframes ody-concerned-shield { 0%, 100% { transform: translate(4px, -4px) rotate(5deg); } 50% { transform: translate(10px, -9px) rotate(9deg); } }
  @keyframes ody-concerned-arm { 0%, 100% { transform: rotate(3deg); } 50% { transform: rotate(6deg); } }
  @keyframes ody-concerned-brows { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
  @keyframes ody-concerned-eyes { 0%, 100% { transform: translateX(0); } 30% { transform: translateX(-3px); } 65% { transform: translateX(3px); } }
  @keyframes ody-sweat-drop {
    0%       { transform: translateY(-6px) scale(0.4); opacity: 0; }
    20%      { transform: translateY(0px) scale(1); opacity: 1; }
    72%      { transform: translateY(15px) scale(0.95); opacity: 0.95; }
    100%     { transform: translateY(22px) scale(0.5); opacity: 0; }
  }

  /* =========================================================
     6. LOVE (Heart-eyes pulse, happy sway, floating hearts)
     ========================================================= */
  .ody-state-love .ody-upper { animation: ody-love-sway 2.4s ease-in-out infinite; }
  .ody-state-love .ody-heart-eye-l,
  .ody-state-love .ody-heart-eye-r { animation: ody-heart-beat 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  .ody-state-love .ody-left-arm { animation: ody-love-shield 2.4s ease-in-out infinite; }
  .ody-state-love .ody-right-arm { animation: ody-love-arm 2.4s ease-in-out infinite; }
  .ody-state-love .ody-crest { animation: ody-love-crest 2.4s ease-in-out infinite; }
  .ody-state-love .ody-float-heart.h1 { animation: ody-float-heart 2.4s ease-out infinite 0s; }
  .ody-state-love .ody-float-heart.h2 { animation: ody-float-heart 2.4s ease-out infinite 0.7s; }
  .ody-state-love .ody-float-heart.h3 { animation: ody-float-heart 2.4s ease-out infinite 1.4s; }

  @keyframes ody-love-sway {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25%      { transform: translateY(-6px) rotate(-4deg); }
    50%      { transform: translateY(-1px) rotate(0deg); }
    75%      { transform: translateY(-6px) rotate(4deg); }
  }
  @keyframes ody-heart-beat {
    0%, 100% { transform: scale(1); }
    22%      { transform: scale(1.18); }
    42%      { transform: scale(0.96); }
    62%      { transform: scale(1.12); }
  }
  @keyframes ody-love-shield { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(7deg) translateY(-4px); } }
  @keyframes ody-love-arm { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-7deg) translateY(-4px); } }
  @keyframes ody-love-crest { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-6deg); } 75% { transform: rotate(6deg); } }
  @keyframes ody-float-heart {
    0%       { transform: translateY(16px) scale(0.4); opacity: 0; }
    25%      { transform: translateY(2px) scale(1.05); opacity: 1; }
    75%      { transform: translateY(-20px) scale(0.9); opacity: 0.85; }
    100%     { transform: translateY(-32px) scale(0.5); opacity: 0; }
  }

  /* =========================================================
     7. SURPRISED (Snappy startle hop, wide eyes, exclamation pop)
     ========================================================= */
  .ody-state-surprised .ody-character { animation: ody-surprised-hop 2.4s cubic-bezier(0.25, 0.8, 0.25, 1) infinite; }
  .ody-state-surprised .ody-right-arm { animation: ody-surprised-arm 2.4s ease-out infinite; }
  .ody-state-surprised .ody-left-arm { animation: ody-surprised-shield 2.4s ease-out infinite; }
  .ody-state-surprised .ody-mouth-surprised { animation: ody-surprised-mouth 2.4s ease-out infinite; }
  .ody-state-surprised .ody-crest { animation: ody-surprised-crest 2.4s ease-out infinite; }
  .ody-state-surprised .ody-shadow { animation: ody-surprised-shadow 2.4s ease-out infinite; }
  .ody-state-surprised .ody-exclaim.e1 { animation: ody-exclaim-pop 2.4s cubic-bezier(0.2, 1.3, 0.4, 1) infinite; }
  .ody-state-surprised .ody-exclaim.e2 { animation: ody-exclaim-pop 2.4s cubic-bezier(0.2, 1.3, 0.4, 1) infinite 0.08s; }

  @keyframes ody-surprised-hop {
    0%, 100% { transform: translateY(0) scale(1, 1); }
    8%       { transform: translateY(4px) scale(1.04, 0.95); }
    20%      { transform: translateY(-18px) scale(0.95, 1.07); }
    34%      { transform: translateY(3px) scale(1.04, 0.96); }
    46%, 85% { transform: translateY(0) scale(1, 1); }
  }
  @keyframes ody-surprised-arm { 0%, 46%, 100% { transform: rotate(0deg); } 20% { transform: rotate(-16deg) translateY(-4px); } }
  @keyframes ody-surprised-shield { 0%, 46%, 100% { transform: rotate(0deg); } 20% { transform: rotate(14deg) translateY(-4px); } }
  @keyframes ody-surprised-mouth { 0%, 48%, 100% { transform: scale(1); } 20% { transform: scale(1.22, 1.28); } }
  @keyframes ody-surprised-crest { 0%, 48%, 100% { transform: rotate(0deg); } 18% { transform: rotate(-10deg); } 34% { transform: rotate(4deg); } }
  @keyframes ody-surprised-shadow { 0%, 46%, 100% { transform: scale(1); opacity: 0.10; } 20% { transform: scale(0.78); opacity: 0.06; } }
  @keyframes ody-exclaim-pop {
    0%, 8%   { transform: scale(0) translateY(10px); opacity: 0; }
    22%      { transform: scale(1.15) translateY(-4px); opacity: 1; }
    58%      { transform: scale(1) translateY(-4px); opacity: 1; }
    78%, 100%{ transform: scale(0.6) translateY(-12px); opacity: 0; }
  }

  /* =========================================================
     8. SLEEP (Deep slow breathing, gentle nod, floating Zzz)
     ========================================================= */
  .ody-state-sleep .ody-upper { animation: ody-sleep-breathe 4.2s ease-in-out infinite; }
  .ody-state-sleep .ody-mouth-sleep { animation: ody-sleep-mouth 4.2s ease-in-out infinite; }
  .ody-state-sleep .ody-right-arm { animation: ody-sleep-arm 4.2s ease-in-out infinite; }
  .ody-state-sleep .ody-left-arm { animation: ody-sleep-shield 4.2s ease-in-out infinite; }
  .ody-state-sleep .ody-crest { animation: ody-sleep-crest 4.2s ease-in-out infinite; }
  .ody-state-sleep .ody-zzz.z1 { animation: ody-zzz-float 3.6s ease-out infinite 0s; }
  .ody-state-sleep .ody-zzz.z2 { animation: ody-zzz-float 3.6s ease-out infinite 1.1s; }
  .ody-state-sleep .ody-zzz.z3 { animation: ody-zzz-float 3.6s ease-out infinite 2.2s; }

  @keyframes ody-sleep-breathe {
    0%, 100% { transform: translateY(4px) rotate(2deg) scale(1.015, 0.98); }
    50%      { transform: translateY(-2px) rotate(-1deg) scale(0.99, 1.02); }
  }
  @keyframes ody-sleep-mouth { 0%, 100% { transform: scale(0.85); } 50% { transform: scale(1.25, 1.35); } }
  @keyframes ody-sleep-arm { 0%, 100% { transform: rotate(9deg) translateY(3px); } 50% { transform: rotate(6deg) translateY(0px); } }
  @keyframes ody-sleep-shield { 0%, 100% { transform: rotate(-6deg) translateY(3px); } 50% { transform: rotate(-3deg) translateY(0px); } }
  @keyframes ody-sleep-crest { 0%, 100% { transform: rotate(5deg); } 50% { transform: rotate(1deg); } }
  @keyframes ody-zzz-float {
    0%       { transform: translate(0, 14px) scale(0.45); opacity: 0; }
    25%      { transform: translate(4px, 0px) scale(1); opacity: 0.95; }
    75%      { transform: translate(12px, -18px) scale(1.05); opacity: 0.75; }
    100%     { transform: translate(16px, -28px) scale(0.8); opacity: 0; }
  }

  /* =========================================================
     9. COOL (Confident swagger nod + animated shades sheen)
     ========================================================= */
  .ody-state-cool .ody-upper { animation: ody-cool-nod 2.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
  .ody-state-cool .ody-shades-glint { animation: ody-shades-shine 2.8s ease-in-out infinite; }
  .ody-state-cool .ody-right-arm { animation: ody-cool-spear 2.8s ease-in-out infinite; }
  .ody-state-cool .ody-left-arm { animation: ody-cool-shield 2.8s ease-in-out infinite; }
  .ody-state-cool .ody-crest-sail { animation: ody-sail-breeze 2.8s ease-in-out infinite; }

  @keyframes ody-cool-nod {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25%      { transform: translateY(-5px) rotate(-2.5deg); }
    45%      { transform: translateY(1px) rotate(1deg); }
    70%      { transform: translateY(-4px) rotate(2deg); }
  }
  @keyframes ody-shades-shine {
    0%, 35%  { transform: translateX(0px) skewX(-22deg); opacity: 0; }
    42%      { opacity: 0.65; }
    68%      { transform: translateX(135px) skewX(-22deg); opacity: 0.65; }
    75%, 100%{ transform: translateX(150px) skewX(-22deg); opacity: 0; }
  }
  @keyframes ody-cool-spear { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-6deg) translateY(-3px); } }
  @keyframes ody-cool-shield { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(5deg) translateY(-2px); } }

  /* =========================================================
     10. LOADING / MARCHING (Accurate 2-leg run cycle + arm swing)
     ========================================================= */
  .ody-state-loading .ody-character { animation: ody-run-bounce 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-upper { animation: ody-run-lean 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-leg-left { animation: ody-run-leg-l 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-leg-right { animation: ody-run-leg-r 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-left-arm { animation: ody-run-arm-l 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-right-arm { animation: ody-run-arm-r 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-crest-sail { animation: ody-run-sail 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-shadow { animation: ody-run-shadow 0.68s ease-in-out infinite; }
  .ody-state-loading .ody-speed.sp1 { animation: ody-speed-line 0.68s linear infinite 0s; }
  .ody-state-loading .ody-speed.sp2 { animation: ody-speed-line 0.68s linear infinite 0.22s; }
  .ody-state-loading .ody-speed.sp3 { animation: ody-speed-line 0.68s linear infinite 0.44s; }

  @keyframes ody-run-bounce {
    0%, 50%, 100% { transform: translateY(0px); }
    25%, 75%      { transform: translateY(-10px); }
  }
  @keyframes ody-run-lean {
    0%, 100% { transform: rotate(5.5deg); }
    50%      { transform: rotate(3.5deg); }
  }
  @keyframes ody-run-leg-l {
    0%, 100% { transform: rotate(-20deg) translateY(-4px); }
    50%      { transform: rotate(18deg) translateY(2px); }
  }
  @keyframes ody-run-leg-r {
    0%, 100% { transform: rotate(18deg) translateY(2px); }
    50%      { transform: rotate(-20deg) translateY(-4px); }
  }
  @keyframes ody-run-arm-l {
    0%, 100% { transform: rotate(12deg); }
    50%      { transform: rotate(-12deg); }
  }
  @keyframes ody-run-arm-r {
    0%, 100% { transform: rotate(-12deg); }
    50%      { transform: rotate(10deg); }
  }
  @keyframes ody-run-sail {
    0%, 100% { transform: skewX(-10deg) scaleX(1.04); }
    50%      { transform: skewX(-4deg) scaleX(0.98); }
  }
  @keyframes ody-run-shadow {
    0%, 50%, 100% { transform: scaleX(1.04); opacity: 0.12; }
    25%, 75%      { transform: scaleX(0.84); opacity: 0.07; }
  }
  @keyframes ody-speed-line {
    0%       { transform: translateX(26px) scaleX(0.4); opacity: 0; }
    30%      { opacity: 0.9; }
    100%     { transform: translateX(-34px) scaleX(1.1); opacity: 0; }
  }

  /* Pause utility */
  .ody-paused * { animation-play-state: paused !important; }

  /* Respect OS reduced-motion preference */
  @media (prefers-reduced-motion: reduce) {
    .ody-svg * { animation: none !important; }
  }
`;

// 1. Write 10 standalone, self-contained animated SVG files
for (const state of STATES) {
  const uid = `ody-${state}`;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -36 492 544" width="492" height="544" class="ody-svg ody-state-${state}" role="img" aria-label="Ody mascot ${state} animation">
  <style><![CDATA[${ANIMATION_CSS}]]></style>
  ${buildOdyRig(uid)}
</svg>
`;
  fs.writeFileSync(path.join(SVG_DIR, `ody-${state}.svg`), svg, 'utf8');
}

// 2. Write zero-dependency Web Component (ody-mascot.js)
const stateListLiteral = JSON.stringify(STATES);
const webComponent = `/**
 * <ody-mascot> Web Component
 * Zero-dependency animated SVG mascot for web apps (10 expressions & animations).
 *
 * Usage:
 *   <script type="module" src="./ody-mascot.js"></script>
 *   <ody-mascot state="wave" size="220"></ody-mascot>
 *
 * States:
 *   "wave" | "happy" | "celebrate" | "thinking" | "concerned" |
 *   "love" | "surprised" | "sleep" | "cool" | "loading"
 */

const VALID_STATES = ${stateListLiteral};

const ODY_CSS = \`
  :host {
    display: inline-block;
    line-height: 0;
    user-select: none;
    -webkit-user-select: none;
  }
  :host([interactive]) {
    cursor: pointer;
  }
  svg {
    display: block;
    width: 100%;
    height: auto;
  }
  ${ANIMATION_CSS.replace(/`/g, '\\`')}
\`;

const ODY_RIG_HTML = \`${buildOdyRig('ody-wc').replace(/`/g, '\\`')}\`;

export class OdyMascot extends HTMLElement {
  static get observedAttributes() {
    return ['state', 'size', 'paused', 'interactive'];
  }

  constructor() {
    super();
    this._root = this.attachShadow({ mode: 'open' });
    this._root.innerHTML = \`
      <style>\${ODY_CSS}</style>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -36 492 544" class="ody-svg ody-state-happy" role="img" aria-label="Ody mascot">
        \${ODY_RIG_HTML}
      </svg>
    \`;
    this._svg = this._root.querySelector('svg');
    this._tempTimer = null;

    this.addEventListener('click', () => {
      if (!this.hasAttribute('interactive')) return;
      const current = this.state;
      const next = current === 'wave' ? 'celebrate' : 'wave';
      this.trigger(next, 2400);
    });
  }

  connectedCallback() {
    this._sync();
  }

  attributeChangedCallback() {
    this._sync();
  }

  get state() {
    return this.getAttribute('state') || 'happy';
  }

  set state(val) {
    this.setAttribute('state', val);
  }

  /** Temporarily play an animation (e.g. "wave", "celebrate", "love") then revert */
  trigger(tempState, durationMs = 2200) {
    const prev = this._baseState || this.state;
    this._baseState = prev;
    this.state = tempState;
    clearTimeout(this._tempTimer);
    this._tempTimer = setTimeout(() => {
      this.state = prev;
      this._baseState = null;
    }, durationMs);
  }

  _sync() {
    const st = VALID_STATES.includes(this.state) ? this.state : 'happy';
    const paused = this.hasAttribute('paused');
    this._svg.setAttribute('class', \`ody-svg ody-state-\${st}\${paused ? ' ody-paused' : ''}\`);
    this._svg.setAttribute('aria-label', \`Ody mascot \${st}\`);

    const size = this.getAttribute('size');
    if (size) {
      this.style.width = /^\\d+$/.test(size) ? \`\${size}px\` : size;
    }
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('ody-mascot')) {
  customElements.define('ody-mascot', OdyMascot);
}
`;
fs.writeFileSync(path.join(OUT_DIR, 'ody-mascot.js'), webComponent, 'utf8');

// 3. Write React / TypeScript component (OdyMascot.tsx)
const reactComponent = `import React, { useId } from 'react';

export type OdyState =
  | 'wave'
  | 'happy'
  | 'celebrate'
  | 'thinking'
  | 'concerned'
  | 'love'
  | 'surprised'
  | 'sleep'
  | 'cool'
  | 'loading';

export interface OdyMascotProps {
  /** Active mascot expression & animation */
  state?: OdyState;
  /** Width in pixels or CSS size string (default: 200) */
  size?: number | string;
  /** Pause CSS animations */
  paused?: boolean;
  /** Optional click handler */
  onClick?: () => void;
  /** Additional className */
  className?: string;
  /** Accessible label */
  ariaLabel?: string;
}

const STYLE_TEXT = \`${ANIMATION_CSS.replace(/`/g, '\\`')}\`;

export const OdyMascot: React.FC<OdyMascotProps> = ({
  state = 'happy',
  size = 200,
  paused = false,
  onClick,
  className = '',
  ariaLabel,
}) => {
  const uid = useId().replace(/:/g, '');
  const width = typeof size === 'number' ? \`\${size}px\` : size;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-20 -36 492 544"
      style={{ width, height: 'auto', display: 'inline-block', cursor: onClick ? 'pointer' : undefined }}
      className={\`ody-svg ody-state-\${state}\${paused ? ' ody-paused' : ''} \${className}\`.trim()}
      role="img"
      aria-label={ariaLabel ?? \`Ody mascot \${state}\`}
      onClick={onClick}
      dangerouslySetInnerHTML={{
        __html: \`<style>\${STYLE_TEXT}</style>${buildOdyRig('__UID__').replace(/`/g, '\\`')}\`.replaceAll('__UID__', uid),
      }}
    />
  );
};

export default OdyMascot;
`;
fs.writeFileSync(path.join(OUT_DIR, 'OdyMascot.tsx'), reactComponent, 'utf8');

console.log(`Generated ${STATES.length} standalone SVGs, ody-mascot.js, and OdyMascot.tsx successfully!`);
