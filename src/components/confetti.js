const COLORS = ['#FF6B6B', '#FFD166', '#4ECDC4', '#7B61FF', '#FF85A1', '#80ED99', '#38BDF8'];

let animId = null;
let particles = [];

function getCanvas() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return null;
  if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  return canvas;
}

export function launchConfetti({ count = 75, spread = 'burst' } = {}) {
  const canvas = getCanvas();
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  for (let i = 0; i < count; i++) {
    const isShower = spread === 'shower';
    particles.push({
      x: isShower ? Math.random() * canvas.width : canvas.width * (0.3 + Math.random() * 0.4),
      y: isShower ? -20 - Math.random() * 140 : canvas.height * 0.42,
      vx: isShower ? (Math.random() - 0.5) * 3 : (Math.random() - 0.5) * 13,
      vy: isShower ? 2.5 + Math.random() * 4 : -6 - Math.random() * 9,
      size: 6 + Math.random() * 7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      shape: Math.random() > 0.35 ? 'rect' : 'circle',
      alpha: 1,
      gravity: isShower ? 0.08 : 0.24
    });
  }

  if (animId) return;

  const tick = () => {
    const c = getCanvas();
    if (!c) {
      animId = null;
      return;
    }
    ctx.clearRect(0, 0, c.width, c.height);

    particles = particles.filter((p) => p.y < c.height + 30 && p.alpha > 0.04);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      if (p.y > c.height * 0.78) {
        p.alpha -= 0.02;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, c.width, c.height);
      animId = null;
    }
  };

  animId = requestAnimationFrame(tick);
}

export function clearConfetti() {
  particles = [];
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

