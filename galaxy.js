document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.createElement('canvas');
  canvas.id = 'galaxyCanvas';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  const neon = ['#ffffff', '#bae6fd', '#38bdf8', '#a78bfa', '#f472b6', '#f6b95f', '#5eead4'];
  const spriteCache = new Map();
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let stars = [];
  let motes = [];
  let shootingStars = [];
  let nebula = null;
  let lastFrame = 0;

  function rgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  }

  // Pre-render each glow once. Drawing cached sprites is far cheaper than a
  // shadowBlur or a fresh radial gradient for every star on every frame.
  function getSprite(color, size) {
    const key = `${color}@${size}`;
    if (spriteCache.has(key)) return spriteCache.get(key);

    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const r = size / 2;
    const grad = g.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, color);
    grad.addColorStop(0.3, rgba(color, 0.8));
    grad.addColorStop(1, rgba(color, 0));
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    spriteCache.set(key, c);
    return c;
  }

  function buildNebula() {
    nebula = document.createElement('canvas');
    nebula.width = width;
    nebula.height = height;
    const g = nebula.getContext('2d');
    const blobs = [
      [0.78, 0.18, '#38bdf8', 0.12],
      [0.18, 0.78, '#a78bfa', 0.11],
      [0.52, 0.46, '#f472b6', 0.055]
    ];

    for (const [bx, by, color, alpha] of blobs) {
      const grad = g.createRadialGradient(width * bx, height * by, 10, width * bx, height * by, width * 0.5);
      grad.addColorStop(0, rgba(color, alpha));
      grad.addColorStop(0.55, rgba(color, alpha * 0.35));
      grad.addColorStop(1, rgba(color, 0));
      g.fillStyle = grad;
      g.fillRect(0, 0, width, height);
    }
  }

  function initStars() {
    stars = [];
    const count = Math.max(60, Math.min(260, Math.floor(width * height / 8000)));
    for (let i = 0; i < count; i++) {
      const color = neon[Math.floor(Math.random() * neon.length)];
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.35,
        sprite: getSprite(color, 16),
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.022 + 0.004,
        driftX: (Math.random() - 0.5) * 0.13,
        driftY: (Math.random() - 0.5) * 0.13
      });
    }
  }

  function initMotes() {
    motes = [];
    const count = Math.max(8, Math.min(28, Math.floor(width * height / 70000)));
    for (let i = 0; i < count; i++) {
      const color = neon[Math.floor(Math.random() * neon.length)];
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 26 + 10,
        sprite: getSprite(color, 64),
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        alpha: Math.random() * 0.07 + 0.03
      });
    }
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    shootingStars = [];
    initStars();
    initMotes();
    buildNebula();
    if (reduceMotion && lastFrame) requestAnimationFrame(animate);
  }

  function animate(now) {
    if (!reduceMotion) requestAnimationFrame(animate);

    // Skip work while the tab is hidden or the opaque intro covers the canvas.
    if (document.hidden && !reduceMotion) { lastFrame = now; return; }
    if (document.body.classList.contains('intro-active') && !reduceMotion) { lastFrame = now; return; }
    if (!reduceMotion && now - lastFrame < 30) return;
    const step = Math.min(2.5, (now - lastFrame) / 16.67);
    lastFrame = now;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(nebula, 0, 0);

    for (const m of motes) {
      m.x += m.vx * step;
      m.y += m.vy * step;
      if (m.x < -m.r) m.x = width + m.r;
      if (m.x > width + m.r) m.x = -m.r;
      if (m.y < -m.r) m.y = height + m.r;
      if (m.y > height + m.r) m.y = -m.r;
      const s = m.r * 2;
      ctx.globalAlpha = m.alpha;
      ctx.drawImage(m.sprite, m.x - s / 2, m.y - s / 2, s, s);
    }

    for (const star of stars) {
      star.alpha += star.twinkleSpeed * step;
      if (star.alpha > 1 || star.alpha < 0.12) star.twinkleSpeed *= -1;

      star.x += star.driftX * step;
      star.y += star.driftY * step;
      if (star.x < 0) star.x = width;
      if (star.x > width) star.x = 0;
      if (star.y < 0) star.y = height;
      if (star.y > height) star.y = 0;

      const s = star.radius * 5;
      ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha));
      ctx.drawImage(star.sprite, star.x - s / 2, star.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;

    if (Math.random() < 0.035 && shootingStars.length < 4) {
      const color = neon[Math.floor(Math.random() * neon.length)];
      shootingStars.push({
        x: Math.random() * width * 0.9,
        y: Math.random() * height * 0.55,
        len: Math.random() * 130 + 60,
        speed: Math.random() * 11 + 7,
        alpha: 1,
        color,
        angle: Math.random() * 0.35 + 0.35
      });
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i];
      s.x += s.speed * step;
      s.y += s.speed * s.angle * step;
      s.alpha -= 0.018 * step;

      if (s.alpha <= 0 || s.x > width + 200) {
        shootingStars.splice(i, 1);
        continue;
      }

      const tail = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len * s.angle);
      tail.addColorStop(0, '#ffffff');
      tail.addColorStop(0.25, s.color);
      tail.addColorStop(1, rgba(s.color, 0));
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.strokeStyle = tail;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.len, s.y - s.len * s.angle);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(animate);
});
