# Ody Mascot Animations

Smooth, resolution-independent, 60fps animated SVG assets reconstructed pixel-accurately from the Ody expression PNGs (`happy`, `celebrate`, `thinking`, `concerned`) plus a dedicated `wave` greeting animation.

## Included Expressions & Animations (10 States)

- `svg/ody-wave.svg` — Friendly shoulder-pivoted waving animation with spear follow-through, body lean, crest sway, and eye blink.
- `svg/ody-happy.svg` — Organic breathing idle loop with natural eye blink and gentle crest breeze.
- `svg/ody-celebrate.svg` — Anticipation crouch, joyful jump, spear/shield cheer, leg kick, landing squash, and sparkle bursts.
- `svg/ody-thinking.svg` — Contemplative tilt, scanning eyes, raised eyebrow, subtle foot tap, and pulsing thought dots.
- `svg/ody-concerned.svg` — Defensive huddle, shield guard, nervous shiver, glancing eyes, and looping sweat drop.
- `svg/ody-love.svg` — Pulsing heart eyes, joyful sway, and floating hearts (great for likes & thank-you screens).
- `svg/ody-surprised.svg` — Snappy startle hop, wide eyes, arched brows, and popping exclamation marks (alerts & announcements).
- `svg/ody-sleep.svg` — Slow calming breathing loop, peaceful closed eyes, and floating `Zzz` (offline & maintenance).
- `svg/ody-cool.svg` — Sleek sunglasses with animated specular sheen, confident nod, and smirk (Pro / all-set states).
- `svg/ody-loading.svg` — Smooth 2-leg running cycle with counter-swinging arms, forward lean, and speed lines (progress & uploads).

### Components & Tooling
- `ody-mascot.js` — Zero-dependency `<ody-mascot>` Web Component for any HTML/Vue/Svelte/vanilla web app.
- `OdyMascot.tsx` — Ready-to-use React + TypeScript component.
- `index.html` — Interactive preview & playground.
- `build.mjs` — Source generator script (edit colors, timing, or keyframes and run `node build.mjs` to regenerate all outputs).

## Usage in Web Apps

### 1. Standalone SVG (`<img>` or CSS)
Works anywhere with zero JavaScript:
```html
<img src="./svg/ody-wave.svg" width="180" alt="Ody waving" />
```

### 2. Web Component (Vanilla HTML / Vue / Svelte / Astro)
```html
<script type="module" src="./ody-mascot.js"></script>
<ody-mascot state="wave" size="200" interactive></ody-mascot>
```
Programmatic state changes:
```js
const ody = document.querySelector('ody-mascot');
ody.state = 'thinking';       // switch permanently
ody.trigger('celebrate', 2200); // play temporarily, then revert
```

### 3. React / Next.js / TypeScript
```tsx
import { OdyMascot } from './OdyMascot';

export function WelcomeBanner() {
  return <OdyMascot state="wave" size={180} />;
}
```

## Accessibility
All SVGs and components respect `@media (prefers-reduced-motion: reduce)` automatically.
