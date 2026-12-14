<div align="center">
  <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-wave.svg?v=2" width="180" alt="Ody mascot waving" />
  <h1>Ody Mascot Animations</h1>
  <p>
    Smooth, resolution-independent <strong>60fps animated SVG</strong> mascot assets for web apps.<br />
    Zero dependencies · 10 expressive states · Standalone SVGs, Web Component &amp; React/TSX.
  </p>
</div>

---

## Live Expression Gallery

All 10 animations below are pure vector SVGs rendered live directly from `./svg/`:

<table>
  <tr>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-wave.svg?v=2" width="130" alt="Ody Wave" /><br />
      <strong><code>wave</code></strong><br />
      <sub>Onboarding &amp; greetings</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-happy.svg?v=2" width="130" alt="Ody Happy" /><br />
      <strong><code>happy</code></strong><br />
      <sub>Default idle &amp; blink</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-celebrate.svg?v=2" width="130" alt="Ody Celebrate" /><br />
      <strong><code>celebrate</code></strong><br />
      <sub>Success &amp; milestones</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-thinking.svg?v=2" width="130" alt="Ody Thinking" /><br />
      <strong><code>thinking</code></strong><br />
      <sub>AI &amp; pondering states</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-concerned.svg?v=2" width="130" alt="Ody Concerned" /><br />
      <strong><code>concerned</code></strong><br />
      <sub>Errors &amp; warnings</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-love.svg?v=2" width="130" alt="Ody Love" /><br />
      <strong><code>love</code></strong><br />
      <sub>Likes &amp; thank-you</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-surprised.svg?v=2" width="130" alt="Ody Surprised" /><br />
      <strong><code>surprised</code></strong><br />
      <sub>Alerts &amp; announcements</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-sleep.svg?v=2" width="130" alt="Ody Sleep" /><br />
      <strong><code>sleep</code></strong><br />
      <sub>Offline &amp; maintenance</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-cool.svg?v=2" width="130" alt="Ody Cool" /><br />
      <strong><code>cool</code></strong><br />
      <sub>Pro &amp; all-set states</sub>
    </td>
    <td align="center" width="20%">
      <img src="https://raw.githubusercontent.com/KagoShinji/ody-mascot-animations/main/svg/ody-loading.svg?v=2" width="130" alt="Ody Loading" /><br />
      <strong><code>loading</code></strong><br />
      <sub>Progress &amp; uploads</sub>
    </td>
  </tr>
</table>

---

## Brand Color Palette

Every vector asset uses Ody's exact sampled palette so animations blend seamlessly with your brand UI:

| Token | Color | Hex Code | Usage |
| :--- | :---: | :--- | :--- |
| **Ody Navy** | ![#152839](https://placehold.co/18x18/152839/152839.png) | `#152839` | Outer capsule body, mast, spear shaft, shield rim, eyes, brows, shades, meander key |
| **Ody Orange** | ![#ff6f07](https://placehold.co/18x18/ff6f07/ff6f07.png) | `#ff6f07` | Inner capsule ring, crest sail, spearhead, belt band, sandal straps, hearts, sparkles |
| **Ody Cream** | ![#f9f8f3](https://placehold.co/18x18/f9f8f3/f9f8f3.png) | `#f9f8f3` | Face &amp; torso fill, shield inner disc |
| **Blush Peach** | ![#fbc8a0](https://placehold.co/18x18/fbc8a0/fbc8a0.png) | `#fbc8a0` | Cheek blush &amp; floating heart accent |
| **Sweat Blue** | ![#8fb8e0](https://placehold.co/18x18/8fb8e0/8fb8e0.png) | `#8fb8e0` | Animated sweat drop (`concerned`) |

---

## Quick Start for Web Apps

### 1. Standalone Animated SVG (Zero JS)
Drop any file from `./svg/` straight into an `<img>` tag or CSS background:
```html
<img src="./svg/ody-wave.svg" width="180" alt="Ody waving" />
```

### 2. Web Component (Vanilla HTML, Vue, Svelte, Astro)
```html
<script type="module" src="./ody-mascot.js"></script>
<ody-mascot state="wave" size="200" interactive></ody-mascot>
```

Switch states dynamically in JavaScript:
```js
const ody = document.querySelector('ody-mascot');
ody.state = 'loading';            // switch permanently
ody.trigger('celebrate', 2200);   // play temporarily, then revert
```

### 3. React / Next.js / TypeScript
```tsx
import { OdyMascot } from './OdyMascot';

export function WelcomeBanner() {
  return <OdyMascot state="wave" size={180} />;
}
```

Available `state` values:
`'wave' | 'happy' | 'celebrate' | 'thinking' | 'concerned' | 'love' | 'surprised' | 'sleep' | 'cool' | 'loading'`

---

## Social Media & Video Editing Assets (1080×1080 @ 60fps)

All 10 animations are pre-rendered as exact seamless **60fps looping HD videos** (`1080×1080`, ground shadow removed for clean compositing) in two ready-to-edit formats:

| Format | Folder | Codec / Spec | Best For |
| :--- | :--- | :--- | :--- |
| **Transparent WebM** | [`./video/transparent-webm/`](./video/transparent-webm/) | VP9 + Alpha (`yuva420p`), 1080×1080 @ 60fps | CapCut Desktop, DaVinci Resolve, OBS / Streamlabs, After Effects, `<video>` overlays (zero keying needed) |
| **Green Screen MP4** | [`./video/green-screen-mp4/`](./video/green-screen-mp4/) | H.264 (`yuv420p`) on `#00ff00`, 1080×1080 @ 60fps | CapCut Mobile, Premiere Pro, Final Cut Pro, Canva, Instagram Reels / TikTok / Shorts editors (apply Chroma Key — Ody has zero green pixels for razor-sharp keying) |

Every state has a matching file in both folders:
`ody-wave`, `ody-happy`, `ody-celebrate`, `ody-thinking`, `ody-concerned`, `ody-love`, `ody-surprised`, `ody-sleep`, `ody-cool`, `ody-loading` (`.webm` and `.mp4`).

---

## Local Preview & Customization

```bash
# Preview all 10 states in the interactive showcase
npm run preview

# Edit colors, keyframes, or add states in build.mjs, then regenerate all outputs
npm run build
```

## Accessibility

All standalone SVGs and components automatically respect `@media (prefers-reduced-motion: reduce)`.
