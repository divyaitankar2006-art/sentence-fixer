export function renderDetectiveSVG({ mood = 'happy', size = 140, className = '' } = {}) {
  const isExcited = mood === 'excited' || mood === 'celebrating';
  const isHappy = mood === 'happy';
  const isThinking = mood === 'thinking';
  const isSurprised = mood === 'surprised';
  const isEncouraging = mood === 'encouraging';

  let mouthSvg = `<path d="M58 90 Q70 99 82 90" fill="none" stroke="#3A2E5C" stroke-width="3.5" stroke-linecap="round"/>`;
  if (isExcited) {
    mouthSvg = `<path d="M54 87 Q70 106 86 87 Z" fill="#FF6B6B" stroke="#3A2E5C" stroke-width="3.2" stroke-linejoin="round"/>
                <path d="M63 95 Q70 100 77 95" fill="#FFB3C1" stroke="none"/>`;
  } else if (isHappy) {
    mouthSvg = `<path d="M56 88 Q70 101 84 88 Z" fill="#FF758F" stroke="#3A2E5C" stroke-width="3.2" stroke-linejoin="round"/>`;
  } else if (isSurprised) {
    mouthSvg = `<ellipse cx="70" cy="92" rx="7.5" ry="9" fill="#FF6B6B" stroke="#3A2E5C" stroke-width="3.2"/>`;
  } else if (isThinking) {
    mouthSvg = `<path d="M62 92 Q70 89 79 92" fill="none" stroke="#3A2E5C" stroke-width="3.4" stroke-linecap="round"/>`;
  } else if (isEncouraging) {
    mouthSvg = `<path d="M59 91 Q70 97 81 91" fill="none" stroke="#3A2E5C" stroke-width="3.4" stroke-linecap="round"/>`;
  }

  let eyesSvg = `
    <g class="mascot-eyes">
      <circle cx="55" cy="73" r="5.6" fill="#2D234A"/>
      <circle cx="85" cy="73" r="5.6" fill="#2D234A"/>
      <circle cx="57" cy="70.8" r="2.1" fill="#FFFFFF"/>
      <circle cx="87" cy="70.8" r="2.1" fill="#FFFFFF"/>
    </g>
  `;

  if (isExcited) {
    eyesSvg = `
      <g class="mascot-eyes-happy">
        <path d="M48 75 Q55 66 62 75" fill="none" stroke="#2D234A" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M78 75 Q85 66 92 75" fill="none" stroke="#2D234A" stroke-width="3.8" stroke-linecap="round"/>
      </g>
    `;
  } else if (isSurprised) {
    eyesSvg = `
      <g class="mascot-eyes">
        <circle cx="55" cy="72" r="7.5" fill="#FFFFFF" stroke="#2D234A" stroke-width="2.6"/>
        <circle cx="85" cy="72" r="7.5" fill="#FFFFFF" stroke="#2D234A" stroke-width="2.6"/>
        <circle cx="55" cy="72" r="3.8" fill="#2D234A"/>
        <circle cx="85" cy="72" r="3.8" fill="#2D234A"/>
        <circle cx="56.5" cy="70" r="1.6" fill="#FFFFFF"/>
        <circle cx="86.5" cy="70" r="1.6" fill="#FFFFFF"/>
      </g>
    `;
  } else if (isThinking) {
    eyesSvg = `
      <g class="mascot-eyes">
        <circle cx="56" cy="72" r="5.2" fill="#2D234A"/>
        <circle cx="86" cy="71" r="5.2" fill="#2D234A"/>
        <circle cx="58" cy="70" r="2" fill="#FFFFFF"/>
        <circle cx="88" cy="69" r="2" fill="#FFFFFF"/>
      </g>
    `;
  }

  const browLeft = isThinking
    ? 'M47 64 Q55 62 62 64'
    : isSurprised
    ? 'M47 59 Q55 53 63 59'
    : isEncouraging
    ? 'M47 64 Q55 61 62 63'
    : 'M48 62 Q55 58 62 62';

  const browRight = isThinking
    ? 'M78 58 Q85 52 93 58'
    : isSurprised
    ? 'M77 59 Q85 53 93 59'
    : isEncouraging
    ? 'M78 63 Q85 61 93 64'
    : 'M78 62 Q85 58 92 62';

  const glassTransform = isThinking ? 'translate(3, -5) rotate(-14 101 83)' : 'translate(8, 0)';

  return `
    <svg class="detective-svg mood-${mood} ${className}" width="${size}" height="${size}" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Detective Pip mascot (${mood})">
      <circle cx="72" cy="82" r="56" fill="rgba(255, 209, 102, 0.34)"/>

      <!-- Coat & Scarf -->
      <path d="M35 138 C35 112 52 104 70 104 C88 104 105 112 105 138 Z" fill="#F4A261" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M58 106 L70 124 L82 106 Z" fill="#FFFFFF" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/>
      <path d="M61 112 L70 116 L61 120 Z M79 112 L70 116 L79 120 Z" fill="#FF6B6B" stroke="#3A2E5C" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="70" cy="116" r="3.2" fill="#FFD166" stroke="#3A2E5C" stroke-width="2"/>

      <!-- Ears -->
      <circle cx="35" cy="76" r="8" fill="#FFD9B3" stroke="#3A2E5C" stroke-width="3"/>
      <circle cx="105" cy="76" r="8" fill="#FFD9B3" stroke="#3A2E5C" stroke-width="3"/>

      <!-- Head -->
      <rect x="37" y="45" width="66" height="62" rx="31" fill="#FFE2C4" stroke="#3A2E5C" stroke-width="3.5"/>
      <ellipse cx="49" cy="83" rx="6.2" ry="3.8" fill="#FF8FA3" opacity="0.72"/>
      <ellipse cx="91" cy="83" rx="6.2" ry="3.8" fill="#FF8FA3" opacity="0.72"/>

      <path d="${browLeft}" stroke="#3A2E5C" stroke-width="3" stroke-linecap="round"/>
      <path d="${browRight}" stroke="#3A2E5C" stroke-width="3" stroke-linecap="round"/>
      ${eyesSvg}
      ${mouthSvg}

      <!-- Detective Cap -->
      <path d="M35 54 C38 28 54 20 70 20 C86 20 102 28 105 54 Z" fill="#6C4EFF" stroke="#3A2E5C" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M37 49 Q70 43 103 49 L105 54 Q70 48 35 54 Z" fill="#FFD166" stroke="#3A2E5C" stroke-width="2.5"/>
      <ellipse cx="70" cy="54" rx="44" ry="8" fill="#4B31CC" stroke="#3A2E5C" stroke-width="3.5"/>
      <circle cx="70" cy="36" r="8.5" fill="#FFD166" stroke="#3A2E5C" stroke-width="2.5"/>
      <text x="70" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">★</text>

      <!-- Magnifying Glass -->
      <g class="mascot-glass" transform="${glassTransform}">
        <line x1="108" y1="95" x2="122" y2="115" stroke="#FF6B6B" stroke-width="7" stroke-linecap="round"/>
        <line x1="108" y1="95" x2="122" y2="115" stroke="#3A2E5C" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="101" cy="83" r="16" fill="#B8F2FF" fill-opacity="0.86" stroke="#3A2E5C" stroke-width="4"/>
        <circle cx="101" cy="83" r="12" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="10 24"/>
        <text x="101" y="88" text-anchor="middle" font-size="15" font-weight="900" fill="#3A2E5C" font-family="Fredoka, sans-serif">${
          isThinking ? '?' : 'A!'
        }</text>
      </g>

      ${
        isExcited || isSurprised || isHappy
          ? `<g class="mascot-sparkles">
               <path d="M22 36 L25 43 L32 46 L25 49 L22 56 L19 49 L12 46 L19 43 Z" fill="#FFD166"/>
               <path d="M126 30 L128 36 L134 38 L128 40 L126 46 L124 40 L118 38 L124 36 Z" fill="#4ECDC4"/>
             </g>`
          : ''
      }
      ${
        isThinking
          ? `<g class="mascot-thought-dots">
               <circle cx="24" cy="48" r="3" fill="#FFD166" stroke="#3A2E5C" stroke-width="1.5"/>
               <circle cx="17" cy="36" r="4.5" fill="#FFFFFF" stroke="#3A2E5C" stroke-width="1.8"/>
             </g>`
          : ''
      }
    </svg>
  `;
}

export function renderMascotHelper({ mood = 'happy', message = '', size = 96 } = {}) {
  return `
    <div class="mascot-helper">
      <div class="mascot-avatar-wrap mood-anim-${mood}">
        ${renderDetectiveSVG({ mood, size })}
      </div>
      <div class="speech-bubble" aria-live="polite">
        <span class="speech-tag">Detective Pip</span>
        <p class="speech-text">${message}</p>
      </div>
    </div>
  `;
}
