/* ==========================================================================
   AMARILIS CHARACTER SYSTEM — Hero Greeting & Scroll-Following Reading Companion
   100% Cultural & Literary bespoke SVG artwork + expressive lip-sync & gaze
   ========================================================================== */

(function () {
  "use strict";

  const EXPRESSIONS = {
    hello:    { browLift: -2, eyeScaleY: 1.06, sparkle: true,  blush: 0.72, winkRight: false, smileCurve: 5,  headTilt: -2 },
    warm:     { browLift: 0,  eyeScaleY: 1.0,  sparkle: true,  blush: 0.55, winkRight: false, smileCurve: 4,  headTilt: 0 },
    happy:    { browLift: -2, eyeScaleY: 0.85, sparkle: true,  blush: 0.85, winkRight: false, smileCurve: 7,  headTilt: -3 },
    mystery:  { browLift: 1,  eyeScaleY: 0.82, sparkle: false, blush: 0.35, winkRight: false, smileCurve: 2,  headTilt: 3 },
    wink:     { browLift: -1, eyeScaleY: 1.0,  sparkle: true,  blush: 0.75, winkRight: true,  smileCurve: 6,  headTilt: -4 },
    surprise: { browLift: -4, eyeScaleY: 1.15, sparkle: true,  blush: 0.6,  winkRight: false, smileCurve: 3,  headTilt: 1 },
    book_look:{ browLift: 1,  eyeScaleY: 0.9,  sparkle: true,  blush: 0.48, winkRight: false, smileCurve: 4,  headTilt: -5 },
    excited:  { browLift: -3, eyeScaleY: 1.12, sparkle: true,  blush: 0.85, winkRight: false, smileCurve: 7,  headTilt: -2 },
    tender:   { browLift: 1,  eyeScaleY: 0.92, sparkle: false, blush: 0.65, winkRight: false, smileCurve: 3,  headTilt: 3 },
    serene:   { browLift: 0,  eyeScaleY: 0.88, sparkle: false, blush: 0.45, winkRight: false, smileCurve: 3,  headTilt: 1 },
    poetic:   { browLift: -1, eyeScaleY: 0.94, sparkle: true,  blush: 0.55, winkRight: false, smileCurve: 4,  headTilt: -3 }
  };

  function buildHeroSVG() {
    return `
      <svg id="heroSceneSvg" class="hero-scene-svg" viewBox="0 0 920 560" role="img" aria-label="Ilustración animada de la poetisa Amarilis saludando con su libro iluminado en el Parque de la Salud de Paucarbamba, Huánuco">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7edd9"/>
            <stop offset="55%" stop-color="#f2e2c6"/>
            <stop offset="100%" stop-color="#e9d3b0"/>
          </linearGradient>
          <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#87a69b"/>
            <stop offset="100%" stop-color="#5d8279"/>
          </linearGradient>
          <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4e8073"/>
            <stop offset="100%" stop-color="#2f5a53"/>
          </linearGradient>
          <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c9d6b3"/>
            <stop offset="100%" stop-color="#9cb588"/>
          </linearGradient>
          <linearGradient id="pathGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#eadbc2"/>
            <stop offset="100%" stop-color="#d7c2a1"/>
          </linearGradient>
          <radialGradient id="bookGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#ffe79e" stop-opacity="0.92"/>
            <stop offset="48%" stop-color="#f5b84d" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#f0a53a" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="shawlGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#293859"/>
            <stop offset="100%" stop-color="#18213d"/>
          </linearGradient>
          <linearGradient id="skirtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#285f6b"/>
            <stop offset="100%" stop-color="#1b3c4a"/>
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8d8c0"/>
            <stop offset="100%" stop-color="#ecc0a2"/>
          </linearGradient>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#18213d" flood-opacity="0.14"/>
          </filter>
        </defs>

        <!-- Sky & Warm Andean Sun -->
        <rect width="920" height="560" fill="url(#skyGrad)"/>
        <circle cx="152" cy="112" r="56" fill="#f7cf86" opacity="0.35"/>
        <circle cx="152" cy="112" r="36" fill="#fbe4b4" opacity="0.65"/>

        <!-- Soft Clouds -->
        <g fill="#fcf7eb" opacity="0.72">
          <path d="M90 135 q20-20 45-10 q18-16 42-6 q22 4 24 21 z"/>
          <path d="M645 92 q24-22 54-8 q20-16 46-4 q22 6 20 22 z"/>
        </g>

        <!-- Andean Horizon Hills (Huánuco Valley) -->
        <path d="M0 328 Q130 225 280 288 T560 272 T830 245 L920 275 L920 410 L0 410 Z" fill="url(#hillBack)" opacity="0.72"/>
        <path d="M0 356 Q190 272 370 322 T720 302 L920 326 L920 425 L0 425 Z" fill="url(#hillFront)" opacity="0.82"/>

        <!-- Park Meadow & Stone Walkway -->
        <path d="M0 385 Q460 352 920 390 L920 560 L0 560 Z" fill="url(#meadowGrad)"/>
        <path d="M235 560 Q360 445 450 412 Q530 438 685 560 Z" fill="url(#pathGrad)" stroke="#c7ae89" stroke-width="1.5"/>

        <!-- Park Trees (Parque de la Salud Nérida Mori de Fernández) -->
        <g class="park-tree-left">
          <path d="M92 418 C95 365 92 315 88 265" stroke="#5c4230" stroke-width="14" stroke-linecap="round" fill="none"/>
          <path d="M90 322 L54 282 M92 302 L126 268" stroke="#5c4230" stroke-width="7" stroke-linecap="round" fill="none"/>
          <circle cx="62" cy="244" r="44" fill="#3a6b5e"/>
          <circle cx="116" cy="240" r="46" fill="#467d6c"/>
          <circle cx="88" cy="206" r="52" fill="#528d79"/>
          <circle cx="72" cy="232" r="24" fill="#6aa58c" opacity="0.45"/>
        </g>

        <g class="park-tree-right">
          <path d="M812 426 C806 370 808 320 814 270" stroke="#5c4230" stroke-width="14" stroke-linecap="round" fill="none"/>
          <path d="M810 330 L772 288 M812 310 L848 274" stroke="#5c4230" stroke-width="7" stroke-linecap="round" fill="none"/>
          <circle cx="780" cy="248" r="44" fill="#3a6b5e"/>
          <circle cx="838" cy="246" r="42" fill="#467d6c"/>
          <circle cx="810" cy="208" r="50" fill="#548f7b"/>
          <circle cx="798" cy="228" r="22" fill="#6da890" opacity="0.45"/>
        </g>

        <!-- Colonial Park Bench & Lamp Hint -->
        <g transform="translate(650,356)" opacity="0.88">
          <rect x="0" y="14" width="96" height="9" rx="3" fill="#8b6242" stroke="#4f3622" stroke-width="1.3"/>
          <rect x="4" y="28" width="88" height="7" rx="2" fill="#9c704d" stroke="#4f3622" stroke-width="1.3"/>
          <rect x="-4" y="34" width="104" height="7" rx="3" fill="#775135" stroke="#4f3622" stroke-width="1.3"/>
          <path d="M12 14 V50 M84 14 V50" stroke="#24304a" stroke-width="4" stroke-linecap="round"/>
        </g>

        <!-- Amaranth Flowers & Park Foliage -->
        <g id="heroFlowers">
          <g transform="translate(175,455)">
            <path d="M0 24 Q-4 8 0 -4" stroke="#2f5a53" stroke-width="2.5" fill="none"/>
            <ellipse cx="-6" cy="10" rx="7" ry="3.5" transform="rotate(-25 -6 10)" fill="#4e8073"/>
            <circle cx="0" cy="-6" r="7" fill="#e5533d"/>
            <circle cx="0" cy="-6" r="3" fill="#f0a53a"/>
          </g>
          <g transform="translate(210,472)">
            <path d="M0 20 Q4 6 0 -5" stroke="#2f5a53" stroke-width="2.3" fill="none"/>
            <circle cx="0" cy="-6" r="6" fill="#d94432"/>
            <circle cx="0" cy="-6" r="2.5" fill="#fbd27a"/>
          </g>
          <g transform="translate(705,462)">
            <path d="M0 24 Q-4 8 0 -4" stroke="#2f5a53" stroke-width="2.5" fill="none"/>
            <ellipse cx="6" cy="11" rx="7" ry="3.5" transform="rotate(24 6 11)" fill="#4e8073"/>
            <circle cx="0" cy="-6" r="7" fill="#e5533d"/>
            <circle cx="0" cy="-6" r="3" fill="#f0a53a"/>
          </g>
          <g transform="translate(744,478)">
            <path d="M0 20 Q3 8 0 -4" stroke="#2f5a53" stroke-width="2.2" fill="none"/>
            <circle cx="0" cy="-5" r="5.5" fill="#f0a53a"/>
            <circle cx="0" cy="-5" r="2.2" fill="#e5533d"/>
          </g>
        </g>

        <!-- Colonial Ink Plinth / Pedestal Ribbon -->
        <ellipse cx="455" cy="496" rx="115" ry="20" fill="#18213d" opacity="0.16"/>

        <!-- ================================================================
             ANIMATED AMARILIS HERO FIGURE (Waving + Glowing Open Book)
             ================================================================ -->
        <g id="heroAmarilisRig" transform="translate(455, 290)" filter="url(#softShadow)">
          <!-- Flowing Colonial Skirt & Sash -->
          <path d="M-46 58 C-62 115 -78 168 -84 198 C-30 212 30 212 84 198 C78 168 62 115 46 58 Z" fill="url(#skirtGrad)" stroke="#18213d" stroke-width="2.2"/>
          <path d="M-24 66 C-34 118 -40 164 -42 203" stroke="#3f7f8e" stroke-width="1.8" fill="none" opacity="0.7"/>
          <path d="M24 66 C34 118 40 164 42 203" stroke="#3f7f8e" stroke-width="1.8" fill="none" opacity="0.7"/>
          <!-- Golden Hem Embroidery -->
          <path d="M-78 187 Q0 202 78 187" stroke="#f0a53a" stroke-width="2.4" stroke-dasharray="6 5" fill="none" opacity="0.88"/>

          <!-- Torso & Embroidered Colonial Blouse -->
          <path d="M-36 -6 C-42 18 -46 42 -46 60 Q0 68 46 60 C46 42 42 18 36 -6 Q0 -14 -36 -6 Z" fill="#fbf4e4" stroke="#18213d" stroke-width="2.2"/>
          <!-- Lace Collar & Waist Sash -->
          <path d="M-24 -6 Q0 16 24 -6" fill="none" stroke="#1aa3a1" stroke-width="2.4"/>
          <path d="M-45 50 Q0 60 45 50 L46 62 Q0 72 -46 62 Z" fill="#e5533d" stroke="#18213d" stroke-width="1.8"/>

          <!-- Indigo Shawl Draped Over Shoulders -->
          <path d="M-40 -6 C-56 6 -60 34 -48 64 C-32 54 -22 36 -20 12 Z" fill="url(#shawlGrad)" stroke="#18213d" stroke-width="2"/>
          <path d="M40 -6 C56 6 58 34 48 62 C32 52 22 36 20 12 Z" fill="url(#shawlGrad)" stroke="#18213d" stroke-width="2"/>

          <!-- Left Arm Holding Illuminated Open Book -->
          <g id="heroLeftArm">
            <path d="M-38 4 C-58 26 -64 56 -42 74 C-28 84 -12 80 -4 72" fill="none" stroke="url(#skinGrad)" stroke-width="14" stroke-linecap="round"/>
            <path d="M-38 4 C-58 26 -64 56 -42 74 C-28 84 -12 80 -4 72" fill="none" stroke="#18213d" stroke-width="2" stroke-linecap="round"/>
            <!-- Sleeve Cuff -->
            <path d="M-46 0 C-56 12 -60 28 -54 42 L-34 34 C-34 22 -32 10 -34 0 Z" fill="#fbf4e4" stroke="#18213d" stroke-width="2"/>
            <!-- Left Hand under Book -->
            <ellipse cx="-6" cy="72" rx="10" ry="7" fill="url(#skinGrad)" stroke="#18213d" stroke-width="1.8"/>
          </g>

          <!-- Illuminated Open Book (Glowing Golden Pages) -->
          <g id="heroOpenBook" class="hero-book-float" transform="translate(-8, 56)">
            <circle cx="0" cy="-6" r="56" fill="url(#bookGlow)" class="book-glow-aura"/>
            <!-- Book Cover -->
            <path d="M-48 8 L0 22 L48 8 L44 -14 L0 -2 L-44 -14 Z" fill="#5e3226" stroke="#18213d" stroke-width="2"/>
            <!-- Left & Right Parchment Pages -->
            <path d="M-43 4 Q-22 -5 0 14 L0 -12 Q-22 -26 -41 -16 Z" fill="#fffaf0" stroke="#18213d" stroke-width="1.7"/>
            <path d="M43 4 Q22 -5 0 14 L0 -12 Q22 -26 41 -16 Z" fill="#fdf3dc" stroke="#18213d" stroke-width="1.7"/>
            <!-- Engraved Verse Lines -->
            <g stroke="#b28246" stroke-width="1.4" stroke-linecap="round" opacity="0.85">
              <line x1="-33" y1="-12" x2="-10" y2="-7"/>
              <line x1="-34" y1="-6"  x2="-9"  y2="-1"/>
              <line x1="-35" y1="0"   x2="-11" y2="5"/>
              <line x1="10"  y1="-7"  x2="33"  y2="-12"/>
              <line x1="9"   y1="-1"  x2="34"  y2="-6"/>
              <line x1="11"  y1="5"   x2="35"  y2="0"/>
            </g>
            <!-- Floating Poetic Sparkles -->
            <g class="book-sparkles" fill="#f0a53a">
              <path d="M-24 -34 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2 z"/>
              <path d="M20 -42 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6-4 -4-1.6 4-1.6 z"/>
              <circle cx="3" cy="-48" r="2.2" fill="#1aa3a1"/>
            </g>
          </g>

          <!-- Right Arm WAVING Warmly in Greeting -->
          <g id="heroWavingArm" class="hero-wave-arm" transform="translate(36, 4)">
            <!-- Upper Arm + Sleeve -->
            <path d="M0 0 C22 -6 36 -22 44 -42" fill="none" stroke="#fbf4e4" stroke-width="18" stroke-linecap="round"/>
            <path d="M0 0 C22 -6 36 -22 44 -42" fill="none" stroke="#18213d" stroke-width="2" stroke-linecap="round"/>
            <!-- Forearm & Waving Hand Pivot -->
            <g class="hero-wave-hand" transform="translate(44, -42)">
              <path d="M0 0 C10 -18 14 -34 12 -48" fill="none" stroke="url(#skinGrad)" stroke-width="12" stroke-linecap="round"/>
              <path d="M0 0 C10 -18 14 -34 12 -48" fill="none" stroke="#18213d" stroke-width="1.8" stroke-linecap="round"/>
              <!-- Graceful Waving Hand -->
              <g transform="translate(12, -52) rotate(12)">
                <ellipse cx="0" cy="0" rx="8" ry="10" fill="url(#skinGrad)" stroke="#18213d" stroke-width="1.8"/>
                <path d="M-6 -4 L-9 -13 M-2 -7 L-3 -17 M3 -7 L4 -17 M7 -4 L10 -12" stroke="#18213d" stroke-width="2.1" stroke-linecap="round"/>
                <path d="M-7 2 L-14 -3" stroke="#18213d" stroke-width="2.1" stroke-linecap="round"/>
              </g>
            </g>
          </g>

          <!-- Neck & Colonial Head Group -->
          <g id="heroHeadGroup" class="hero-head-group" transform="translate(0, -16)">
            <!-- Back Hair Silhouette -->
            <ellipse cx="0" cy="-42" rx="43" ry="44" fill="#3a231c" stroke="#18213d" stroke-width="2.2"/>
            <!-- High Colonial Bun (Moño Colonial) + Golden Comb + Amaranth Flower -->
            <circle cx="0" cy="-96" r="22" fill="#3a231c" stroke="#18213d" stroke-width="2.2"/>
            <path d="M-16 -98 Q0 -110 16 -98" fill="none" stroke="#5b392e" stroke-width="2.4" stroke-linecap="round"/>
            <!-- Golden Peineta Comb -->
            <path d="M-18 -108 Q0 -124 18 -108 L14 -102 Q0 -112 -14 -102 Z" fill="#f0a53a" stroke="#18213d" stroke-width="1.6"/>
            <!-- Crimson Amaranth Blossom -->
            <g transform="translate(20, -88)">
              <circle cx="0" cy="0" r="10" fill="#e5533d" stroke="#18213d" stroke-width="1.5"/>
              <circle cx="-6" cy="-5" r="5" fill="#e5533d"/>
              <circle cx="6" cy="-4" r="5" fill="#d93829"/>
              <circle cx="0" cy="0" r="3.5" fill="#fbd27a"/>
            </g>
            <!-- Soft Hair Locks Framing Cheeks -->
            <path d="M-36 -46 C-42 -24 -40 -4 -30 12 C-24 2 -24 -16 -26 -32 Z" fill="#3a231c" stroke="#18213d" stroke-width="1.8"/>
            <path d="M36 -46 C42 -24 40 -4 30 12 C24 2 24 -16 26 -32 Z" fill="#3a231c" stroke="#18213d" stroke-width="1.8"/>

            <!-- Neck -->
            <rect x="-10" y="-12" width="20" height="22" rx="8" fill="url(#skinGrad)" stroke="#18213d" stroke-width="1.8"/>

            <!-- Face Oval -->
            <path d="M-32 -44 C-34 -72 -18 -84 0 -84 C18 -84 34 -72 32 -44 C30 -16 14 -2 0 -2 C-14 -2 -30 -16 -32 -44 Z" fill="url(#skinGrad)" stroke="#18213d" stroke-width="2.2"/>

            <!-- Hair Bangs / Parted Colonial Forehead -->
            <path d="M-33 -46 C-34 -74 -16 -86 0 -86 C16 -86 34 -74 33 -46 C26 -62 12 -68 0 -64 C-12 -68 -26 -62 -33 -46 Z" fill="#3a231c" stroke="#18213d" stroke-width="2"/>

            <!-- Cheek Blush -->
            <ellipse class="hero-blush-l" cx="-19" cy="-30" rx="7" ry="4" fill="#e5533d" opacity="0.28"/>
            <ellipse class="hero-blush-r" cx="19"  cy="-30" rx="7" ry="4" fill="#e5533d" opacity="0.28"/>

            <!-- Feminine Eyebrows -->
            <path id="heroBrowL" d="M-23 -53 Q-14 -59 -6 -54" fill="none" stroke="#2c1913" stroke-width="2.4" stroke-linecap="round"/>
            <path id="heroBrowR" d="M6 -54 Q14 -59 23 -53"  fill="none" stroke="#2c1913" stroke-width="2.4" stroke-linecap="round"/>

            <!-- Expressive Eyes with Eyelashes & Pupils -->
            <g id="heroEyes" class="char-eyes-blink">
              <!-- Left Eye -->
              <g id="heroEyeL" transform="translate(-14, -42)">
                <ellipse cx="0" cy="0" rx="7.5" ry="6.5" fill="#ffffff" stroke="#18213d" stroke-width="1.6"/>
                <g class="char-pupil" data-base-x="0" data-base-y="0">
                  <circle cx="0" cy="0" r="4.2" fill="#24304a"/>
                  <circle cx="1.6" cy="-1.6" r="1.5" fill="#ffffff"/>
                  <circle cx="-1.3" cy="1.5" r="0.8" fill="#ffffff" opacity="0.7"/>
                </g>
                <!-- Eyelashes -->
                <path d="M-7 -2 L-11 -6 M-4 -5 L-7 -9 M-1 -6 L-2 -10" stroke="#18213d" stroke-width="1.7" stroke-linecap="round"/>
              </g>
              <!-- Right Eye -->
              <g id="heroEyeR" transform="translate(14, -42)">
                <ellipse cx="0" cy="0" rx="7.5" ry="6.5" fill="#ffffff" stroke="#18213d" stroke-width="1.6"/>
                <g class="char-pupil" data-base-x="0" data-base-y="0">
                  <circle cx="0" cy="0" r="4.2" fill="#24304a"/>
                  <circle cx="1.6" cy="-1.6" r="1.5" fill="#ffffff"/>
                  <circle cx="-1.3" cy="1.5" r="0.8" fill="#ffffff" opacity="0.7"/>
                </g>
                <!-- Eyelashes -->
                <path d="M7 -2 L11 -6 M4 -5 L7 -9 M1 -6 L2 -10" stroke="#18213d" stroke-width="1.7" stroke-linecap="round"/>
              </g>
            </g>

            <!-- Delicate Nose -->
            <path d="M0 -40 Q2 -34 -1 -31" fill="none" stroke="#c88e6d" stroke-width="1.6" stroke-linecap="round"/>

            <!-- Articulated Mouth (Smile + Speech Lip-Sync) -->
            <g id="heroMouthGroup" transform="translate(0, -20)">
              <path id="heroMouthSmile" d="M-8 0 Q0 6 8 0" fill="none" stroke="#8e3b36" stroke-width="2.3" stroke-linecap="round"/>
              <ellipse id="heroMouthOpen" cx="0" cy="1" rx="6" ry="0.5" fill="#7c2724" stroke="#18213d" stroke-width="1.3" opacity="0"/>
            </g>

            <!-- Pearl Earrings -->
            <circle cx="-32" cy="-26" r="3.4" fill="#fffaf0" stroke="#c59b57" stroke-width="1.2"/>
            <circle cx="32"  cy="-26" r="3.4" fill="#fffaf0" stroke="#c59b57" stroke-width="1.2"/>
          </g>
        </g>

        <!-- Floating Petals & Fireflies -->
        <g id="heroPetalsLayer" class="hero-petals-layer">
          <ellipse class="petal p1" cx="260" cy="180" rx="5" ry="3" fill="#e5533d" opacity="0.72"/>
          <ellipse class="petal p2" cx="615" cy="155" rx="4.5" ry="2.8" fill="#f0a53a" opacity="0.72"/>
          <ellipse class="petal p3" cx="340" cy="240" rx="4" ry="2.5" fill="#e5533d" opacity="0.65"/>
          <ellipse class="petal p4" cx="725" cy="220" rx="5" ry="3" fill="#f0a53a" opacity="0.65"/>
          <circle  class="petal p5" cx="535" cy="195" r="2.6" fill="#1aa3a1" opacity="0.7"/>
        </g>

        <!-- Subtle Park Plaque Ribbon -->
        <g transform="translate(24, 508)">
          <rect x="0" y="0" width="338" height="32" rx="6" fill="rgba(249,242,229,0.9)" stroke="#cec0ad" stroke-width="1.3"/>
          <circle cx="16" cy="16" r="5" fill="#e5533d"/>
          <text x="30" y="20" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#18213d">
            PARQUE DE LA SALUD · PAUCARBAMBA · AMARILIS
          </text>
        </g>
      </svg>
    `;
  }

  function buildCompanionSVG() {
    return `
      <svg id="companionSvg" class="companion-svg" viewBox="0 0 210 250" role="img" aria-label="Amarilis leyendo su libro iluminado mientras sigue tu lectura">
        <defs>
          <radialGradient id="compBookGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#ffe79e" stop-opacity="0.95"/>
            <stop offset="60%" stop-color="#f0a53a" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#f0a53a" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="compSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8d8c0"/>
            <stop offset="100%" stop-color="#ecc0a2"/>
          </linearGradient>
          <linearGradient id="compShawl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#293859"/>
            <stop offset="100%" stop-color="#18213d"/>
          </linearGradient>
          <filter id="compShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#18213d" flood-opacity="0.16"/>
          </filter>
        </defs>

        <!-- Soft Parchment Halo Behind Companion -->
        <ellipse cx="108" cy="138" rx="86" ry="96" fill="#f6eddd" opacity="0.88" stroke="#cec0ad" stroke-width="1.5"/>

        <g id="compRig" transform="translate(110, 128)" filter="url(#compShadow)">
          <!-- Colonial Dress & Shawl (angled subtly left toward the story text) -->
          <path d="M-42 36 C-50 68 -56 96 -58 112 Q0 120 58 112 C56 96 50 68 42 36 Z" fill="#234e5a" stroke="#18213d" stroke-width="2"/>
          <path d="M-34 2 C-40 16 -42 30 -40 42 Q0 48 40 42 C42 30 40 16 34 2 Q0 -4 -34 2 Z" fill="#fbf4e4" stroke="#18213d" stroke-width="2"/>
          <path d="M-39 36 Q0 44 39 36 L41 44 Q0 52 -41 44 Z" fill="#e5533d" stroke="#18213d" stroke-width="1.5"/>
          <path d="M-36 2 C-48 14 -50 34 -40 52 C-26 44 -20 26 -18 8 Z" fill="url(#compShawl)" stroke="#18213d" stroke-width="1.8"/>
          <path d="M36 2 C48 14 50 34 40 52 C26 44 20 26 18 8 Z" fill="url(#compShawl)" stroke="#18213d" stroke-width="1.8"/>

          <!-- Head Group (tilted gently toward the left text) -->
          <g id="compHeadGroup" class="comp-head-group" transform="translate(-4, -8) rotate(-4)">
            <ellipse cx="0" cy="-38" rx="36" ry="37" fill="#3a231c" stroke="#18213d" stroke-width="2"/>
            <!-- Moño Colonial + Peineta + Amaranth Flower -->
            <circle cx="6" cy="-84" r="18" fill="#3a231c" stroke="#18213d" stroke-width="2"/>
            <path d="M-8 -94 Q6 -107 20 -94 L16 -88 Q6 -96 -4 -88 Z" fill="#f0a53a" stroke="#18213d" stroke-width="1.4"/>
            <g transform="translate(22, -77)">
              <circle cx="0" cy="0" r="8.5" fill="#e5533d" stroke="#18213d" stroke-width="1.4"/>
              <circle cx="0" cy="0" r="3" fill="#fbd27a"/>
            </g>
            <path d="M-30 -40 C-36 -20 -34 -2 -26 12 C-20 2 -20 -14 -22 -28 Z" fill="#3a231c" stroke="#18213d" stroke-width="1.6"/>
            <path d="M30 -40 C36 -20 34 -2 26 12 C20 2 20 -14 22 -28 Z" fill="#3a231c" stroke="#18213d" stroke-width="1.6"/>

            <!-- Neck & Face -->
            <rect x="-8" y="-12" width="16" height="18" rx="6" fill="url(#compSkin)" stroke="#18213d" stroke-width="1.6"/>
            <path d="M-27 -40 C-29 -64 -16 -74 -1 -74 C15 -74 28 -64 26 -40 C24 -16 12 -3 -1 -3 C-14 -3 -25 -16 -27 -40 Z" fill="url(#compSkin)" stroke="#18213d" stroke-width="2"/>
            <path d="M-28 -42 C-29 -66 -15 -76 0 -76 C15 -76 28 -66 27 -42 C21 -56 10 -61 0 -58 C-10 -61 -21 -56 -28 -42 Z" fill="#3a231c" stroke="#18213d" stroke-width="1.8"/>

            <!-- Blush -->
            <ellipse class="comp-blush-l" cx="-16" cy="-27" rx="5.8" ry="3.4" fill="#e5533d" opacity="0.3"/>
            <ellipse class="comp-blush-r" cx="14"  cy="-27" rx="5.8" ry="3.4" fill="#e5533d" opacity="0.3"/>

            <!-- Eyebrows -->
            <path id="compBrowL" d="M-20 -48 Q-12 -53 -5 -49" fill="none" stroke="#2c1913" stroke-width="2.1" stroke-linecap="round"/>
            <path id="compBrowR" d="M4 -49 Q11 -53 19 -48"   fill="none" stroke="#2c1913" stroke-width="2.1" stroke-linecap="round"/>

            <!-- Eyes LOOKING LEFT toward the story text -->
            <g id="compEyes" class="char-eyes-blink">
              <g id="compEyeL" transform="translate(-12, -38)">
                <ellipse cx="0" cy="0" rx="6.4" ry="5.5" fill="#ffffff" stroke="#18213d" stroke-width="1.5"/>
                <g class="comp-pupil" transform="translate(-2.2, 0.3)">
                  <circle cx="0" cy="0" r="3.6" fill="#24304a"/>
                  <circle cx="1.2" cy="-1.3" r="1.3" fill="#ffffff"/>
                </g>
                <path d="M-6 -2 L-9 -5 M-3 -4 L-5 -8" stroke="#18213d" stroke-width="1.5" stroke-linecap="round"/>
              </g>
              <g id="compEyeR" transform="translate(11, -38)">
                <ellipse cx="0" cy="0" rx="6.4" ry="5.5" fill="#ffffff" stroke="#18213d" stroke-width="1.5"/>
                <g class="comp-pupil" transform="translate(-2.2, 0.3)">
                  <circle cx="0" cy="0" r="3.6" fill="#24304a"/>
                  <circle cx="1.2" cy="-1.3" r="1.3" fill="#ffffff"/>
                </g>
                <path d="M6 -2 L9 -5 M3 -4 L5 -8" stroke="#18213d" stroke-width="1.5" stroke-linecap="round"/>
              </g>
            </g>

            <!-- Nose & Mouth -->
            <path d="M-2 -36 Q-4 -31 -1 -28" fill="none" stroke="#c88e6d" stroke-width="1.4" stroke-linecap="round"/>
            <g id="compMouthGroup" transform="translate(-1, -18)">
              <path id="compMouthSmile" d="M-7 0 Q0 5 7 0" fill="none" stroke="#8e3b36" stroke-width="2.1" stroke-linecap="round"/>
              <ellipse id="compMouthOpen" cx="0" cy="1" rx="5" ry="0.5" fill="#7c2724" stroke="#18213d" stroke-width="1.2" opacity="0"/>
            </g>
          </g>

          <!-- Both Arms Cradling Her Illuminated Open Book -->
          <g id="compBookCradle" class="comp-book-cradle" transform="translate(-10, 48)">
            <circle cx="0" cy="-6" r="46" fill="url(#compBookGlow)"/>
            <!-- Arms -->
            <path d="M-28 -36 C-42 -16 -44 6 -28 16" fill="none" stroke="url(#compSkin)" stroke-width="11" stroke-linecap="round"/>
            <path d="M-28 -36 C-42 -16 -44 6 -28 16" fill="none" stroke="#18213d" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M40 -36 C48 -14 44 8 28 16" fill="none" stroke="url(#compSkin)" stroke-width="11" stroke-linecap="round"/>
            <path d="M40 -36 C48 -14 44 8 28 16" fill="none" stroke="#18213d" stroke-width="1.8" stroke-linecap="round"/>

            <!-- Open Book Tilted Toward Viewer & Text -->
            <path d="M-42 10 L0 22 L42 10 L38 -12 L0 -1 L-38 -12 Z" fill="#5e3226" stroke="#18213d" stroke-width="1.8"/>
            <path d="M-38 6 Q-19 -4 0 13 L0 -10 Q-19 -22 -36 -14 Z" fill="#fffaf0" stroke="#18213d" stroke-width="1.5"/>
            <path d="M38 6 Q19 -4 0 13 L0 -10 Q19 -22 36 -14 Z" fill="#fdf3dc" stroke="#18213d" stroke-width="1.5"/>
            <g stroke="#b28246" stroke-width="1.2" stroke-linecap="round">
              <line x1="-29" y1="-10" x2="-8" y2="-5"/>
              <line x1="-30" y1="-4"  x2="-8" y2="1"/>
              <line x1="-30" y1="2"   x2="-9" y2="7"/>
              <line x1="8"   y1="-5"  x2="29" y2="-10"/>
              <line x1="8"   y1="1"   x2="30" y2="-4"/>
              <line x1="9"   y1="7"   x2="30" y2="2"/>
            </g>

            <!-- Hands Holding Book Edges -->
            <ellipse cx="-26" cy="12" rx="7" ry="5" fill="url(#compSkin)" stroke="#18213d" stroke-width="1.5"/>
            <ellipse cx="26"  cy="12" rx="7" ry="5" fill="url(#compSkin)" stroke="#18213d" stroke-width="1.5"/>

            <!-- Floating Music Notes (visible during Track IV) -->
            <g id="compMusicNotes" class="comp-music-notes" opacity="0">
              <text x="-38" y="-26" font-size="16" fill="#e5533d" font-weight="700">♪</text>
              <text x="26"  y="-34" font-size="18" fill="#1aa3a1" font-weight="700">♫</text>
              <text x="-4"  y="-44" font-size="14" fill="#f0a53a" font-weight="700">♩</text>
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  let heroMounted = false;
  let compMounted = false;
  let currentExpr = "hello";
  let currentGazeY = 0.2;
  let isMusicMode = false;

  function applyExpressionToRig(prefix, exprName) {
    const cfg = EXPRESSIONS[exprName] || EXPRESSIONS.warm;
    const browL = document.getElementById(`${prefix}BrowL`);
    const browR = document.getElementById(`${prefix}BrowR`);
    const eyeL = document.getElementById(`${prefix}EyeL`);
    const eyeR = document.getElementById(`${prefix}EyeR`);
    const smile = document.getElementById(`${prefix}MouthSmile`);

    if (prefix === "hero") {
      if (browL) browL.setAttribute("d", `M-23 ${-53 + cfg.browLift} Q-14 ${-59 + cfg.browLift} -6 ${-54 + cfg.browLift}`);
      if (browR) browR.setAttribute("d", `M6 ${-54 + cfg.browLift} Q14 ${-59 + cfg.browLift} 23 ${-53 + cfg.browLift}`);
      if (eyeL) eyeL.setAttribute("transform", `translate(-14, -42) scale(1, ${cfg.eyeScaleY})`);
      if (eyeR) eyeR.setAttribute("transform", `translate(14, -42) scale(1, ${cfg.winkRight ? 0.14 : cfg.eyeScaleY})`);
      if (smile) smile.setAttribute("d", `M-8 0 Q0 ${cfg.smileCurve} 8 0`);
    } else {
      if (browL) browL.setAttribute("d", `M-20 ${-48 + cfg.browLift} Q-12 ${-53 + cfg.browLift} -5 ${-49 + cfg.browLift}`);
      if (browR) browR.setAttribute("d", `M4 ${-49 + cfg.browLift} Q11 ${-53 + cfg.browLift} 19 ${-48 + cfg.browLift}`);
      if (eyeL) eyeL.setAttribute("transform", `translate(-12, -38) scale(1, ${cfg.eyeScaleY})`);
      if (eyeR) eyeR.setAttribute("transform", `translate(11, -38) scale(1, ${cfg.winkRight ? 0.14 : cfg.eyeScaleY})`);
      if (smile) smile.setAttribute("d", `M-7 0 Q0 ${cfg.smileCurve} 7 0`);
    }
  }

  function mountHero(containerEl) {
    if (!containerEl || heroMounted) return;
    containerEl.innerHTML = buildHeroSVG();
    heroMounted = true;

    // Gentle pointer gaze tracking on the hero stage
    const stage = containerEl.closest(".stage-hero-wrap") || containerEl;
    stage.addEventListener("pointermove", (ev) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((ev.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((ev.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      const dx = Math.max(-2.6, Math.min(2.6, nx * 2.4));
      const dy = Math.max(-1.8, Math.min(1.8, ny * 1.8));
      containerEl.querySelectorAll(".char-pupil").forEach((p) => {
        p.setAttribute("transform", `translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`);
      });
    });

    stage.addEventListener("pointerleave", () => {
      containerEl.querySelectorAll(".char-pupil").forEach((p) => {
        p.setAttribute("transform", "translate(0, 0)");
      });
    });
  }

  function mountCompanion(containerEl) {
    if (!containerEl || compMounted) return;
    containerEl.innerHTML = buildCompanionSVG();
    compMounted = true;
    setReadingGaze(0.2);
  }

  function setMood(exprName) {
    currentExpr = EXPRESSIONS[exprName] ? exprName : "warm";
    applyExpressionToRig("hero", currentExpr);
    applyExpressionToRig("comp", currentExpr);
  }

  function setReadingGaze(verticalOffset) {
    currentGazeY = Math.max(-1.4, Math.min(1.8, verticalOffset));
    const pupils = document.querySelectorAll("#companionSvg .comp-pupil");
    pupils.forEach((p) => {
      p.setAttribute("transform", `translate(-2.4, ${currentGazeY.toFixed(2)})`);
    });
  }

  function setSpeaking(isSpeaking, intensity, exprName) {
    if (exprName) setMood(exprName);
    const level = isSpeaking ? Math.max(0.15, Math.min(1, intensity || 0.5)) : 0;

    ["hero", "comp"].forEach((prefix) => {
      const mouthOpen = document.getElementById(`${prefix}MouthOpen`);
      const mouthSmile = document.getElementById(`${prefix}MouthSmile`);
      if (!mouthOpen || !mouthSmile) return;

      if (level > 0.08) {
        const ry = (1.1 + level * (prefix === "hero" ? 4.3 : 3.5)).toFixed(2);
        const rx = (3.8 + level * 2.0).toFixed(2);
        mouthOpen.setAttribute("ry", ry);
        mouthOpen.setAttribute("rx", rx);
        mouthOpen.setAttribute("opacity", "0.95");
        mouthSmile.setAttribute("opacity", "0.25");
      } else {
        mouthOpen.setAttribute("opacity", "0");
        mouthSmile.setAttribute("opacity", "1");
      }
    });
  }

  function setMusicMode(active) {
    isMusicMode = Boolean(active);
    const notes = document.getElementById("compMusicNotes");
    const compEl = document.getElementById("amarilisCompanion");
    if (notes) {
      notes.setAttribute("opacity", isMusicMode ? "1" : "0");
    }
    if (compEl) {
      compEl.classList.toggle("is-music-swaying", isMusicMode);
    }
    if (isMusicMode) {
      setMood("happy");
    }
  }

  window.AmarilisCharacter = {
    mountHero,
    mountCompanion,
    setMood,
    setReadingGaze,
    setSpeaking,
    setMusicMode
  };
})();
