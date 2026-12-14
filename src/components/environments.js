export function renderWorldEnvironment(worldId = 1) {
  switch (Number(worldId)) {
    case 1:
      return `
        <div class="env-backdrop env-village" aria-hidden="true">
          <svg class="env-svg-scene" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Sun & Fluffy Clouds -->
            <circle cx="1270" cy="86" r="52" fill="#FFD166" opacity="0.9"/>
            <circle cx="1270" cy="86" r="68" fill="#FFD166" opacity="0.28"/>
            <g class="cloud-drift-1" opacity="0.9">
              <path d="M120 96 Q135 66 168 74 Q190 52 222 72 Q248 72 248 96 Q248 112 224 112 L134 112 Q112 112 120 96 Z" fill="#FFFFFF"/>
            </g>
            <g class="cloud-drift-2" opacity="0.85">
              <path d="M880 76 Q896 48 928 56 Q948 36 980 56 Q1004 56 1004 78 Q1004 92 982 92 L894 92 Q872 92 880 76 Z" fill="#FFFFFF"/>
            </g>
            <!-- Rolling Hills -->
            <path d="M0 320 Q360 220 720 300 T1440 270 L1440 420 L0 420 Z" fill="#A7F3D0"/>
            <path d="M0 350 Q420 260 920 335 T1440 320 L1440 420 L0 420 Z" fill="#6EE7B7"/>
            <!-- Cozy Village Cottages -->
            <g transform="translate(86, 224)">
              <rect x="8" y="38" width="76" height="58" rx="8" fill="#FFF3D6" stroke="#3A2E5C" stroke-width="3"/>
              <path d="M0 42 L46 6 L92 42 Z" fill="#FF6B6B" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/>
              <rect x="36" y="62" width="20" height="34" rx="6" fill="#9C6644" stroke="#3A2E5C" stroke-width="2.5"/>
              <circle cx="24" cy="58" r="8" fill="#93C5FD" stroke="#3A2E5C" stroke-width="2.5"/>
              <circle cx="68" cy="58" r="8" fill="#93C5FD" stroke="#3A2E5C" stroke-width="2.5"/>
            </g>
            <g transform="translate(1240, 232)">
              <rect x="8" y="34" width="68" height="54" rx="8" fill="#FFE4F0" stroke="#3A2E5C" stroke-width="3"/>
              <path d="M0 38 L42 6 L84 38 Z" fill="#7B61FF" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/>
              <rect x="33" y="58" width="18" height="30" rx="5" fill="#9C6644" stroke="#3A2E5C" stroke-width="2.5"/>
            </g>
            <!-- Village Trees & Flowers -->
            <g transform="translate(215, 250)">
              <rect x="18" y="42" width="12" height="36" rx="4" fill="#9C6644"/>
              <circle cx="24" cy="30" r="24" fill="#34D399" stroke="#3A2E5C" stroke-width="2.5"/>
            </g>
            <g transform="translate(1158, 258)">
              <rect x="16" y="38" width="10" height="32" rx="4" fill="#9C6644"/>
              <circle cx="21" cy="26" r="20" fill="#10B981" stroke="#3A2E5C" stroke-width="2.5"/>
            </g>
            <!-- Cute Flowers -->
            <circle cx="310" cy="378" r="7" fill="#FF85A1"/>
            <circle cx="310" cy="378" r="3" fill="#FFD166"/>
            <circle cx="520" cy="388" r="7" fill="#FFD166"/>
            <circle cx="520" cy="388" r="3" fill="#FF6B6B"/>
            <circle cx="1090" cy="382" r="7" fill="#A78BFA"/>
            <circle cx="1090" cy="382" r="3" fill="#FFD166"/>
          </svg>
        </div>
      `;

    case 2:
      return `
        <div class="env-backdrop env-forest" aria-hidden="true">
          <svg class="env-svg-scene" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Misty Forest Layers -->
            <path d="M0 300 Q340 210 720 290 T1440 265 L1440 420 L0 420 Z" fill="#6EE7B7" opacity="0.65"/>
            <path d="M0 345 Q440 270 960 330 T1440 315 L1440 420 L0 420 Z" fill="#34D399"/>
            <!-- Glowing Mystery Path -->
            <path d="M630 420 Q680 365 760 350 T860 315" stroke="#FEF08A" stroke-width="24" stroke-linecap="round" stroke-dasharray="14 20" opacity="0.65"/>
            <!-- Enchanted Forest Trees -->
            <g transform="translate(46, 178)">
              <rect x="34" y="88" width="22" height="90" rx="6" fill="#7F5539" stroke="#2D234A" stroke-width="3"/>
              <circle cx="45" cy="70" r="46" fill="#059669" stroke="#2D234A" stroke-width="3"/>
              <circle cx="24" cy="48" r="28" fill="#10B981"/>
            </g>
            <g transform="translate(1286, 186)">
              <rect x="34" y="84" width="22" height="90" rx="6" fill="#7F5539" stroke="#2D234A" stroke-width="3"/>
              <circle cx="45" cy="66" r="44" fill="#047857" stroke="#2D234A" stroke-width="3"/>
              <circle cx="62" cy="48" r="24" fill="#10B981"/>
            </g>
            <!-- Hidden Mystery Clues: Lantern & Spotted Mushroom -->
            <g transform="translate(180, 326)">
              <rect x="14" y="24" width="12" height="22" rx="4" fill="#FFF8EB" stroke="#2D234A" stroke-width="2.5"/>
              <path d="M4 26 C4 8 36 8 36 26 Z" fill="#FF6B6B" stroke="#2D234A" stroke-width="2.5"/>
              <circle cx="15" cy="18" r="2.5" fill="#FFFFFF"/>
              <circle cx="25" cy="19" r="2.5" fill="#FFFFFF"/>
            </g>
            <g transform="translate(1200, 304)">
              <circle cx="18" cy="22" r="14" fill="#FDE047" opacity="0.45"/>
              <rect x="10" y="12" width="16" height="22" rx="5" fill="#FEF08A" stroke="#2D234A" stroke-width="2.5"/>
              <path d="M6 12 L18 3 L30 12 Z" fill="#2D234A"/>
            </g>
            <!-- Glowing Fireflies -->
            <circle class="firefly" cx="290" cy="180" r="5" fill="#FEF08A"/>
            <circle class="firefly" cx="440" cy="120" r="4" fill="#FDE047"/>
            <circle class="firefly" cx="1020" cy="140" r="5" fill="#FEF08A"/>
            <circle class="firefly" cx="1160" cy="200" r="4.5" fill="#A7F3D0"/>
          </svg>
        </div>
      `;

    case 3:
    default:
      return `
        <div class="env-backdrop env-castle" aria-hidden="true">
          <svg class="env-svg-scene" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Twinkling Golden Stars -->
            <circle class="star-twinkle" cx="160" cy="68" r="4" fill="#FFD166"/>
            <circle class="star-twinkle" cx="380" cy="46" r="3" fill="#FFFFFF"/>
            <circle class="star-twinkle" cx="1040" cy="54" r="4.5" fill="#FFD166"/>
            <circle class="star-twinkle" cx="1290" cy="84" r="3.5" fill="#80ED99"/>
            <path d="M260 110 L264 120 L274 124 L264 128 L260 138 L256 128 L246 124 L256 120 Z" fill="#FFD166"/>
            <path d="M1170 96 L1174 106 L1184 110 L1174 114 L1170 124 L1166 114 L1156 110 L1166 106 Z" fill="#38BDF8"/>

            <!-- Castle Silhouettes Left & Right -->
            <g transform="translate(54, 155)">
              <rect x="16" y="72" width="44" height="140" fill="#3A288C" stroke="#FFD166" stroke-width="2.5"/>
              <path d="M10 72 L38 24 L66 72 Z" fill="#FF5E7E" stroke="#FFD166" stroke-width="2.5"/>
              <rect x="60" y="106" width="66" height="106" fill="#4C35B5" stroke="#FFD166" stroke-width="2.5"/>
              <rect x="30" y="96" width="16" height="22" rx="8" fill="#FFD166"/>
            </g>
            <g transform="translate(1240, 155)">
              <rect x="84" y="72" width="44" height="140" fill="#3A288C" stroke="#FFD166" stroke-width="2.5"/>
              <path d="M78 72 L106 24 L134 72 Z" fill="#FF5E7E" stroke="#FFD166" stroke-width="2.5"/>
              <rect x="18" y="106" width="66" height="106" fill="#4C35B5" stroke="#FFD166" stroke-width="2.5"/>
              <rect x="98" y="96" width="16" height="22" rx="8" fill="#FFD166"/>
            </g>

            <!-- Royal Hills -->
            <path d="M0 335 Q360 275 720 330 T1440 315 L1440 420 L0 420 Z" fill="#312075"/>

            <!-- Treasure Chests -->
            <g transform="translate(198, 326)">
              <rect x="0" y="16" width="54" height="32" rx="6" fill="#D97706" stroke="#FFD166" stroke-width="2.5"/>
              <path d="M0 18 C0 4 54 4 54 18 Z" fill="#F59E0B" stroke="#FFD166" stroke-width="2.5"/>
              <rect x="22" y="16" width="10" height="12" rx="2" fill="#FEF08A"/>
            </g>
            <g transform="translate(1160, 328)">
              <rect x="0" y="16" width="54" height="32" rx="6" fill="#D97706" stroke="#FFD166" stroke-width="2.5"/>
              <path d="M0 18 C0 4 54 4 54 18 Z" fill="#F59E0B" stroke="#FFD166" stroke-width="2.5"/>
              <rect x="22" y="16" width="10" height="12" rx="2" fill="#FEF08A"/>
            </g>
          </svg>
        </div>
      `;
  }
}

