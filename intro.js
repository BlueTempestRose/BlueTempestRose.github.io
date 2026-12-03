document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('intro-active');

  const overlayHTML = `
    <div id="introOverlay" class="intro-overlay">
      <div id="crosshair" class="crosshair">
        <div class="crosshair-ring"></div>
        <div class="crosshair-dot"></div>
      </div>

      <div class="intro-topbar">
        <div class="intro-hud">
          <div class="hud-left">
            <span class="hud-label">SYS LOCKED //</span>
            <span class="hud-group">TIME <strong id="hudTime">60.0s</strong></span>
            <span class="hud-group">HITS <strong id="hudHits">0/36</strong></span>
            <span class="hud-group">SHOTS <strong id="hudShots">0</strong></span>
            <span class="hud-group">ACC <strong id="hudAcc">100%</strong></span>
            <span class="hud-group">WEAPON <strong id="hudWeapon">PULSE PISTOL</strong></span>
            <span class="hud-group">ROF <strong id="hudRof">3.8/s</strong></span>
          </div>
          <div class="hud-actions">
            <button id="ultimateBtn" class="ultimate-btn" type="button" disabled>★ ULTIMATE LOCKED</button>
            <button id="skipIntroBtn" class="skip-btn" type="button">Skip Intro &raquo;</button>
          </div>
        </div>
        <div id="introProgressBar" class="intro-progress" role="progressbar" aria-label="Targets cleared" aria-valuemin="0" aria-valuemax="36" aria-valuenow="0">
          <span id="introProgress"></span>
          <strong id="introProgressText">0 / 36 TARGETS</strong>
        </div>
      </div>

      <div class="intro-center-text">
        <p class="intro-tag">&gt; INITIALIZING LUKE_CHA_PORTFOLIO_v2.0</p>
        <h1 class="intro-title">LUKE CHA</h1>
        <p class="intro-sub" id="introSub">Hit 36 targets in 60 seconds. Hold to fire when the ARC SMG unlocks.</p>
        <p class="intro-tip">Tip: click a target to fire the PULSE PISTOL. Misses cost accuracy.</p>
      </div>

      <div id="introFail" class="intro-fail">
        <p class="fail-title">TIME UP</p>
        <p class="fail-sub">You landed <b id="failHits">0</b> of 36 hits.</p>
        <button id="retryBtn" class="btn btn-primary" type="button">Retry</button>
      </div>

      <div id="targetArena" class="target-arena"></div>
      <canvas id="fxCanvas" class="fx-canvas" aria-hidden="true"></canvas>
    </div>
  `;

  document.body.insertAdjacentHTML('afterbegin', overlayHTML);

  const overlay = document.getElementById('introOverlay');
  const crosshair = document.getElementById('crosshair');
  const arena = document.getElementById('targetArena');
  const fxCanvas = document.getElementById('fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');
  const skipBtn = document.getElementById('skipIntroBtn');
  const ultimateBtn = document.getElementById('ultimateBtn');
  const failPanel = document.getElementById('introFail');
  const retryBtn = document.getElementById('retryBtn');
  const hudTime = document.getElementById('hudTime');
  const hudHits = document.getElementById('hudHits');
  const hudShots = document.getElementById('hudShots');
  const hudAcc = document.getElementById('hudAcc');
  const hudWeapon = document.getElementById('hudWeapon');
  const hudRof = document.getElementById('hudRof');
  const progressTrack = document.getElementById('introProgressBar');
  const progressFill = document.getElementById('introProgress');
  const progressText = document.getElementById('introProgressText');
  const failHits = document.getElementById('failHits');
  const introSub = document.getElementById('introSub');
  const introTag = overlay.querySelector('.intro-tag');
  const introTitle = overlay.querySelector('.intro-title');
  const introTip = overlay.querySelector('.intro-tip');

  const TOTAL_HITS = 36;
  const TIME_LIMIT = 60;
  const START_SIZE = 82;
  const MIN_SIZE = 42;
  const GOLDEN_HIT = 8;
  const ULTIMATE_DURATION = 3200;
  const ULTIMATE_COOLDOWN = 75;
  const labels = ['FIG', 'MIS', 'DCF', '4.0', 'AI', 'VC', 'BofA', 'ROGO', '300', 'TRUMPET', 'CSV', 'SAS', 'CRE', 'AYCE', 'BU', 'SVG', 'CFA', 'HTML', 'TAB', 'PY'];

  const WEAPONS = [
    { name: 'PULSE PISTOL', unlock: 0, cooldown: 250, mode: 'single', bolts: 1, color: '#c8a44d', thick: 3, rate: '4.0/s', radius: 1 },
    { name: 'TRI-BURST', unlock: 6, cooldown: 470, mode: 'burst', bolts: 3, gap: 70, color: '#e8cfa0', thick: 3, rate: '6.4/s', radius: 1 },
    { name: 'ARC SMG', unlock: 11, cooldown: 95, mode: 'auto', bolts: 1, color: '#a37b32', thick: 2.5, rate: '10.5/s', radius: 1 },
    { name: 'RAIL LANCE', unlock: 19, cooldown: 850, mode: 'single', bolts: 1, color: '#f0c75e', thick: 7, rate: '1.2/s', radius: 1.7 },
    { name: 'NOVA STORM', unlock: 24, cooldown: 120, mode: 'spread', bolts: 5, gap: 22, color: '#d9b968', thick: 2.5, rate: '8.3/s', radius: 1.1 }
  ];

  const WEAPON_TIPS = [
    'Tip: click a target to fire the PULSE PISTOL. Misses cost accuracy.',
    'Tip: TRI-BURST fires three bolts per click. Lead the moving targets.',
    'Tip: click and hold for rapid fire with the ARC SMG.',
    'Tip: RAIL LANCE has a wider hit radius. Make each heavy shot count.',
    'Tip: hold to spray NOVA STORM. Five bolts per burst, pure mayhem.'
  ];

  // Hit sparks live on one canvas as crisp strokes, not soft glow sprites.
  const FIREWORK_COLORS = ['#ffffff', '#e8cfa0', '#b99a55', '#c96f52', '#e0b96a', '#b8a56a', '#d9b968', '#f0c75e'];
  let particles = [];
  let fxRunning = false;
  let fxLast = 0;
  let fxWidth = 0;
  let fxHeight = 0;

  function resizeFx() {
    // CSS-pixel resolution keeps every spark line sharp and every clear cheap.
    fxWidth = window.innerWidth;
    fxHeight = window.innerHeight;
    fxCanvas.width = Math.round(fxWidth);
    fxCanvas.height = Math.round(fxHeight);
    fxCtx.setTransform(1, 0, 0, 1, 0, 0);
    fxCtx.lineCap = 'butt';
  }

  function clearFx() {
    particles = [];
    fxCtx.clearRect(0, 0, fxWidth, fxHeight);
  }

  function burst(x, y, color) {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 3 + Math.random() * 5.2;
      const c = i % 5 === 0 ? '#ffffff' : (i % 3 === 0 ? color : FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)]);
      particles.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.9,
        life: 1,
        decay: 0.032 + Math.random() * 0.018,
        width: 1.2 + Math.random() * 1.5,
        color: c
      });
    }
    if (particles.length > 120) particles.splice(0, particles.length - 120);
    if (!fxRunning) {
      fxLast = performance.now();
      fxRunning = true;
      requestAnimationFrame(fxLoop);
    }
  }

  function fxLoop(now) {
    const elapsed = now - fxLast;
    const step = elapsed > 0 ? Math.min(2.5, elapsed / 16.67) : 1;
    fxLast = now;
    fxCtx.clearRect(0, 0, fxWidth, fxHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.x += p.vx * step;
      p.y += p.vy * step;
      const drag = Math.pow(0.972, step);
      p.vx *= drag;
      p.vy = p.vy * drag + 0.18 * step;
      p.life -= p.decay * step;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      fxCtx.strokeStyle = p.color;
      fxCtx.lineWidth = p.width;
      fxCtx.beginPath();
      fxCtx.moveTo(p.prevX, p.prevY);
      fxCtx.lineTo(p.x, p.y);
      fxCtx.stroke();

      // A tiny white-hot head keeps each streak readable as its own spark.
      fxCtx.fillStyle = '#ffffff';
      fxCtx.fillRect(p.x - 0.75, p.y - 0.75, 1.5, 1.5);
    }
    fxCtx.globalAlpha = 1;

    if (particles.length) requestAnimationFrame(fxLoop);
    else fxRunning = false;
  }

  window.addEventListener('resize', resizeFx);
  resizeFx();

  let hits = 0;
  let shots = 0;
  let size = START_SIZE;
  let speed = 0.14;
  let weaponIndex = 0;
  let active = false;
  let startTime = 0;
  let rafId = null;
  let targets = [];
  let aim = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let firing = false;
  let lastShot = 0;
  let timers = [];
  let hiddenAt = 0;
  let liveLasers = [];
  let lastTipColor = '';
  let lastHudTime = 0;
  let goldenSpawned = false;
  let ultimateReady = false;
  let ultimateActive = false;
  let ultimateSpent = false;
  let ultimateUntil = 0;

  function weapon() { return WEAPONS[weaponIndex]; }

  function accuracy() {
    return shots === 0 ? 100 : Math.round((hits / shots) * 100);
  }

  function updateHud() {
    const cleared = Math.min(hits, TOTAL_HITS);
    const percent = Math.round((cleared / TOTAL_HITS) * 100);
    hudHits.textContent = `${cleared}/${TOTAL_HITS}`;
    hudShots.textContent = shots;
    hudAcc.textContent = `${accuracy()}%`;
    hudWeapon.textContent = ultimateActive ? 'OVERDRIVE' : weapon().name;
    hudRof.textContent = ultimateActive ? '13.3/s' : weapon().rate;
    progressFill.style.width = `${percent}%`;
    progressText.textContent = `${cleared} / ${TOTAL_HITS} TARGETS`;
    progressTrack.setAttribute('aria-valuenow', cleared);

    const tip = ultimateActive ? 'ULTIMATE ACTIVE // AUTO-FIRE ENGAGED' : WEAPON_TIPS[weaponIndex];
    if (introTip.textContent !== tip) introTip.textContent = tip;
    const color = ultimateActive ? '#e0b96a' : weapon().color;
    if (lastTipColor !== color) {
      introTip.style.setProperty('--tip', color);
      lastTipColor = color;
    }
  }

  function addTimer(fn, delay) {
    const id = setTimeout(fn, delay);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function sparkAt(x, y, color) {
    crosshair.classList.add('firing');
    addTimer(() => crosshair.classList.remove('firing'), 90);

    const spark = document.createElement('div');
    spark.className = 'shot-spark';
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty('--spark', color || '#c8a44d');
    overlay.appendChild(spark);
    addTimer(() => spark.remove(), 360);
  }

  function popupAt(x, y, text, bad) {
    const popup = document.createElement('div');
    popup.className = bad ? 'hit-popup miss' : 'hit-popup';
    popup.textContent = text;
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    overlay.appendChild(popup);
    addTimer(() => popup.remove(), 620);
  }

  // Visible laser from the bottom-center gun to the exact point that was fired at.
  function drawLaser(x, y, w, withFlash) {
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight - 6;
    const dx = x - originX;
    const dy = y - originY;
    const length = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;

    const bolt = document.createElement('div');
    bolt.className = 'laser-bolt';
    bolt.style.setProperty('--laser', w.color);
    bolt.style.setProperty('--thick', `${w.thick}px`);
    bolt.style.left = `${originX}px`;
    bolt.style.top = `${originY}px`;
    bolt.style.width = `${length}px`;
    bolt.style.transform = `rotate(${angle}deg)`;
    overlay.appendChild(bolt);
    liveLasers.push(bolt);
    if (liveLasers.length > 10) liveLasers.shift().remove();
    addTimer(() => {
      bolt.remove();
      const i = liveLasers.indexOf(bolt);
      if (i !== -1) liveLasers.splice(i, 1);
    }, 200);

    // One muzzle flash per trigger pull is enough, even with a five-bolt spray.
    if (withFlash !== false) {
      const flash = document.createElement('div');
      flash.className = 'muzzle-flash';
      flash.style.setProperty('--laser', w.color);
      flash.style.left = `${originX}px`;
      flash.style.top = `${originY}px`;
      overlay.appendChild(flash);
      addTimer(() => flash.remove(), 180);
    }
  }

  function hitTest(x, y, radiusScale) {
    for (const t of targets) {
      if (t.dead) continue;
      const tx = t.x / 100 * window.innerWidth;
      const ty = t.y / 100 * window.innerHeight;
      if (Math.hypot(tx - x, ty - y) <= size * 0.62 * (radiusScale || 1)) {
        registerHit(t, x, y);
        return true;
      }
    }
    return false;
  }

  function fireBolt(x, y, withFlash) {
    if (!active) return;
    const w = ultimateActive
      ? { ...weapon(), color: '#e0b96a', thick: 3.5, radius: 1.3, mode: 'auto' }
      : weapon();
    shots += 1;
    drawLaser(x, y, w, withFlash);
    if (withFlash !== false) sparkAt(x, y, w.color);

    const hit = hitTest(x, y, w.radius);
    if (!hit && w.mode !== 'auto' && w.mode !== 'spread') popupAt(x, y, 'MISS', true);

    // Cheap per-bolt update; the full HUD refresh happens once per trigger pull.
    hudShots.textContent = shots;
    hudAcc.textContent = `${accuracy()}%`;
  }

  function triggerPull() {
    if (!active) return;
    const w = weapon();
    const x = aim.x;
    const y = aim.y;

    if (w.mode === 'spread') {
      // Center bolt stays on target, the rest spray outward in a noisy ring.
      for (let i = 0; i < w.bolts; i++) {
        addTimer(() => {
          const angle = (i / w.bolts) * Math.PI * 2 + Math.random() * 0.45;
          const distance = i === 0 ? 0 : 18 + Math.random() * 14;
          fireBolt(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, i === 0);
        }, i * w.gap);
      }
    } else if (w.mode === 'burst') {
      for (let i = 0; i < w.bolts; i++) {
        addTimer(() => {
          const jitter = i === 0 ? 0 : (Math.random() - 0.5) * 22;
          fireBolt(x + jitter, y + jitter * 0.4, i === 0);
        }, i * w.gap);
      }
    } else {
      fireBolt(x, y, true);
    }
    updateHud();
  }

  function upgradeWeapon() {
    let next = weaponIndex;
    for (let i = WEAPONS.length - 1; i >= 0; i--) {
      if (hits >= WEAPONS[i].unlock) { next = i; break; }
    }
    if (next !== weaponIndex) {
      weaponIndex = next;
      updateHud();
      introTip.classList.remove('flash');
      void introTip.offsetWidth;
      introTip.classList.add('flash');
      const toast = document.createElement('div');
      toast.className = 'weapon-toast';
      toast.style.setProperty('--toast', weapon().color);
      toast.innerHTML = `<b>WEAPON UPGRADED</b><span>${weapon().name} // ${weapon().rate}</span>`;
      overlay.appendChild(toast);
      addTimer(() => toast.remove(), 1500);
    }
  }

  function grantUltimate(x, y) {
    if (ultimateReady || ultimateActive || ultimateSpent) return;
    ultimateReady = true;
    ultimateBtn.disabled = false;
    ultimateBtn.textContent = '★ DEPLOY ULTIMATE';
    ultimateBtn.classList.add('ready');
    popupAt(x, y, 'ULTIMATE READY');

    const toast = document.createElement('div');
    toast.className = 'ult-toast';
    toast.style.setProperty('--toast', '#e0b96a');
    toast.innerHTML = '<b>ULTIMATE READY</b><span>DEPLOY FOR 3.2s OF AUTO-FIRE</span>';
    overlay.appendChild(toast);
    addTimer(() => toast.remove(), 1900);
  }

  function deployUltimate() {
    if (!ultimateReady || ultimateActive || ultimateSpent || !active) return;
    ultimateReady = false;
    ultimateActive = true;
    ultimateSpent = true;
    ultimateUntil = performance.now() + ULTIMATE_DURATION;
    firing = false;
    lastShot = 0;
    ultimateBtn.disabled = true;
    ultimateBtn.textContent = '★ ULTIMATE ACTIVE';
    ultimateBtn.classList.remove('ready');
    ultimateBtn.classList.add('active');
    updateHud();
  }

  function endUltimate() {
    if (!ultimateActive) return;
    ultimateActive = false;
    ultimateUntil = 0;
    ultimateBtn.disabled = true;
    ultimateBtn.textContent = '★ ULTIMATE SPENT';
    ultimateBtn.classList.remove('active');
    updateHud();
  }

  function nearestTarget() {
    let best = null;
    let bestDist = Infinity;
    for (const t of targets) {
      if (t.dead) continue;
      const x = t.x / 100 * window.innerWidth;
      const y = t.y / 100 * window.innerHeight;
      const dist = Math.hypot(x - window.innerWidth / 2, y - window.innerHeight / 2);
      if (dist < bestDist) {
        bestDist = dist;
        best = t;
      }
    }
    return best;
  }

  function autoFireUltimate() {
    const t = nearestTarget();
    if (!t) return;
    const x = t.x / 100 * window.innerWidth;
    const y = t.y / 100 * window.innerHeight;
    aim = { x, y };
    crosshair.style.setProperty('--cx', `${x}px`);
    crosshair.style.setProperty('--cy', `${y}px`);
    fireBolt(x, y, true);
  }

  function pickPosition() {
    let x = 0;
    let y = 0;
    for (let attempt = 0; attempt < 12; attempt++) {
      x = 12 + Math.random() * 76;
      y = 22 + Math.random() * 56;
      const clear = targets.every((t) => Math.hypot(t.x - x, t.y - y) > 24);
      if (clear) break;
    }
    return { x, y };
  }

  function spawnTarget(golden) {
    if (!active || targets.length >= 3) return;

    const { x, y } = pickPosition();
    const label = golden ? 'ULT' : labels[Math.floor(Math.random() * labels.length)];
    const scale = 1100 / window.innerWidth;
    const drift = golden ? 0.78 : 1;

    const target = {
      x,
      y,
      vx: (Math.random() > 0.5 ? 1 : -1) * speed * scale * (0.85 + Math.random() * 0.45) * drift,
      vy: (Math.random() > 0.5 ? 1 : -1) * speed * scale * (0.85 + Math.random() * 0.45) * drift,
      dead: false,
      golden: golden === true,
      el: document.createElement('div')
    };

    target.el.className = golden ? 'shooting-target golden-target' : 'shooting-target';
    target.el.style.setProperty('--size', `${size}px`);
    target.el.style.setProperty('--tx', `${x / 100 * window.innerWidth}px`);
    target.el.style.setProperty('--ty', `${y / 100 * window.innerHeight}px`);
    target.el.innerHTML = `
      <div class="target-outer">
        <div class="target-inner"><span>${label}</span></div>
      </div>
    `;

    targets.push(target);
    arena.appendChild(target.el);
  }

  function registerHit(target, x, y) {
    target.dead = true;
    target.el.classList.add('destroyed');
    const dyingEl = target.el;
    addTimer(() => dyingEl.remove(), 240);
    targets = targets.filter((t) => t !== target);

    hits += 1;
    size = Math.max(MIN_SIZE, size - 1.3);
    speed *= 1.04;

    targets.forEach((t) => {
      t.vx *= 1.04;
      t.vy *= 1.04;
      t.el.style.setProperty('--size', `${size}px`);
    });

    const goldenHit = target.golden && !ultimateSpent && !ultimateActive;
    burst(x, y, goldenHit ? '#e0b96a' : weapon().color);
    if (goldenHit) grantUltimate(x, y);
    else popupAt(x, y, '+' + (100 + hits * 10));
    upgradeWeapon();
    updateHud();

    if (hits >= TOTAL_HITS) {
      win();
      return;
    }

    if (!goldenSpawned && hits >= GOLDEN_HIT && hits < TOTAL_HITS / 2) {
      goldenSpawned = true;
      spawnTarget(true);
    } else {
      spawnTarget();
    }
  }

  function win() {
    active = false;
    firing = false;
    endUltimate();
    cancelAnimationFrame(rafId);
    clearTimers();
    introTag.textContent = '> TARGETS CLEARED / 36 OF 36';
    introTitle.textContent = 'ACCESS GRANTED';
    introTitle.classList.add('granted');
    introSub.textContent = 'Nice aim. Loading the portfolio.';
    introTip.textContent = '';
    progressFill.style.width = '100%';
    progressText.textContent = `${TOTAL_HITS} / ${TOTAL_HITS} TARGETS`;
    progressTrack.setAttribute('aria-valuenow', TOTAL_HITS);
    addTimer(unlockPortfolio, 650);
  }

  function lose() {
    active = false;
    firing = false;
    endUltimate();
    cancelAnimationFrame(rafId);
    clearTimers();
    targets.forEach((t) => t.el.remove());
    targets = [];
    clearFx();
    hudTime.textContent = '0.0s';
    failHits.textContent = hits;
    failPanel.classList.add('show');
  }

  // One loop drives both target movement and held-trigger fire.
  function gameLoop(now) {
    if (!active) return;
    if (document.hidden) {
      rafId = requestAnimationFrame(gameLoop);
      return;
    }

    const remaining = TIME_LIMIT - (now - startTime) / 1000;
    // Ten text writes per second is plenty for a one-decimal clock.
    if (now - lastHudTime >= 100) {
      lastHudTime = now;
      hudTime.textContent = `${Math.max(0, remaining).toFixed(1)}s`;
      hudTime.classList.toggle('urgent', remaining <= 5);
    }

    if (remaining <= 0) {
      lose();
      return;
    }

    for (const t of targets) {
      if (t.dead) continue;
      t.x += t.vx;
      t.y += t.vy;

      if (t.x <= 8 || t.x >= 90) t.vx *= -1;
      if (t.y <= 16 || t.y >= 82) t.vy *= -1;

      t.x = Math.min(90, Math.max(8, t.x));
      t.y = Math.min(82, Math.max(16, t.y));
      t.el.style.setProperty('--tx', `${t.x / 100 * window.innerWidth}px`);
      t.el.style.setProperty('--ty', `${t.y / 100 * window.innerHeight}px`);
    }

    if (ultimateActive) {
      if (now >= ultimateUntil) endUltimate();
      else if (now - lastShot >= ULTIMATE_COOLDOWN) {
        lastShot = now;
        autoFireUltimate();
      }
    } else {
      const w = weapon();
      if (firing && (w.mode === 'auto' || w.mode === 'spread') && now - lastShot >= w.cooldown) {
        lastShot = now;
        triggerPull();
      }
    }

    if (!active) return;
    rafId = requestAnimationFrame(gameLoop);
  }

  function reset() {
    clearTimers();
    cancelAnimationFrame(rafId);
    targets.forEach((t) => t.el.remove());
    targets = [];
    hits = 0;
    shots = 0;
    size = START_SIZE;
    speed = 0.14;
    weaponIndex = 0;
    firing = false;
    hiddenAt = 0;
    lastHudTime = 0;
    goldenSpawned = false;
    ultimateReady = false;
    ultimateActive = false;
    ultimateSpent = false;
    ultimateUntil = 0;
    liveLasers.forEach((b) => b.remove());
    liveLasers = [];
    overlay.querySelectorAll('.weapon-toast, .ult-toast').forEach((el) => el.remove());
    ultimateBtn.disabled = true;
    ultimateBtn.textContent = '★ ULTIMATE LOCKED';
    ultimateBtn.classList.remove('ready', 'active');
    clearFx();
    active = true;
    startTime = performance.now();

    failPanel.classList.remove('show');
    introTag.textContent = '> INITIALIZING LUKE_CHA_PORTFOLIO_v2.0';
    introTitle.textContent = 'LUKE CHA';
    introTitle.classList.remove('granted');
    introSub.textContent = 'Hit 36 targets in 60 seconds. Hold to fire when the ARC SMG unlocks.';

    updateHud();
    hudTime.classList.remove('urgent');
    spawnTarget();
    spawnTarget();
    spawnTarget();
    rafId = requestAnimationFrame(gameLoop);
  }

  function unlockPortfolio() {
    active = false;
    firing = false;
    cancelAnimationFrame(rafId);
    clearTimers();
    overlay.classList.add('unlocked');
    document.body.classList.remove('intro-active');
    addTimer(() => overlay.remove(), 750);
  }

  document.addEventListener('pointermove', (e) => {
    aim = { x: e.clientX, y: e.clientY };
    if (!active) return;
    crosshair.style.setProperty('--cx', `${e.clientX}px`);
    crosshair.style.setProperty('--cy', `${e.clientY}px`);
  });

  arena.addEventListener('pointerdown', (e) => {
    if (!active || ultimateActive) return;
    aim = { x: e.clientX, y: e.clientY };
    triggerPull();
    if (weapon().mode === 'auto' || weapon().mode === 'spread') {
      firing = true;
      lastShot = performance.now();
    }
  });

  document.addEventListener('pointerup', () => { firing = false; });
  window.addEventListener('blur', () => { firing = false; });

  // Pause the clock and held fire while the tab is in the background.
  document.addEventListener('visibilitychange', () => {
    if (!active) return;
    if (document.hidden) {
      hiddenAt = performance.now();
      firing = false;
    } else if (hiddenAt) {
      const away = performance.now() - hiddenAt;
      startTime += away;
      if (ultimateActive) ultimateUntil += away;
      hiddenAt = 0;
    }
  });

  ultimateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    deployUltimate();
  });

  skipBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    unlockPortfolio();
  });

  retryBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    reset();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.classList.contains('unlocked')) unlockPortfolio();
  });

  reset();
});
