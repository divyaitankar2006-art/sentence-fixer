export function renderStarSVG({ filled = true, size = 28, className = '' } = {}) {
  const fill = filled ? '#FFD166' : '#E2E8F0';
  const stroke = filled ? '#E09F1F' : '#CBD5E1';
  return `
    <svg class="star-svg ${filled ? 'is-filled' : 'is-empty'} ${className}" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 3.2 L22.4 12.1 L32.2 13.5 L25.1 20.4 L26.8 30.2 L18 25.6 L9.2 30.2 L10.9 20.4 L3.8 13.5 L13.6 12.1 Z"
        fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
      ${filled ? '<path d="M15 9 L17.5 13.5 L14 14 Z" fill="#FFF7D6" opacity="0.75"/>' : ''}
    </svg>
  `;
}

export function renderLevelIllustration(levelId, size = 120) {
  switch (Number(levelId)) {
    case 1:
      return `
        <svg width="${size}" height="${size * 0.78}" viewBox="0 0 160 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="160" height="124" rx="20" fill="#D9F4FF"/>
          <circle cx="132" cy="24" r="13" fill="#FFD166"/>
          <path d="M20 30 Q26 18 38 22 Q46 14 56 24 Q65 24 65 32 Q65 38 56 38 L24 38 Q16 38 20 30 Z" fill="#FFFFFF"/>
          <!-- Buildings -->
          <rect x="18" y="48" width="34" height="68" rx="8" fill="#FF8C42" stroke="#3A2E5C" stroke-width="3"/>
          <rect x="60" y="34" width="42" height="82" rx="8" fill="#5B4BFF" stroke="#3A2E5C" stroke-width="3"/>
          <rect x="110" y="54" width="34" height="62" rx="8" fill="#FF6B9D" stroke="#3A2E5C" stroke-width="3"/>
          <!-- Letter Badges -->
          <circle cx="35" cy="48" r="13" fill="#FFD166" stroke="#3A2E5C" stroke-width="2.5"/>
          <text x="35" y="53" text-anchor="middle" font-size="14" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">A</text>
          <circle cx="81" cy="34" r="15" fill="#80ED99" stroke="#3A2E5C" stroke-width="2.5"/>
          <text x="81" y="40" text-anchor="middle" font-size="16" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">B</text>
          <circle cx="127" cy="54" r="13" fill="#B8F2FF" stroke="#3A2E5C" stroke-width="2.5"/>
          <text x="127" y="59" text-anchor="middle" font-size="14" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">C</text>
          <!-- Windows -->
          <rect x="26" y="70" width="8" height="10" rx="2" fill="#FFF3B0"/>
          <rect x="38" y="70" width="8" height="10" rx="2" fill="#FFF3B0"/>
          <rect x="69" y="58" width="10" height="12" rx="2" fill="#FFF3B0"/>
          <rect x="83" y="58" width="10" height="12" rx="2" fill="#FFF3B0"/>
          <rect x="69" y="78" width="10" height="12" rx="2" fill="#FFF3B0"/>
          <rect x="83" y="78" width="10" height="12" rx="2" fill="#FFF3B0"/>
          <rect x="120" y="74" width="14" height="16" rx="3" fill="#FFF3B0"/>
          <rect x="0" y="112" width="160" height="12" fill="#80ED99"/>
        </svg>
      `;
    case 2:
      return `
        <svg width="${size}" height="${size * 0.78}" viewBox="0 0 160 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="160" height="124" rx="20" fill="#DCFCE7"/>
          <ellipse cx="80" cy="112" rx="76" ry="22" fill="#4ADE80"/>
          <!-- Tree trunks -->
          <rect x="34" y="68" width="12" height="36" rx="4" fill="#9C6644" stroke="#3A2E5C" stroke-width="2.5"/>
          <rect x="114" y="64" width="12" height="40" rx="4" fill="#9C6644" stroke="#3A2E5C" stroke-width="2.5"/>
          <rect x="74" y="58" width="14" height="48" rx="5" fill="#7F5539" stroke="#3A2E5C" stroke-width="2.5"/>
          <!-- Canopy -->
          <circle cx="40" cy="54" r="24" fill="#2EC4B6" stroke="#3A2E5C" stroke-width="3"/>
          <circle cx="120" cy="50" r="26" fill="#34D399" stroke="#3A2E5C" stroke-width="3"/>
          <circle cx="81" cy="40" r="28" fill="#10B981" stroke="#3A2E5C" stroke-width="3"/>
          <!-- Glowing Full Stop Sign -->
          <circle cx="81" cy="42" r="14" fill="#FFD166" stroke="#3A2E5C" stroke-width="2.5"/>
          <circle cx="81" cy="42" r="5" fill="#3A2E5C"/>
          <!-- Cute Mushroom -->
          <rect x="48" y="96" width="10" height="14" rx="4" fill="#FFF8EB" stroke="#3A2E5C" stroke-width="2"/>
          <path d="M40 97 C40 84 66 84 66 97 Z" fill="#FF6B6B" stroke="#3A2E5C" stroke-width="2"/>
          <circle cx="49" cy="91" r="2.2" fill="#FFFFFF"/>
          <circle cx="57" cy="92" r="2" fill="#FFFFFF"/>
        </svg>
      `;
    case 3:
      return `
        <svg width="${size}" height="${size * 0.78}" viewBox="0 0 160 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="160" height="124" rx="20" fill="#EDE7FF"/>
          <path d="M0 112 L42 52 L84 112 Z" fill="#A78BFA" stroke="#3A2E5C" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M58 112 L106 38 L158 112 Z" fill="#7C3AED" stroke="#3A2E5C" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M94 56 L106 38 L118 56 L110 52 L106 58 L101 52 Z" fill="#FFFFFF"/>
          <!-- Wooden Quest Sign -->
          <rect x="34" y="64" width="6" height="48" rx="3" fill="#9C6644" stroke="#3A2E5C" stroke-width="2"/>
          <rect x="18" y="42" width="44" height="28" rx="8" fill="#FFD166" stroke="#3A2E5C" stroke-width="2.5"/>
          <text x="40" y="63" text-anchor="middle" font-size="22" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">?</text>
          <!-- Exclamation Gem -->
          <circle cx="122" cy="84" r="18" fill="#FF6B9D" stroke="#3A2E5C" stroke-width="2.5"/>
          <text x="122" y="92" text-anchor="middle" font-size="22" font-weight="900" fill="#FFFFFF" font-family="Fredoka, sans-serif">!</text>
          <rect x="0" y="110" width="160" height="14" fill="#6EE7B7"/>
        </svg>
      `;
    case 4:
      return `
        <svg width="${size}" height="${size * 0.78}" viewBox="0 0 160 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="160" height="124" rx="20" fill="#FFE8F0"/>
          <!-- Palace Towers -->
          <rect x="26" y="54" width="24" height="60" rx="4" fill="#FF85A1" stroke="#3A2E5C" stroke-width="2.5"/>
          <rect x="110" y="54" width="24" height="60" rx="4" fill="#FF85A1" stroke="#3A2E5C" stroke-width="2.5"/>
          <rect x="46" y="42" width="68" height="72" rx="6" fill="#FFF3D6" stroke="#3A2E5C" stroke-width="3"/>
          <!-- Roofs -->
          <path d="M22 54 L38 28 L54 54 Z" fill="#7B61FF" stroke="#3A2E5C" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M106 54 L122 28 L138 54 Z" fill="#7B61FF" stroke="#3A2E5C" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M56 42 L80 14 L104 42 Z" fill="#FF5E7E" stroke="#3A2E5C" stroke-width="2.5" stroke-linejoin="round"/>
          <!-- Royal Door -->
          <path d="M68 114 L68 88 C68 78 92 78 92 88 L92 114 Z" fill="#9C6644" stroke="#3A2E5C" stroke-width="2.5"/>
          <!-- Banner -->
          <rect x="58" y="52" width="44" height="20" rx="6" fill="#FFD166" stroke="#3A2E5C" stroke-width="2"/>
          <text x="80" y="67" text-anchor="middle" font-size="14" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">. ? !</text>
          <rect x="0" y="112" width="160" height="12" fill="#80ED99"/>
        </svg>
      `;
    case 5:
    default:
      return `
        <svg width="${size}" height="${size * 0.78}" viewBox="0 0 160 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="160" height="124" rx="20" fill="#2D1E6B"/>
          <!-- Stars -->
          <circle cx="24" cy="24" r="3" fill="#FFD166"/>
          <circle cx="136" cy="28" r="3.5" fill="#FFD166"/>
          <circle cx="118" cy="18" r="2" fill="#80ED99"/>
          <circle cx="42" cy="18" r="2" fill="#B8F2FF"/>
          <!-- Mystery Scroll -->
          <rect x="34" y="34" width="92" height="62" rx="14" fill="#FFF8EB" stroke="#FFD166" stroke-width="3.5"/>
          <line x1="50" y1="54" x2="108" y2="54" stroke="#C4B5FD" stroke-width="5" stroke-linecap="round"/>
          <line x1="50" y1="70" x2="96" y2="70" stroke="#C4B5FD" stroke-width="5" stroke-linecap="round"/>
          <!-- Golden Magnifying Glass -->
          <line x1="94" y1="76" x2="114" y2="96" stroke="#FF6B6B" stroke-width="8" stroke-linecap="round"/>
          <circle cx="82" cy="64" r="22" fill="#B8F2FF" fill-opacity="0.88" stroke="#3A2E5C" stroke-width="4"/>
          <text x="82" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="#5B4BFF" font-family="Fredoka, sans-serif">★</text>
        </svg>
      `;
  }
}

export function renderTrophySVG(size = 160) {
  return `
    <svg class="trophy-svg" width="${size}" height="${size}" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Golden Sentence Master Trophy">
      <circle cx="90" cy="86" r="70" fill="rgba(255, 209, 102, 0.28)"/>
      <!-- Handles -->
      <path d="M52 52 C26 52 24 88 54 92" stroke="#F59E0B" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M128 52 C154 52 156 88 126 92" stroke="#F59E0B" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M52 52 C26 52 24 88 54 92" stroke="#3A2E5C" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M128 52 C154 52 156 88 126 92" stroke="#3A2E5C" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Cup Body -->
      <path d="M50 38 H130 V78 C130 104 112 118 90 118 C68 118 50 104 50 78 Z" fill="#FFD166" stroke="#3A2E5C" stroke-width="4" stroke-linejoin="round"/>
      <!-- Highlight -->
      <path d="M62 48 V76 C62 88 68 98 76 104" stroke="#FFF7D6" stroke-width="6" stroke-linecap="round"/>
      <!-- Stem & Base -->
      <rect x="80" y="118" width="20" height="22" fill="#F59E0B" stroke="#3A2E5C" stroke-width="3.5"/>
      <rect x="56" y="138" width="68" height="16" rx="7" fill="#3A2E5C"/>
      <rect x="64" y="142" width="52" height="8" rx="4" fill="#FF6B6B"/>
      <!-- Center Star -->
      <path d="M90 54 L96 67 L110 69 L100 79 L102 93 L90 86 L78 93 L80 79 L70 69 L84 67 Z" fill="#FFFFFF" stroke="#3A2E5C" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Sparkles -->
      <path d="M28 32 L32 40 L40 44 L32 48 L28 56 L24 48 L16 44 L24 40 Z" fill="#FFD166"/>
      <path d="M150 28 L153 35 L160 38 L153 41 L150 48 L147 41 L140 38 L147 35 Z" fill="#4ECDC4"/>
    </svg>
  `;
}

