/**
 * <odyssey-icon> Web Component
 * Zero-dependency animated SVG brand icon & logo suite for web apps.
 *
 * Usage:
 *   <script type="module" src="./odyssey-icon.js"></script>
 *   <odyssey-icon variant="app-icon-pulse" size="128"></odyssey-icon>
 *   <odyssey-icon variant="monogram-loader" size="160"></odyssey-icon>
 */

const OD_CSS = `
  :host {
    display: inline-block;
    line-height: 0;
    user-select: none;
    -webkit-user-select: none;
  }
  svg {
    display: block;
    width: 100%;
    height: auto;
  }
  
  .od-svg { overflow: visible; }
  .od-unit-o { transform-origin: 368px 515px; }
  .od-unit-d { transform-origin: 600px 515px; }
  .od-unit-c { transform-origin: 832px 515px; }
  .od-mast { transform-origin: 561px 638px; }
  .od-sail-wing { transform-origin: 577px 511px; }
  .od-fav-d { transform-origin: 600px 515px; }
  .od-fav-mast { transform-origin: 561px 656px; }
  .od-fav-sail { transform-origin: 572px 512px; }
  .od-squircle-wrap { transform-origin: 512px 512px; }
  .od-fav-wrap { transform-origin: 256px 256px; }

  /* 1. APP ICON PULSE (Ambient maritime sail billow + orange rim shimmer + glass sheen) */
  .od-anim-app-pulse .od-sail-wing { animation: od-sail-billow 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
  .od-anim-app-pulse .od-rim-o { animation: ody-rim-shimmer 3.2s ease-in-out infinite 0s; }
  .od-anim-app-pulse .od-rim-d { animation: ody-rim-shimmer 3.2s ease-in-out infinite 0.22s; }
  .od-anim-app-pulse .od-rim-c { animation: ody-rim-shimmer 3.2s ease-in-out infinite 0.44s; }
  .od-anim-app-pulse .od-sheen { animation: od-sheen-sweep 3.2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }

  @keyframes od-sail-billow {
    0%, 100% { transform: scaleX(1) skewY(0deg); }
    45%      { transform: scaleX(1.075) skewY(-2.4deg) translateX(2px); }
    72%      { transform: scaleX(0.97) skewY(1.2deg); }
  }
  @keyframes ody-rim-shimmer {
    0%, 100% { opacity: 1; }
    35%      { opacity: 0.62; }
    65%      { opacity: 1; }
  }
  @keyframes od-sheen-sweep {
    0%, 58%  { transform: translateX(-1150px) skewX(-24deg); opacity: 0; }
    65%      { opacity: 0.16; }
    92%      { transform: translateX(1350px) skewX(-24deg); opacity: 0.16; }
    100%     { transform: translateX(1450px) skewX(-24deg); opacity: 0; }
  }

  /* 2. APP ICON INTRO (Sleek splash reveal: squircle -> O-D-C cascade -> sail unfurl) */
  .od-anim-app-intro .od-squircle-wrap { animation: od-squircle-in 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-app-intro .od-unit-o { animation: od-letter-cascade 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.08s; }
  .od-anim-app-intro .od-unit-d { animation: od-letter-cascade 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.16s; }
  .od-anim-app-intro .od-unit-c { animation: od-letter-cascade 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.24s; }
  .od-anim-app-intro .od-mast { animation: od-mast-rise 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-app-intro .od-sail-wing { animation: od-sail-unfurl 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-app-intro .od-sheen { animation: od-sheen-intro 3.4s ease-out infinite; }

  @keyframes od-squircle-in {
    0%       { transform: scale(0.86); opacity: 0; }
    16%, 88% { transform: scale(1); opacity: 1; }
    100%     { transform: scale(0.96); opacity: 0; }
  }
  @keyframes od-letter-cascade {
    0%, 6%   { transform: translateY(38px) scale(0.9); opacity: 0; }
    24%, 86% { transform: translateY(0) scale(1); opacity: 1; }
    98%, 100%{ transform: translateY(-10px) scale(0.97); opacity: 0; }
  }
  @keyframes od-mast-rise {
    0%, 16%  { transform: scaleY(0); opacity: 0; }
    32%, 86% { transform: scaleY(1); opacity: 1; }
    98%, 100%{ transform: scaleY(1); opacity: 0; }
  }
  @keyframes od-sail-unfurl {
    0%, 24%  { transform: scaleX(0) skewY(4deg); opacity: 0; }
    42%      { transform: scaleX(1.06) skewY(-2deg); opacity: 1; }
    54%, 86% { transform: scaleX(1) skewY(0deg); opacity: 1; }
    98%, 100%{ transform: scaleX(1); opacity: 0; }
  }
  @keyframes od-sheen-intro {
    0%, 44%  { transform: translateX(-1150px) skewX(-24deg); opacity: 0; }
    52%      { opacity: 0.18; }
    74%      { transform: translateX(1350px) skewX(-24deg); opacity: 0.18; }
    80%, 100%{ transform: translateX(1450px) skewX(-24deg); opacity: 0; }
  }

  /* 3. FAVICON SAIL (Compact icon & mobile loader: billowing sail + gentle buoyancy) */
  .od-anim-fav-sail .od-fav-sail { animation: od-fav-billow 2.4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
  .od-anim-fav-sail .od-fav-d { animation: od-fav-buoy 2.4s ease-in-out infinite; }
  .od-anim-fav-sail .od-fav-sheen { animation: od-fav-sheen 2.4s ease-in-out infinite; }

  @keyframes od-fav-billow {
    0%, 100% { transform: scaleX(1) skewY(0deg); }
    45%      { transform: scaleX(1.09) skewY(-3deg) translateX(2px); }
    75%      { transform: scaleX(0.96) skewY(1.4deg); }
  }
  @keyframes od-fav-buoy {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-7px); }
  }
  @keyframes od-fav-sheen {
    0%, 55%  { transform: translateX(-600px) skewX(-24deg); opacity: 0; }
    64%      { opacity: 0.16; }
    92%      { transform: translateX(700px) skewX(-24deg); opacity: 0.16; }
    100%     { transform: translateX(760px) skewX(-24deg); opacity: 0; }
  }

  /* 4. MONOGRAM LOADER (Rhythmic O -> D -> C wave + sailing breeze) */
  .od-anim-mono-loader .od-unit-o { animation: od-wave-lift 1.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite 0s; }
  .od-anim-mono-loader .od-unit-d { animation: od-wave-lift 1.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite 0.16s; }
  .od-anim-mono-loader .od-unit-c { animation: od-wave-lift 1.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite 0.32s; }
  .od-anim-mono-loader .od-sail-wing { animation: od-sail-billow 1.8s ease-in-out infinite 0.16s; }
  .od-anim-mono-loader .od-rim-o { animation: od-loader-rim 1.8s ease-in-out infinite 0s; }
  .od-anim-mono-loader .od-rim-d { animation: od-loader-rim 1.8s ease-in-out infinite 0.16s; }
  .od-anim-mono-loader .od-rim-c { animation: od-loader-rim 1.8s ease-in-out infinite 0.32s; }

  @keyframes od-wave-lift {
    0%, 100% { transform: translateY(0) scale(1); }
    35%      { transform: translateY(-24px) scale(1.025); }
    70%      { transform: translateY(3px) scale(0.992); }
  }
  @keyframes od-loader-rim {
    0%, 100% { opacity: 0.82; }
    35%      { opacity: 1; }
    70%      { opacity: 0.72; }
  }

  /* 5. MONOGRAM REVEAL (Staggered architectural assemble + sail unfurl) */
  .od-anim-mono-reveal .od-unit-o { animation: od-letter-cascade 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite 0s; }
  .od-anim-mono-reveal .od-unit-d { animation: od-letter-cascade 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.10s; }
  .od-anim-mono-reveal .od-unit-c { animation: od-letter-cascade 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.20s; }
  .od-anim-mono-reveal .od-mast { animation: od-mast-rise 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-mono-reveal .od-sail-wing { animation: od-sail-unfurl 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }

  /* 6. HORIZONTAL INTRO (Monogram assemble + clipped wordmark glide-in) */
  .od-anim-horiz-intro .od-unit-o { animation: od-letter-cascade 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite 0s; }
  .od-anim-horiz-intro .od-unit-d { animation: od-letter-cascade 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.08s; }
  .od-anim-horiz-intro .od-unit-c { animation: od-letter-cascade 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.16s; }
  .od-anim-horiz-intro .od-mast { animation: od-mast-rise 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-horiz-intro .od-sail-wing { animation: od-sail-unfurl 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-horiz-intro .od-wordmark-h { animation: od-wordmark-slide-h 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }

  @keyframes od-wordmark-slide-h {
    0%, 20%  { transform: translateX(-110px); opacity: 0; }
    42%, 86% { transform: translateX(0); opacity: 1; }
    98%, 100%{ transform: translateX(24px); opacity: 0; }
  }

  /* 7. STACKED INTRO (Monogram assemble + wordmark rise from baseline) */
  .od-anim-stack-intro .od-unit-o { animation: od-letter-cascade 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite 0s; }
  .od-anim-stack-intro .od-unit-d { animation: od-letter-cascade 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.08s; }
  .od-anim-stack-intro .od-unit-c { animation: od-letter-cascade 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite 0.16s; }
  .od-anim-stack-intro .od-mast { animation: od-mast-rise 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-stack-intro .od-sail-wing { animation: od-sail-unfurl 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .od-anim-stack-intro .od-wordmark-s { animation: od-wordmark-rise-s 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }

  @keyframes od-wordmark-rise-s {
    0%, 22%  { transform: translateY(48px); opacity: 0; }
    44%, 86% { transform: translateY(0); opacity: 1; }
    98%, 100%{ transform: translateY(16px); opacity: 0; }
  }

  .od-paused * { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .od-svg * { animation: none !important; }
  }

`;

const VARIANTS = {
  "app-icon-pulse": { viewBox: "0 0 1024 1024", animClass: "od-anim-app-pulse", label: "App Icon (Pulse Loop)", body: `
      <defs>
        <clipPath id="od-wc-app-icon-pulse-sq"><rect width="1024" height="1024" rx="225"/></clipPath>
      </defs>
      <g class="od-squircle-wrap" clip-path="url(#od-wc-app-icon-pulse-sq)">
        <rect width="1024" height="1024" rx="225" fill="#152839"/>
        <g transform="translate(153.60 336.70) scale(0.9739)">
          
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#F9F8F3" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#F9F8F3" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>
        </g>
        <rect class="od-sheen" x="0" y="-120" width="220" height="1264" fill="#FFFFFF" opacity="0"/>
      </g>` },
  "app-icon-intro": { viewBox: "0 0 1024 1024", animClass: "od-anim-app-intro", label: "App Icon (Splash Intro)", body: `
      <defs>
        <clipPath id="od-wc-app-icon-intro-sq"><rect width="1024" height="1024" rx="225"/></clipPath>
      </defs>
      <g class="od-squircle-wrap" clip-path="url(#od-wc-app-icon-intro-sq)">
        <rect width="1024" height="1024" rx="225" fill="#152839"/>
        <g transform="translate(153.60 336.70) scale(0.9739)">
          
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#F9F8F3" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#F9F8F3" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>
        </g>
        <rect class="od-sheen" x="0" y="-120" width="220" height="1264" fill="#FFFFFF" opacity="0"/>
      </g>` },
  "favicon-sail": { viewBox: "0 0 512 512", animClass: "od-anim-fav-sail", label: "Favicon / Compact Sail", body: `
      <defs>
        <clipPath id="od-wc-favicon-sail-fav"><rect width="512" height="512" rx="113"/></clipPath>
      </defs>
      <g class="od-fav-wrap" clip-path="url(#od-wc-favicon-sail-fav)">
        <rect width="512" height="512" rx="113" fill="#152839"/>
        <g transform="translate(-273.07 -198.12) scale(0.8818)">
          <g class="od-fav-d">
            <path fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
            <path class="od-fav-mast" fill="#FF6F07" d="M550.1 393.0 H572.1 V656.0 H550.1 Z"/>
            <path class="od-fav-sail" fill="#FF6F07" d="M572.1 409.0 C648.9 459.4 673.0 554.6 646.1 615.0 H572.1 Z"/>
          </g>
        </g>
        <rect class="od-fav-sheen" x="0" y="-60" width="120" height="632" fill="#FFFFFF" opacity="0"/>
      </g>` },
  "monogram-loader": { viewBox: "-24 -44 784 448", animClass: "od-anim-mono-loader", label: "Monogram Loader (Light)", body: `
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#152839" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#152839" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#152839" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>` },
  "monogram-loader-dark": { viewBox: "-24 -44 784 448", animClass: "od-anim-mono-loader", label: "Monogram Loader (Dark)", body: `
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#F9F8F3" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#F9F8F3" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>` },
  "monogram-reveal": { viewBox: "-24 -44 784 448", animClass: "od-anim-mono-reveal", label: "Monogram Reveal (Light)", body: `
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#152839" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#152839" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#152839" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>` },
  "monogram-reveal-dark": { viewBox: "-24 -44 784 448", animClass: "od-anim-mono-reveal", label: "Monogram Reveal (Dark)", body: `
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#F9F8F3" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#F9F8F3" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>` },
  "horizontal-intro": { viewBox: "-24 -44 1896 448", animClass: "od-anim-horiz-intro", label: "Horizontal Logo Intro (Light)", body: `
      <defs>
        <clipPath id="od-wc-horizontal-intro-wm"><rect x="790" y="80" width="1080" height="200"/></clipPath>
      </defs>
      
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#152839" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#152839" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#152839" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>
      <g clip-path="url(#od-wc-horizontal-intro-wm)">
        <path class="od-wordmark-h" fill="#152839" d="M816 179.92Q816 164.14 823.43 151.58Q830.86 139.02 843.5 131.97Q856.14 124.93 871.3 124.93Q886.47 124.93 899.11 131.97Q911.74 139.02 919.02 151.58Q926.3 164.14 926.3 179.92Q926.3 195.7 918.94 208.34Q911.59 220.98 899.03 228.03Q886.47 235.07 871.3 235.07Q856.14 235.07 843.5 228.03Q830.86 220.98 823.43 208.34Q816 195.7 816 179.92ZM899.64 179.92Q899.64 165.68 891.91 157.17Q884.17 148.67 871.3 148.67Q858.28 148.67 850.54 157.1Q842.81 165.52 842.81 179.92Q842.81 194.17 850.54 202.67Q858.28 211.17 871.3 211.17Q884.17 211.17 891.91 202.6Q899.64 194.02 899.64 179.92Z M1086.88 180.23Q1086.88 196.01 1079.91 208.26Q1072.94 220.52 1060.15 227.26Q1047.36 234 1030.51 234H990.22V126.46H1030.51Q1047.51 126.46 1060.23 133.2Q1072.94 139.94 1079.91 152.12Q1086.88 164.3 1086.88 180.23ZM1060.23 180.23Q1060.23 165.37 1051.96 157.1Q1043.68 148.83 1028.82 148.83H1016.42V211.33H1028.82Q1043.68 211.33 1051.96 203.21Q1060.23 195.09 1060.23 180.23Z M1249 126.46 1211.78 198.46V234H1185.58V198.46L1148.36 126.46H1178.08L1198.91 171.5L1219.59 126.46Z M1309.56 201.83H1337.44Q1338.05 207.8 1341.57 210.94Q1345.1 214.09 1350.76 214.09Q1356.58 214.09 1359.96 211.4Q1363.33 208.72 1363.33 203.97Q1363.33 199.99 1360.64 197.39Q1357.96 194.78 1354.06 193.1Q1350.15 191.41 1342.95 189.27Q1332.53 186.05 1325.95 182.83Q1319.36 179.62 1314.61 173.34Q1309.86 167.06 1309.86 156.94Q1309.86 141.93 1320.74 133.43Q1331.61 124.93 1349.08 124.93Q1366.85 124.93 1377.73 133.43Q1388.6 141.93 1389.37 157.1H1361.03Q1360.72 151.89 1357.2 148.9Q1353.67 145.91 1348.16 145.91Q1343.41 145.91 1340.5 148.44Q1337.59 150.97 1337.59 155.72Q1337.59 160.93 1342.49 163.84Q1347.39 166.75 1357.81 170.12Q1368.23 173.64 1374.74 176.86Q1381.25 180.08 1386 186.2Q1390.75 192.33 1390.75 201.98Q1390.75 211.17 1386.07 218.68Q1381.4 226.19 1372.52 230.63Q1363.63 235.07 1351.53 235.07Q1339.73 235.07 1330.39 231.24Q1321.04 227.41 1315.45 219.91Q1309.86 212.4 1309.56 201.83Z M1454.36 201.83H1482.24Q1482.86 207.8 1486.38 210.94Q1489.9 214.09 1495.57 214.09Q1501.39 214.09 1504.76 211.4Q1508.13 208.72 1508.13 203.97Q1508.13 199.99 1505.45 197.39Q1502.77 194.78 1498.86 193.1Q1494.96 191.41 1487.76 189.27Q1477.34 186.05 1470.75 182.83Q1464.17 179.62 1459.42 173.34Q1454.67 167.06 1454.67 156.94Q1454.67 141.93 1465.55 133.43Q1476.42 124.93 1493.89 124.93Q1511.66 124.93 1522.53 133.43Q1533.41 141.93 1534.18 157.1H1505.84Q1505.53 151.89 1502.01 148.9Q1498.48 145.91 1492.97 145.91Q1488.22 145.91 1485.31 148.44Q1482.4 150.97 1482.4 155.72Q1482.4 160.93 1487.3 163.84Q1492.2 166.75 1502.62 170.12Q1513.04 173.64 1519.55 176.86Q1526.06 180.08 1530.81 186.2Q1535.55 192.33 1535.55 201.98Q1535.55 211.17 1530.88 218.68Q1526.21 226.19 1517.32 230.63Q1508.44 235.07 1496.34 235.07Q1484.54 235.07 1475.2 231.24Q1465.85 227.41 1460.26 219.91Q1454.67 212.4 1454.36 201.83Z M1626.29 147.45V169.2H1661.37V189.42H1626.29V213.01H1665.96V234H1600.09V126.46H1665.96V147.45Z M1828.08 126.46 1790.85 198.46V234H1764.66V198.46L1727.43 126.46H1757.15L1777.99 171.5L1798.67 126.46Z"/>
      </g>` },
  "horizontal-intro-dark": { viewBox: "-24 -44 1896 448", animClass: "od-anim-horiz-intro", label: "Horizontal Logo Intro (Dark)", body: `
      <defs>
        <clipPath id="od-wc-horizontal-intro-dark-wm"><rect x="790" y="80" width="1080" height="200"/></clipPath>
      </defs>
      
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#F9F8F3" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#F9F8F3" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>
      <g clip-path="url(#od-wc-horizontal-intro-dark-wm)">
        <path class="od-wordmark-h" fill="#F9F8F3" d="M816 179.92Q816 164.14 823.43 151.58Q830.86 139.02 843.5 131.97Q856.14 124.93 871.3 124.93Q886.47 124.93 899.11 131.97Q911.74 139.02 919.02 151.58Q926.3 164.14 926.3 179.92Q926.3 195.7 918.94 208.34Q911.59 220.98 899.03 228.03Q886.47 235.07 871.3 235.07Q856.14 235.07 843.5 228.03Q830.86 220.98 823.43 208.34Q816 195.7 816 179.92ZM899.64 179.92Q899.64 165.68 891.91 157.17Q884.17 148.67 871.3 148.67Q858.28 148.67 850.54 157.1Q842.81 165.52 842.81 179.92Q842.81 194.17 850.54 202.67Q858.28 211.17 871.3 211.17Q884.17 211.17 891.91 202.6Q899.64 194.02 899.64 179.92Z M1086.88 180.23Q1086.88 196.01 1079.91 208.26Q1072.94 220.52 1060.15 227.26Q1047.36 234 1030.51 234H990.22V126.46H1030.51Q1047.51 126.46 1060.23 133.2Q1072.94 139.94 1079.91 152.12Q1086.88 164.3 1086.88 180.23ZM1060.23 180.23Q1060.23 165.37 1051.96 157.1Q1043.68 148.83 1028.82 148.83H1016.42V211.33H1028.82Q1043.68 211.33 1051.96 203.21Q1060.23 195.09 1060.23 180.23Z M1249 126.46 1211.78 198.46V234H1185.58V198.46L1148.36 126.46H1178.08L1198.91 171.5L1219.59 126.46Z M1309.56 201.83H1337.44Q1338.05 207.8 1341.57 210.94Q1345.1 214.09 1350.76 214.09Q1356.58 214.09 1359.96 211.4Q1363.33 208.72 1363.33 203.97Q1363.33 199.99 1360.64 197.39Q1357.96 194.78 1354.06 193.1Q1350.15 191.41 1342.95 189.27Q1332.53 186.05 1325.95 182.83Q1319.36 179.62 1314.61 173.34Q1309.86 167.06 1309.86 156.94Q1309.86 141.93 1320.74 133.43Q1331.61 124.93 1349.08 124.93Q1366.85 124.93 1377.73 133.43Q1388.6 141.93 1389.37 157.1H1361.03Q1360.72 151.89 1357.2 148.9Q1353.67 145.91 1348.16 145.91Q1343.41 145.91 1340.5 148.44Q1337.59 150.97 1337.59 155.72Q1337.59 160.93 1342.49 163.84Q1347.39 166.75 1357.81 170.12Q1368.23 173.64 1374.74 176.86Q1381.25 180.08 1386 186.2Q1390.75 192.33 1390.75 201.98Q1390.75 211.17 1386.07 218.68Q1381.4 226.19 1372.52 230.63Q1363.63 235.07 1351.53 235.07Q1339.73 235.07 1330.39 231.24Q1321.04 227.41 1315.45 219.91Q1309.86 212.4 1309.56 201.83Z M1454.36 201.83H1482.24Q1482.86 207.8 1486.38 210.94Q1489.9 214.09 1495.57 214.09Q1501.39 214.09 1504.76 211.4Q1508.13 208.72 1508.13 203.97Q1508.13 199.99 1505.45 197.39Q1502.77 194.78 1498.86 193.1Q1494.96 191.41 1487.76 189.27Q1477.34 186.05 1470.75 182.83Q1464.17 179.62 1459.42 173.34Q1454.67 167.06 1454.67 156.94Q1454.67 141.93 1465.55 133.43Q1476.42 124.93 1493.89 124.93Q1511.66 124.93 1522.53 133.43Q1533.41 141.93 1534.18 157.1H1505.84Q1505.53 151.89 1502.01 148.9Q1498.48 145.91 1492.97 145.91Q1488.22 145.91 1485.31 148.44Q1482.4 150.97 1482.4 155.72Q1482.4 160.93 1487.3 163.84Q1492.2 166.75 1502.62 170.12Q1513.04 173.64 1519.55 176.86Q1526.06 180.08 1530.81 186.2Q1535.55 192.33 1535.55 201.98Q1535.55 211.17 1530.88 218.68Q1526.21 226.19 1517.32 230.63Q1508.44 235.07 1496.34 235.07Q1484.54 235.07 1475.2 231.24Q1465.85 227.41 1460.26 219.91Q1454.67 212.4 1454.36 201.83Z M1626.29 147.45V169.2H1661.37V189.42H1626.29V213.01H1665.96V234H1600.09V126.46H1665.96V147.45Z M1828.08 126.46 1790.85 198.46V234H1764.66V198.46L1727.43 126.46H1757.15L1777.99 171.5L1798.67 126.46Z"/>
      </g>` },
  "stacked-intro": { viewBox: "-24 -44 784 598", animClass: "od-anim-stack-intro", label: "Stacked Logo Intro (Light)", body: `
      <defs>
        <clipPath id="od-wc-stacked-intro-wm"><rect x="0" y="420" width="736" height="120"/></clipPath>
      </defs>
      
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#152839" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#152839" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#152839" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>
      <g clip-path="url(#od-wc-stacked-intro-wm)">
        <path class="od-wordmark-s" fill="#152839" d="M58.75 476.95Q58.75 467.31 63.29 459.63Q67.83 451.96 75.56 447.65Q83.28 443.34 92.55 443.34Q101.82 443.34 109.54 447.65Q117.26 451.96 121.71 459.63Q126.16 467.31 126.16 476.95Q126.16 486.6 121.66 494.32Q117.17 502.04 109.49 506.35Q101.82 510.66 92.55 510.66Q83.28 510.66 75.56 506.35Q67.83 502.04 63.29 494.32Q58.75 486.6 58.75 476.95ZM109.87 476.95Q109.87 468.25 105.14 463.05Q100.41 457.86 92.55 457.86Q84.59 457.86 79.86 463Q75.14 468.15 75.14 476.95Q75.14 485.66 79.86 490.86Q84.59 496.05 92.55 496.05Q100.41 496.05 105.14 490.81Q109.87 485.57 109.87 476.95Z M224.29 477.14Q224.29 486.78 220.03 494.27Q215.77 501.76 207.96 505.88Q200.14 510 189.84 510H165.22V444.28H189.84Q200.23 444.28 208 448.4Q215.77 452.52 220.03 459.96Q224.29 467.4 224.29 477.14ZM208 477.14Q208 468.06 202.95 463Q197.89 457.95 188.81 457.95H181.23V496.14H188.81Q197.89 496.14 202.95 491.18Q208 486.22 208 477.14Z M323.37 444.28 300.62 488.28V510H284.61V488.28L261.86 444.28H280.02L292.75 471.8L305.39 444.28Z M360.37 490.34H377.41Q377.78 493.99 379.94 495.91Q382.09 497.83 385.55 497.83Q389.11 497.83 391.17 496.19Q393.23 494.55 393.23 491.65Q393.23 489.22 391.59 487.63Q389.95 486.03 387.57 485Q385.18 483.97 380.78 482.66Q374.41 480.7 370.39 478.73Q366.36 476.77 363.46 472.93Q360.56 469.09 360.56 462.91Q360.56 453.74 367.2 448.54Q373.85 443.34 384.52 443.34Q395.38 443.34 402.03 448.54Q408.68 453.74 409.14 463H391.83Q391.64 459.82 389.49 458Q387.33 456.17 383.96 456.17Q381.06 456.17 379.28 457.71Q377.5 459.26 377.5 462.16Q377.5 465.34 380.5 467.12Q383.49 468.9 389.86 470.96Q396.23 473.11 400.2 475.08Q404.18 477.05 407.09 480.79Q409.99 484.54 409.99 490.43Q409.99 496.05 407.13 500.64Q404.28 505.23 398.85 507.94Q393.42 510.66 386.02 510.66Q378.81 510.66 373.1 508.31Q367.39 505.97 363.97 501.39Q360.56 496.8 360.37 490.34Z M448.86 490.34H465.9Q466.28 493.99 468.43 495.91Q470.58 497.83 474.05 497.83Q477.6 497.83 479.66 496.19Q481.72 494.55 481.72 491.65Q481.72 489.22 480.09 487.63Q478.45 486.03 476.06 485Q473.67 483.97 469.27 482.66Q462.91 480.7 458.88 478.73Q454.86 476.77 451.95 472.93Q449.05 469.09 449.05 462.91Q449.05 453.74 455.7 448.54Q462.34 443.34 473.02 443.34Q483.88 443.34 490.52 448.54Q497.17 453.74 497.64 463H480.32Q480.13 459.82 477.98 458Q475.83 456.17 472.46 456.17Q469.55 456.17 467.77 457.71Q466 459.26 466 462.16Q466 465.34 468.99 467.12Q471.99 468.9 478.35 470.96Q484.72 473.11 488.7 475.08Q492.68 477.05 495.58 480.79Q498.48 484.54 498.48 490.43Q498.48 496.05 495.63 500.64Q492.77 505.23 487.34 507.94Q481.91 510.66 474.51 510.66Q467.31 510.66 461.6 508.31Q455.89 505.97 452.47 501.39Q449.05 496.8 448.86 490.34Z M553.93 457.11V470.4H575.37V482.76H553.93V497.17H578.17V510H537.92V444.28H578.17V457.11Z M677.25 444.28 654.5 488.28V510H638.49V488.28L615.74 444.28H633.9L646.63 471.8L659.27 444.28Z"/>
      </g>` },
  "stacked-intro-dark": { viewBox: "-24 -44 784 598", animClass: "od-anim-stack-intro", label: "Stacked Logo Intro (Dark)", body: `
      <defs>
        <clipPath id="od-wc-stacked-intro-dark-wm"><rect x="0" y="420" width="736" height="120"/></clipPath>
      </defs>
      
    <g class="od-monogram" transform="translate(-232 -335)">
      <g class="od-unit od-unit-o">
        <path class="od-letter od-o" fill="#F9F8F3" fill-rule="evenodd" d="M360 335 H376 A128 128 0 0 1 504 463 V567 A128 128 0 0 1 376 695 H360 A128 128 0 0 1 232 567 V463 A128 128 0 0 1 360 335 Z M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z"/>
        <path class="od-rim od-rim-o" fill="#FF6F07" fill-rule="evenodd" d="M360 375 H376 A88 88 0 0 1 464 463 V567 A88 88 0 0 1 376 655 H360 A88 88 0 0 1 272 567 V463 A88 88 0 0 1 360 375 Z M360 393 H376 A70 70 0 0 1 446 463 V567 A70 70 0 0 1 376 637 H360 A70 70 0 0 1 290 567 V463 A70 70 0 0 1 360 393 Z"/>
      </g>
      <g class="od-unit od-unit-d">
        <path class="od-letter od-d" fill="#F9F8F3" fill-rule="evenodd" d="M528 335 H608 A128 128 0 0 1 736 463 V567 A128 128 0 0 1 608 695 H528 A64 64 0 0 1 464 631 V399 A64 64 0 0 1 528 335 Z M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z"/>
        <path class="od-rim od-rim-d" fill="#FF6F07" fill-rule="evenodd" d="M528 375 H608 A88 88 0 0 1 696 463 V567 A88 88 0 0 1 608 655 H528 A24 24 0 0 1 504 631 V399 A24 24 0 0 1 528 375 Z M528 393 H608 A70 70 0 0 1 678 463 V567 A70 70 0 0 1 608 637 H528 A6 6 0 0 1 522 631 V399 A6 6 0 0 1 528 393 Z"/>
        <g class="od-sail-group">
          <path class="od-mast" fill="#FF6F07" d="M554 419 H568 V638 H554 Z"/>
          <path class="od-sail-wing" fill="#FF6F07" d="M577 433 C642.52 476.92 679.96 559.88 655 589 H577 Z"/>
        </g>
      </g>
      <g class="od-unit od-unit-c">
        <path class="od-letter od-c" fill="#F9F8F3" fill-rule="evenodd" d="M968 463 A128 128 0 0 0 840 335 L824 335 A128 128 0 0 0 696 463 L696 567 A128 128 0 0 0 824 695 L840 695 A128 128 0 0 0 968 567 L928 567 A88 88 0 0 1 840 655 L824 655 A88 88 0 0 1 736 567 L736 463 A88 88 0 0 1 824 375 L840 375 A88 88 0 0 1 928 463 Z"/>
        <path class="od-rim od-rim-c" fill="#FF6F07" fill-rule="evenodd" d="M928 463 A88 88 0 0 0 840 375 L824 375 A88 88 0 0 0 736 463 L736 567 A88 88 0 0 0 824 655 L840 655 A88 88 0 0 0 928 567 L910 567 A70 70 0 0 1 840 637 L824 637 A70 70 0 0 1 754 567 L754 463 A70 70 0 0 1 824 393 L840 393 A70 70 0 0 1 910 463 Z"/>
      </g>
    </g>
      <g clip-path="url(#od-wc-stacked-intro-dark-wm)">
        <path class="od-wordmark-s" fill="#F9F8F3" d="M58.75 476.95Q58.75 467.31 63.29 459.63Q67.83 451.96 75.56 447.65Q83.28 443.34 92.55 443.34Q101.82 443.34 109.54 447.65Q117.26 451.96 121.71 459.63Q126.16 467.31 126.16 476.95Q126.16 486.6 121.66 494.32Q117.17 502.04 109.49 506.35Q101.82 510.66 92.55 510.66Q83.28 510.66 75.56 506.35Q67.83 502.04 63.29 494.32Q58.75 486.6 58.75 476.95ZM109.87 476.95Q109.87 468.25 105.14 463.05Q100.41 457.86 92.55 457.86Q84.59 457.86 79.86 463Q75.14 468.15 75.14 476.95Q75.14 485.66 79.86 490.86Q84.59 496.05 92.55 496.05Q100.41 496.05 105.14 490.81Q109.87 485.57 109.87 476.95Z M224.29 477.14Q224.29 486.78 220.03 494.27Q215.77 501.76 207.96 505.88Q200.14 510 189.84 510H165.22V444.28H189.84Q200.23 444.28 208 448.4Q215.77 452.52 220.03 459.96Q224.29 467.4 224.29 477.14ZM208 477.14Q208 468.06 202.95 463Q197.89 457.95 188.81 457.95H181.23V496.14H188.81Q197.89 496.14 202.95 491.18Q208 486.22 208 477.14Z M323.37 444.28 300.62 488.28V510H284.61V488.28L261.86 444.28H280.02L292.75 471.8L305.39 444.28Z M360.37 490.34H377.41Q377.78 493.99 379.94 495.91Q382.09 497.83 385.55 497.83Q389.11 497.83 391.17 496.19Q393.23 494.55 393.23 491.65Q393.23 489.22 391.59 487.63Q389.95 486.03 387.57 485Q385.18 483.97 380.78 482.66Q374.41 480.7 370.39 478.73Q366.36 476.77 363.46 472.93Q360.56 469.09 360.56 462.91Q360.56 453.74 367.2 448.54Q373.85 443.34 384.52 443.34Q395.38 443.34 402.03 448.54Q408.68 453.74 409.14 463H391.83Q391.64 459.82 389.49 458Q387.33 456.17 383.96 456.17Q381.06 456.17 379.28 457.71Q377.5 459.26 377.5 462.16Q377.5 465.34 380.5 467.12Q383.49 468.9 389.86 470.96Q396.23 473.11 400.2 475.08Q404.18 477.05 407.09 480.79Q409.99 484.54 409.99 490.43Q409.99 496.05 407.13 500.64Q404.28 505.23 398.85 507.94Q393.42 510.66 386.02 510.66Q378.81 510.66 373.1 508.31Q367.39 505.97 363.97 501.39Q360.56 496.8 360.37 490.34Z M448.86 490.34H465.9Q466.28 493.99 468.43 495.91Q470.58 497.83 474.05 497.83Q477.6 497.83 479.66 496.19Q481.72 494.55 481.72 491.65Q481.72 489.22 480.09 487.63Q478.45 486.03 476.06 485Q473.67 483.97 469.27 482.66Q462.91 480.7 458.88 478.73Q454.86 476.77 451.95 472.93Q449.05 469.09 449.05 462.91Q449.05 453.74 455.7 448.54Q462.34 443.34 473.02 443.34Q483.88 443.34 490.52 448.54Q497.17 453.74 497.64 463H480.32Q480.13 459.82 477.98 458Q475.83 456.17 472.46 456.17Q469.55 456.17 467.77 457.71Q466 459.26 466 462.16Q466 465.34 468.99 467.12Q471.99 468.9 478.35 470.96Q484.72 473.11 488.7 475.08Q492.68 477.05 495.58 480.79Q498.48 484.54 498.48 490.43Q498.48 496.05 495.63 500.64Q492.77 505.23 487.34 507.94Q481.91 510.66 474.51 510.66Q467.31 510.66 461.6 508.31Q455.89 505.97 452.47 501.39Q449.05 496.8 448.86 490.34Z M553.93 457.11V470.4H575.37V482.76H553.93V497.17H578.17V510H537.92V444.28H578.17V457.11Z M677.25 444.28 654.5 488.28V510H638.49V488.28L615.74 444.28H633.9L646.63 471.8L659.27 444.28Z"/>
      </g>` }
};

export class OdysseyIcon extends HTMLElement {
  static get observedAttributes() {
    return ['variant', 'size', 'paused'];
  }

  constructor() {
    super();
    this._root = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  get variant() {
    return this.getAttribute('variant') || 'app-icon-pulse';
  }

  set variant(val) {
    this.setAttribute('variant', val);
  }

  _render() {
    const key = VARIANTS[this.variant] ? this.variant : 'app-icon-pulse';
    const def = VARIANTS[key];
    const paused = this.hasAttribute('paused');
    const size = this.getAttribute('size');
    if (size) {
      this.style.width = /^\d+$/.test(size) ? `${size}px` : size;
    }
    this._root.innerHTML = `
      <style>${OD_CSS}</style>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="${def.viewBox}" class="od-svg ${def.animClass}${paused ? ' od-paused' : ''}" role="img" aria-label="Odyssey ${def.label}">
        ${def.body}
      </svg>
    `;
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('odyssey-icon')) {
  customElements.define('odyssey-icon', OdysseyIcon);
}
