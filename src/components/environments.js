export function renderWorldEnvironment(worldId = 1) {
  switch (Number(worldId)) {
    // =========================================================
    // WORLD 1 & HOME: IMMERSIVE 3D CARTOON VILLAGE
    // =========================================================
    case 1:
      return `
        <div class="env-backdrop env-3d env-village" aria-hidden="true">
          <div class="env-sky-wash sky-village"></div>
          <div class="env-light-beam beam-sunny"></div>

          <!-- FAR 3D SKY & DISTANT HILLS LAYER -->
          <div class="env-layer env-layer-far">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="vSunCore" cx="42%" cy="38%" r="58%">
                  <stop offset="0%" stop-color="#FFFDE7"/>
                  <stop offset="45%" stop-color="#FFE066"/>
                  <stop offset="100%" stop-color="#F59E0B"/>
                </radialGradient>
                <radialGradient id="vSunGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#FFF7AE" stop-opacity="0.72"/>
                  <stop offset="60%" stop-color="#FFD166" stop-opacity="0.22"/>
                  <stop offset="100%" stop-color="#FFD166" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="vCloudGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FFFFFF"/>
                  <stop offset="72%" stop-color="#F0F9FF"/>
                  <stop offset="100%" stop-color="#BAE6FD"/>
                </linearGradient>
                <linearGradient id="vFarHill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#86EFAC"/>
                  <stop offset="100%" stop-color="#34D399"/>
                </linearGradient>
                <linearGradient id="vMidHill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#6EE7B7"/>
                  <stop offset="55%" stop-color="#22C55E"/>
                  <stop offset="100%" stop-color="#15803D"/>
                </linearGradient>
              </defs>

              <!-- 3D Glowing Sun -->
              <circle cx="1285" cy="115" r="145" fill="url(#vSunGlow)"/>
              <circle cx="1285" cy="115" r="54" fill="url(#vSunCore)"/>

              <!-- 3D Fluffy Drifting Clouds -->
              <g class="cloud-drift-1">
                <ellipse cx="205" cy="170" rx="108" ry="20" fill="#7DD3FC" opacity="0.45"/>
                <path d="M98 158 Q112 112 158 118 Q182 80 228 96 Q262 78 292 108 Q326 112 326 144 Q326 164 296 164 L118 164 Q90 164 98 158 Z" fill="url(#vCloudGrad)"/>
                <ellipse cx="185" cy="118" rx="34" ry="18" fill="#FFFFFF" opacity="0.8"/>
              </g>

              <g class="cloud-drift-2">
                <ellipse cx="1010" cy="148" rx="92" ry="17" fill="#7DD3FC" opacity="0.42"/>
                <path d="M920 138 Q934 98 974 104 Q996 72 1036 88 Q1074 84 1094 114 Q1120 120 1116 140 Q1112 152 1086 152 L938 152 Q914 152 920 138 Z" fill="url(#vCloudGrad)"/>
              </g>

              <g class="cloud-drift-3">
                <ellipse cx="590" cy="110" rx="70" ry="13" fill="#7DD3FC" opacity="0.32"/>
                <path d="M522 102 Q534 74 564 78 Q582 56 612 68 Q640 66 654 88 Q672 92 668 106 Q664 114 644 114 L536 114 Q518 114 522 102 Z" fill="url(#vCloudGrad)"/>
              </g>

              <!-- Far Rolling 3D Green Hills -->
              <path d="M0 540 Q240 430 520 520 T1060 490 T1440 445 L1440 900 L0 900 Z" fill="url(#vFarHill)"/>
              <path d="M0 615 Q320 510 720 605 T1440 555 L1440 900 L0 900 Z" fill="url(#vMidHill)"/>
            </svg>
          </div>

          <!-- MID 3D CARTOON VILLAGE: HOUSES, TREES, FLOWERS & MEADOW -->
          <div class="env-layer env-layer-mid">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="vFrontMeadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#4ADE80"/>
                  <stop offset="65%" stop-color="#22C55E"/>
                  <stop offset="100%" stop-color="#15803D"/>
                </linearGradient>
                <radialGradient id="vTreeCrown" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#BBF7D0"/>
                  <stop offset="38%" stop-color="#22C55E"/>
                  <stop offset="100%" stop-color="#14532D"/>
                </radialGradient>
                <radialGradient id="vTreeCrownAlt" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#A7F3D0"/>
                  <stop offset="42%" stop-color="#10B981"/>
                  <stop offset="100%" stop-color="#064E3B"/>
                </radialGradient>
                <linearGradient id="vTrunk" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#B47B56"/>
                  <stop offset="55%" stop-color="#8B5A3C"/>
                  <stop offset="100%" stop-color="#5C3A21"/>
                </linearGradient>
                <linearGradient id="vRoofCoral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FF8585"/>
                  <stop offset="100%" stop-color="#DC2626"/>
                </linearGradient>
                <linearGradient id="vRoofPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#9F8BFF"/>
                  <stop offset="100%" stop-color="#4B31CC"/>
                </linearGradient>
              </defs>

              <!-- Foreground 3D Hills Sweeping Up Left & Right Margins -->
              <path d="M0 645 Q190 570 390 675 Q720 770 1050 675 Q1260 565 1440 635 L1440 900 L0 900 Z" fill="url(#vFrontMeadow)"/>
              <!-- Winding Sunny Village Path -->
              <path d="M620 900 Q670 815 745 775 T865 715" stroke="#FEF08A" stroke-width="58" stroke-linecap="round" opacity="0.55"/>

              <!-- LEFT 3D CARTOON COTTAGE -->
              <g transform="translate(36, 485)">
                <ellipse cx="92" cy="184" rx="94" ry="20" fill="#14532D" opacity="0.32"/>
                <!-- Chimney & Smoke -->
                <rect x="110" y="16" width="22" height="44" rx="4" fill="#F97316" stroke="#3A2E5C" stroke-width="3"/>
                <circle class="smoke-puff" cx="122" cy="-2" r="9" fill="#FFFFFF" opacity="0.72"/>
                <circle class="smoke-puff" cx="132" cy="-20" r="12" fill="#FFFFFF" opacity="0.5"/>
                <!-- 3D Walls -->
                <rect x="16" y="74" width="102" height="104" rx="10" fill="#FFF8E1" stroke="#3A2E5C" stroke-width="3.5"/>
                <polygon points="118,74 166,56 166,158 118,178" fill="#FDE68A" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
                <!-- 3D Overhanging Roof -->
                <polygon points="4,80 67,18 128,80" fill="url(#vRoofCoral)" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
                <polygon points="67,18 118,6 174,58 128,80" fill="#B91C1C" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
                <!-- Cozy Door & Glowing Windows -->
                <path d="M52 178 L52 128 C52 114 82 114 82 128 L82 178 Z" fill="#9C6644" stroke="#3A2E5C" stroke-width="3"/>
                <circle cx="75" cy="154" r="3" fill="#FFD166"/>
                <rect x="27" y="96" width="22" height="24" rx="6" fill="#BAE6FD" stroke="#3A2E5C" stroke-width="2.5"/>
                <rect x="86" y="96" width="22" height="24" rx="6" fill="#BAE6FD" stroke="#3A2E5C" stroke-width="2.5"/>
                <rect x="132" y="94" width="20" height="26" rx="5" fill="#FEF08A" stroke="#3A2E5C" stroke-width="2.5"/>
                <!-- Window Flower Box -->
                <rect x="24" y="118" width="28" height="9" rx="3" fill="#D97706" stroke="#3A2E5C" stroke-width="2"/>
                <circle cx="31" cy="116" r="4" fill="#FF6B9D"/>
                <circle cx="39" cy="115" r="4" fill="#FFD166"/>
                <circle cx="46" cy="116" r="4" fill="#FF6B9D"/>
              </g>

              <!-- RIGHT 3D CARTOON COTTAGE -->
              <g transform="translate(1224, 472)">
                <ellipse cx="92" cy="182" rx="92" ry="19" fill="#14532D" opacity="0.32"/>
                <polygon points="14,68 62,84 62,176 14,158" fill="#E9D5FF" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
                <rect x="62" y="84" width="102" height="92" rx="10" fill="#FFF5F8" stroke="#3A2E5C" stroke-width="3.5"/>
                <polygon points="52,88 113,26 174,88" fill="url(#vRoofPurple)" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
                <polygon points="12,68 62,14 113,26 52,88" fill="#3B239E" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
                <path d="M98 176 L98 130 C98 118 128 118 128 130 L128 176 Z" fill="#8B5A3C" stroke="#3A2E5C" stroke-width="3"/>
                <circle cx="121" cy="154" r="3" fill="#FFD166"/>
                <circle cx="82" cy="108" r="11" fill="#BAE6FD" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="144" cy="108" r="11" fill="#BAE6FD" stroke="#3A2E5C" stroke-width="2.5"/>
                <rect x="28" y="98" width="20" height="26" rx="5" fill="#FEF08A" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>

              <!-- 3D SWAYING CARTOON TREES -->
              <g class="tree-sway-1" transform="translate(198, 535)">
                <ellipse cx="48" cy="166" rx="46" ry="11" fill="#14532D" opacity="0.32"/>
                <path d="M38 164 L41 84 L55 84 L58 164 Z" fill="url(#vTrunk)" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="24" cy="72" r="32" fill="url(#vTreeCrownAlt)" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="70" cy="72" r="32" fill="url(#vTreeCrownAlt)" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="48" cy="46" r="38" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>

              <g class="tree-sway-2" transform="translate(1126, 520)">
                <ellipse cx="48" cy="172" rx="46" ry="11" fill="#14532D" opacity="0.32"/>
                <path d="M38 170 L41 88 L55 88 L58 170 Z" fill="url(#vTrunk)" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="22" cy="74" r="33" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="72" cy="74" r="33" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.5"/>
                <circle cx="48" cy="44" r="40" fill="url(#vTreeCrownAlt)" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>

              <g class="tree-sway-1" transform="translate(18, 668)">
                <ellipse cx="36" cy="128" rx="34" ry="8" fill="#14532D" opacity="0.3"/>
                <rect x="29" y="64" width="14" height="64" rx="4" fill="url(#vTrunk)" stroke="#3A2E5C" stroke-width="2"/>
                <circle cx="36" cy="44" r="34" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>

              <!-- 3D BUSHES & SWAYING COLOURFUL FLOWERS -->
              <g transform="translate(135, 755)">
                <ellipse cx="46" cy="42" rx="48" ry="10" fill="#14532D" opacity="0.28"/>
                <circle cx="24" cy="26" r="22" fill="url(#vTreeCrownAlt)" stroke="#3A2E5C" stroke-width="2.2"/>
                <circle cx="68" cy="26" r="22" fill="url(#vTreeCrownAlt)" stroke="#3A2E5C" stroke-width="2.2"/>
                <circle cx="46" cy="16" r="26" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.2"/>
              </g>

              <g transform="translate(1228, 742)">
                <ellipse cx="46" cy="42" rx="48" ry="10" fill="#14532D" opacity="0.28"/>
                <circle cx="24" cy="26" r="22" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.2"/>
                <circle cx="68" cy="26" r="22" fill="url(#vTreeCrown)" stroke="#3A2E5C" stroke-width="2.2"/>
                <circle cx="46" cy="16" r="26" fill="url(#vTreeCrownAlt)" stroke="#3A2E5C" stroke-width="2.2"/>
              </g>

              <!-- Swaying Foreground 3D Flowers -->
              <g class="flower-sway-1" transform="translate(86, 808)">
                <path d="M16 44 Q14 26 16 14" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
                <circle cx="9" cy="12" r="7" fill="#FF6B9D"/><circle cx="23" cy="12" r="7" fill="#FF6B9D"/>
                <circle cx="16" cy="5" r="7" fill="#FF85A1"/><circle cx="16" cy="19" r="7" fill="#FF85A1"/>
                <circle cx="16" cy="12" r="5.5" fill="#FFD166"/>
              </g>
              <g class="flower-sway-2" transform="translate(292, 822)">
                <path d="M16 40 Q18 24 16 14" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
                <circle cx="9" cy="12" r="6.5" fill="#A78BFA"/><circle cx="23" cy="12" r="6.5" fill="#A78BFA"/>
                <circle cx="16" cy="5" r="6.5" fill="#C4B5FD"/><circle cx="16" cy="19" r="6.5" fill="#C4B5FD"/>
                <circle cx="16" cy="12" r="5" fill="#FEF08A"/>
              </g>
              <g class="flower-sway-1" transform="translate(1118, 816)">
                <path d="M16 42 Q14 26 16 14" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
                <circle cx="9" cy="12" r="7" fill="#FFD166"/><circle cx="23" cy="12" r="7" fill="#FFD166"/>
                <circle cx="16" cy="5" r="7" fill="#FDE047"/><circle cx="16" cy="19" r="7" fill="#FDE047"/>
                <circle cx="16" cy="12" r="5" fill="#FF6B6B"/>
              </g>
              <g class="flower-sway-2" transform="translate(1338, 804)">
                <path d="M16 42 Q18 26 16 14" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
                <circle cx="9" cy="12" r="7" fill="#FFFFFF"/><circle cx="23" cy="12" r="7" fill="#FFFFFF"/>
                <circle cx="16" cy="5" r="7" fill="#F0F9FF"/><circle cx="16" cy="19" r="7" fill="#F0F9FF"/>
                <circle cx="16" cy="12" r="5.5" fill="#F59E0B"/>
              </g>
            </svg>
          </div>

          <!-- FLOATING 3D STARS & ALPHABET LETTERS -->
          <div class="env-layer env-layer-float">
            <span class="float-3d-prop p-v-letter-1">A</span>
            <span class="float-3d-prop p-v-letter-2">B</span>
            <span class="float-3d-prop p-v-letter-3">C</span>
            <span class="float-3d-prop p-v-star-1">★</span>
            <span class="float-3d-prop p-v-star-2">★</span>
          </div>
        </div>
      `;

    // =========================================================
    // WORLD 2: 3D MAGICAL ADVENTURE FOREST
    // =========================================================
    case 2:
      return `
        <div class="env-backdrop env-3d env-forest" aria-hidden="true">
          <div class="env-light-beam beam-forest"></div>
          <div class="env-layer env-layer-far">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="fHill1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#6EE7B7"/>
                  <stop offset="100%" stop-color="#059669"/>
                </linearGradient>
                <linearGradient id="fHill2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#34D399"/>
                  <stop offset="100%" stop-color="#047857"/>
                </linearGradient>
              </defs>
              <path d="M0 530 Q340 420 720 510 T1440 475 L1440 900 L0 900 Z" fill="url(#fHill1)" opacity="0.72"/>
              <path d="M0 635 Q440 535 960 615 T1440 585 L1440 900 L0 900 Z" fill="url(#fHill2)"/>
              <path d="M610 900 Q670 795 770 755 T920 675" stroke="#FEF08A" stroke-width="34" stroke-linecap="round" stroke-dasharray="18 24" opacity="0.65"/>
            </svg>
          </div>
          <div class="env-layer env-layer-mid">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="fCanopy" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#A7F3D0"/>
                  <stop offset="45%" stop-color="#059669"/>
                  <stop offset="100%" stop-color="#064E3B"/>
                </radialGradient>
              </defs>
              <g class="tree-sway-1" transform="translate(36, 420)">
                <ellipse cx="62" cy="280" rx="58" ry="14" fill="#064E3B" opacity="0.36"/>
                <rect x="46" y="138" width="32" height="142" rx="10" fill="#7F5539" stroke="#2D234A" stroke-width="3"/>
                <circle cx="62" cy="105" r="64" fill="url(#fCanopy)" stroke="#2D234A" stroke-width="3"/>
                <circle cx="28" cy="118" r="38" fill="url(#fCanopy)" stroke="#2D234A" stroke-width="2.5"/>
                <circle cx="96" cy="118" r="38" fill="url(#fCanopy)" stroke="#2D234A" stroke-width="2.5"/>
              </g>
              <g class="tree-sway-2" transform="translate(1250, 430)">
                <ellipse cx="62" cy="274" rx="56" ry="14" fill="#064E3B" opacity="0.36"/>
                <rect x="46" y="132" width="32" height="142" rx="10" fill="#7F5539" stroke="#2D234A" stroke-width="3"/>
                <circle cx="62" cy="98" r="62" fill="url(#fCanopy)" stroke="#2D234A" stroke-width="3"/>
              </g>
              <!-- Glowing 3D Mushrooms -->
              <g class="flower-sway-1" transform="translate(168, 706)">
                <ellipse cx="32" cy="76" rx="30" ry="8" fill="#064E3B" opacity="0.35"/>
                <circle cx="32" cy="34" r="44" fill="#FDE047" opacity="0.32"/>
                <rect x="21" y="34" width="22" height="38" rx="7" fill="#FFF8EB" stroke="#2D234A" stroke-width="2.5"/>
                <path d="M4 39 C4 8 60 8 60 39 Z" fill="#FF6B9D" stroke="#2D234A" stroke-width="2.8"/>
                <circle cx="22" cy="26" r="4.5" fill="#FEF08A"/>
                <circle cx="40" cy="27" r="3.5" fill="#FEF08A"/>
              </g>
              <g class="flower-sway-2" transform="translate(1168, 690)">
                <circle cx="28" cy="34" r="32" fill="#FEF08A" opacity="0.45"/>
                <rect x="16" y="18" width="24" height="32" rx="6" fill="#FEF08A" stroke="#2D234A" stroke-width="2.5"/>
                <path d="M10 18 L28 3 L46 18 Z" fill="#2D234A"/>
              </g>
              <circle class="firefly" cx="290" cy="340" r="6" fill="#FEF08A"/>
              <circle class="firefly" cx="440" cy="220" r="5" fill="#FDE047"/>
              <circle class="firefly" cx="1020" cy="250" r="6" fill="#FEF08A"/>
              <circle class="firefly" cx="1160" cy="360" r="5.5" fill="#A7F3D0"/>
            </svg>
          </div>
          <div class="env-layer env-layer-float">
            <span class="float-3d-prop p-forest-1">🍄</span>
            <span class="float-3d-prop p-forest-2">✨</span>
          </div>
        </div>
      `;

    // =========================================================
    // WORLD 3: 3D FANTASY CITY
    // =========================================================
    case 3:
      return `
        <div class="env-backdrop env-3d env-city" aria-hidden="true">
          <div class="env-light-beam beam-city"></div>
          <div class="env-layer env-layer-far">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 640 Q360 560 720 620 T1440 595 L1440 900 L0 900 Z" fill="#C4B5FD" opacity="0.62"/>
              <rect x="210" y="390" width="76" height="270" rx="12" fill="#A78BFA" opacity="0.55"/>
              <rect x="1140" y="370" width="84" height="290" rx="12" fill="#93C5FD" opacity="0.55"/>
            </svg>
          </div>
          <div class="env-layer env-layer-mid">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(50, 415)">
                <rect x="0" y="64" width="78" height="260" rx="10" fill="#7C3AED" stroke="#3A2E5C" stroke-width="3"/>
                <polygon points="78,64 116,48 116,306 78,324" fill="#5B21B6" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/>
                <path d="M-4 64 C16 14 66 14 82 64 Z" fill="#FFD166" stroke="#3A2E5C" stroke-width="3"/>
                <rect x="22" y="100" width="32" height="40" rx="16" fill="#FEF08A" stroke="#3A2E5C" stroke-width="2.5"/>
                <rect x="22" y="164" width="32" height="40" rx="16" fill="#FEF08A" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>
              <g transform="translate(1242, 405)">
                <polygon points="0,54 36,68 36,326 0,310" fill="#0284C7" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/>
                <rect x="36" y="68" width="86" height="258" rx="10" fill="#38BDF8" stroke="#3A2E5C" stroke-width="3"/>
                <polygon points="28,68 79,16 130,68" fill="#FF6B9D" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/>
                <rect x="64" y="104" width="32" height="40" rx="16" fill="#FFF7D6" stroke="#3A2E5C" stroke-width="2.5"/>
                <rect x="64" y="168" width="32" height="40" rx="16" fill="#FFF7D6" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>
              <g class="float-book" transform="translate(215, 220)">
                <path d="M0 18 Q26 2 50 18 L50 52 Q26 38 0 52 Z" fill="#FFF8EB" stroke="#3A2E5C" stroke-width="2.5"/>
                <path d="M50 18 Q74 2 100 18 L100 52 Q74 38 50 52 Z" fill="#FEF08A" stroke="#3A2E5C" stroke-width="2.5"/>
              </g>
              <g class="float-cube" transform="translate(1135, 210)">
                <rect x="0" y="8" width="44" height="44" rx="10" fill="#FF85A1" stroke="#3A2E5C" stroke-width="2.5"/>
                <text x="22" y="38" text-anchor="middle" font-size="25" font-weight="900" fill="#FFFFFF" font-family="Fredoka, sans-serif">?</text>
              </g>
            </svg>
          </div>
          <div class="env-layer env-layer-float">
            <span class="float-3d-prop p-city-1">📖</span>
            <span class="float-3d-prop p-city-2">🧩</span>
          </div>
        </div>
      `;

    // =========================================================
    // WORLD 4: 3D GRAND DETECTIVE CASTLE
    // =========================================================
    case 4:
    default:
      return `
        <div class="env-backdrop env-3d env-castle" aria-hidden="true">
          <div class="env-light-beam beam-castle"></div>
          <div class="env-layer env-layer-far">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle class="star-twinkle" cx="160" cy="128" r="5" fill="#FFD166"/>
              <circle class="star-twinkle" cx="380" cy="86" r="4" fill="#FFFFFF"/>
              <circle class="star-twinkle" cx="1040" cy="98" r="5.5" fill="#FFD166"/>
              <circle class="star-twinkle" cx="1290" cy="144" r="4.5" fill="#80ED99"/>
              <path d="M260 190 L265 202 L277 207 L265 212 L260 224 L255 212 L243 207 L255 202 Z" fill="#FFD166"/>
              <path d="M1170 176 L1175 188 L1187 193 L1175 198 L1170 210 L1165 198 L1153 193 L1165 188 Z" fill="#38BDF8"/>
              <path d="M0 635 Q360 550 720 620 T1440 595 L1440 900 L0 900 Z" fill="#2A1A68"/>
            </svg>
          </div>
          <div class="env-layer env-layer-mid">
            <svg class="env-svg-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(46, 395)">
                <rect x="16" y="78" width="58" height="230" fill="#43329E" stroke="#FFD166" stroke-width="2.5"/>
                <polygon points="74,78 100,66 100,296 74,308" fill="#2D1E6B" stroke="#FFD166" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M8 78 L45 18 L82 78 Z" fill="#FF5E7E" stroke="#FFD166" stroke-width="2.5"/>
                <rect x="34" y="112" width="22" height="30" rx="11" fill="#FFD166"/>
              </g>
              <g transform="translate(1245, 395)">
                <polygon points="50,66 76,78 76,308 50,296" fill="#2D1E6B" stroke="#FFD166" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="76" y="78" width="58" height="230" fill="#43329E" stroke="#FFD166" stroke-width="2.5"/>
                <path d="M68 78 L105 18 L142 78 Z" fill="#FF5E7E" stroke="#FFD166" stroke-width="2.5"/>
                <rect x="94" y="112" width="22" height="30" rx="11" fill="#FFD166"/>
              </g>
              <g transform="translate(192, 695)">
                <ellipse cx="32" cy="58" rx="38" ry="9" fill="#0F082E" opacity="0.48"/>
                <rect x="0" y="18" width="64" height="38" rx="7" fill="#D97706" stroke="#FFD166" stroke-width="2.5"/>
                <path d="M0 20 C0 2 64 2 64 20 Z" fill="#F59E0B" stroke="#FFD166" stroke-width="2.5"/>
                <rect x="27" y="18" width="10" height="14" rx="2" fill="#FEF08A"/>
              </g>
              <g transform="translate(1160, 698)">
                <ellipse cx="32" cy="58" rx="38" ry="9" fill="#0F082E" opacity="0.48"/>
                <rect x="0" y="18" width="64" height="38" rx="7" fill="#D97706" stroke="#FFD166" stroke-width="2.5"/>
                <path d="M0 20 C0 2 64 2 64 20 Z" fill="#F59E0B" stroke="#FFD166" stroke-width="2.5"/>
                <rect x="27" y="18" width="10" height="14" rx="2" fill="#FEF08A"/>
              </g>
            </svg>
          </div>
          <div class="env-layer env-layer-float">
            <span class="float-3d-prop p-castle-1">👑</span>
            <span class="float-3d-prop p-castle-2">⭐</span>
          </div>
        </div>
      `;
  }
}
