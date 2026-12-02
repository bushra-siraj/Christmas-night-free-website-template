// ============================================================================
// DEARLINK — "The Midnight Train to Christmas" Interactive Engine (v5)
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  // --------------------------------------------------------------------------
  // 1. HYDRATE UI FROM CONFIG.JS
  // --------------------------------------------------------------------------
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  setText("passengerName", CONFIG.passengerName);
  setText("ticketSubtitle", CONFIG.ticketSubtitle);
  setText("ticketNo", `NO. ${CONFIG.trainNumber}`);
  setText("departureYear", CONFIG.departureYear);
  setText("destinationText", CONFIG.destination);
  setText("punchBtnText", CONFIG.punchButtonText);
  setText("ticketBrand", CONFIG.brandName);

  setText("cocoaSceneHeading", CONFIG.cocoaSceneHeading);
  setText("cocoaHintText", CONFIG.cocoaHintText);
  setText("journalGateHeading", CONFIG.journalGateHeading);
  setText("journalCoverTitle", CONFIG.journalCoverTitle);
  setText("journalCoverSubtitle", CONFIG.journalCoverSubtitle);
  setText("unlockJournalText", CONFIG.unlockJournalText);
  setText("closingSign", CONFIG.closingSignature);
  setText("footerBrandName", CONFIG.brandName);

  const footerLink = document.getElementById("footerBrandLink");
  if (footerLink) footerLink.href = CONFIG.brandUrl;

  const isSmallScreen = () => window.innerWidth <= 740;

  // --------------------------------------------------------------------------
  // 2. FALLING SNOW & GOLDEN STARDUST PARTICLE ENGINE
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let snowIntensity = 1;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function initParticles(count = isSmallScreen() ? 28 : 95) {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.4 + 0.8,
        speedY: Math.random() * 0.85 + 0.35,
        speedX: (Math.random() - 0.5) * 0.45,
        isGold: Math.random() < 0.2,
        alpha: Math.random() * 0.65 + 0.25
      });
    }
  }
  initParticles();

  let lastSnowTime = 0;
  function animateSnow(now = 0) {
    if (isSmallScreen() && now - lastSnowTime < 33) {
      requestAnimationFrame(animateSnow);
      return;
    }
    lastSnowTime = now;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.y += p.speedY * snowIntensity;
      p.x += p.speedX + Math.sin(p.y * 0.01) * 0.25;

      if (p.y > canvas.height) {
        p.y = -8;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold
        ? `rgba(243, 217, 123, ${p.alpha})`
        : `rgba(248, 250, 252, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animateSnow);
  }
  requestAnimationFrame(animateSnow);

  // --------------------------------------------------------------------------
  // 3. REALISTIC MULTI-LAYERED MIDNIGHT PINE WINDOW CANVASES
  // --------------------------------------------------------------------------
  const windowCanvases = [
    document.getElementById("cocoaWindowCanvas"),
    document.getElementById("journalWindowCanvas")
  ].filter(Boolean);

  function resizeWindowCanvases() {
    windowCanvases.forEach((c) => {
      const rect = c.parentElement.getBoundingClientRect();
      const dpr = isSmallScreen() ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(240, Math.floor(rect.width));
      const cssH = Math.max(130, Math.floor(rect.height));
      c.width = Math.floor(cssW * dpr);
      c.height = Math.floor(cssH * dpr);
    });
  }
  window.addEventListener("resize", () => {
    resizeWindowCanvases();
    initParticles();
  });
  resizeWindowCanvases();

  const bgStars = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.55,
    r: Math.random() * 1.4 + 0.4,
    twinkleOffset: Math.random() * Math.PI * 2
  }));

  function createTreeCluster(count, minH, maxH, spacingMin, spacingMax) {
    const list = [];
    let cursorX = 0;
    for (let i = 0; i < count; i++) {
      const h = minH + Math.random() * (maxH - minH);
      const w = h * (0.48 + Math.random() * 0.14);
      const tiers = 4;
      list.push({ x: cursorX, h, w, tiers });
      cursorX += spacingMin + Math.random() * (spacingMax - spacingMin);
    }
    return { list, totalWidth: cursorX };
  }

  const farCluster = createTreeCluster(26, 52, 86, 22, 34);
  const midCluster = createTreeCluster(22, 74, 118, 30, 46);
  const nearCluster = createTreeCluster(16, 95, 148, 46, 68);

  const windowSnow = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.8 + 0.7,
    vy: Math.random() * 0.002 + 0.0008,
    vx: -(Math.random() * 0.0025 + 0.0012)
  }));

  let scrollFar = 0;
  let scrollMid = 0;
  let scrollNear = 0;

  function drawPineTree(ctx2d, baseX, baseY, width, height, tiers, bodyColor, snowColor) {
    ctx2d.save();
    for (let t = 0; t < tiers; t++) {
      const progress = t / tiers;
      const tierTopY = baseY - height + progress * (height * 0.58);
      const tierBottomY = tierTopY + (height / tiers) * 1.55;
      const halfSpan = (width * 0.5) * (0.45 + progress * 0.65);

      ctx2d.beginPath();
      ctx2d.moveTo(baseX, tierTopY);
      ctx2d.lineTo(baseX - halfSpan, tierBottomY);
      ctx2d.quadraticCurveTo(baseX, tierBottomY - 5, baseX + halfSpan, tierBottomY);
      ctx2d.closePath();
      ctx2d.fillStyle = bodyColor;
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(baseX, tierTopY);
      ctx2d.lineTo(baseX - halfSpan * 0.88, tierBottomY - 2);
      ctx2d.lineTo(baseX - halfSpan * 0.35, tierBottomY - 5);
      ctx2d.closePath();
      ctx2d.fillStyle = snowColor;
      ctx2d.fill();
    }
    ctx2d.restore();
  }

  function drawSceneryOnCanvas(c, timeMs) {
    const wCtx = c.getContext("2d");
    const w = c.width;
    const h = c.height;
    const t = timeMs * 0.001;
    const scaleY = h / 236;

    const skyGrad = wCtx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, "#050917");
    skyGrad.addColorStop(0.55, "#0f1e3d");
    skyGrad.addColorStop(1, "#1c335e");
    wCtx.fillStyle = skyGrad;
    wCtx.fillRect(0, 0, w, h);

    const moonX = w * 0.82;
    const moonY = h * 0.24;
    const halo = wCtx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 54 * scaleY);
    halo.addColorStop(0, "rgba(255, 248, 220, 0.38)");
    halo.addColorStop(1, "rgba(255, 248, 220, 0)");
    wCtx.fillStyle = halo;
    wCtx.beginPath();
    wCtx.arc(moonX, moonY, 54 * scaleY, 0, Math.PI * 2);
    wCtx.fill();

    wCtx.fillStyle = "#fff8dc";
    wCtx.beginPath();
    wCtx.arc(moonX, moonY, 15 * scaleY, 0, Math.PI * 2);
    wCtx.fill();

    for (const st of bgStars) {
      const alpha = 0.35 + 0.55 * Math.sin(t * 2.2 + st.twinkleOffset);
      wCtx.fillStyle = `rgba(255, 250, 235, ${alpha})`;
      wCtx.beginPath();
      wCtx.arc(st.x * w, st.y * h, st.r * scaleY, 0, Math.PI * 2);
      wCtx.fill();
    }

    wCtx.fillStyle = "#16294d";
    wCtx.beginPath();
    wCtx.moveTo(0, h);
    for (let x = 0; x <= w + 20; x += 20) {
      const y = h * 0.66 + Math.sin(x * 0.012 + t * 0.15) * 9 * scaleY;
      wCtx.lineTo(x, y);
    }
    wCtx.lineTo(w, h);
    wCtx.closePath();
    wCtx.fill();

    const groundY = h - 10 * scaleY;

    for (const layer of [
      { cluster: farCluster, offset: scrollFar, body: "#0c1933", snow: "rgba(219, 234, 254, 0.42)" },
      { cluster: midCluster, offset: scrollMid, body: "#081226", snow: "rgba(226, 238, 252, 0.65)" },
      { cluster: nearCluster, offset: scrollNear, body: "#050b17", snow: "rgba(241, 245, 249, 0.88)" }
    ]) {
      for (const tree of layer.cluster.list) {
        let drawX = tree.x - layer.offset;
        if (drawX < -120) drawX += layer.cluster.totalWidth;
        if (drawX > w + 120) continue;
        drawPineTree(
          wCtx,
          drawX,
          groundY,
          tree.w,
          tree.h * scaleY,
          tree.tiers,
          layer.body,
          layer.snow
        );
      }
    }

    const snowBank = wCtx.createLinearGradient(0, h - 16 * scaleY, 0, h);
    snowBank.addColorStop(0, "#eef4fb");
    snowBank.addColorStop(1, "#cbd8e8");
    wCtx.fillStyle = snowBank;
    wCtx.fillRect(0, h - 13 * scaleY, w, 13 * scaleY);

    for (const flake of windowSnow) {
      wCtx.fillStyle = "rgba(255, 255, 255, 0.75)";
      wCtx.beginPath();
      wCtx.arc(flake.x * w, flake.y * h, flake.r * scaleY, 0, Math.PI * 2);
      wCtx.fill();
    }
  }

  let lastWindowTime = 0;
  function renderAllWindows(timeMs) {
    if (isSmallScreen() && timeMs - lastWindowTime < 33) {
      requestAnimationFrame(renderAllWindows);
      return;
    }
    lastWindowTime = timeMs;

    scrollFar = (scrollFar + 0.35) % farCluster.totalWidth;
    scrollMid = (scrollMid + 0.85) % midCluster.totalWidth;
    scrollNear = (scrollNear + 1.65) % nearCluster.totalWidth;

    for (const flake of windowSnow) {
      flake.x += flake.vx;
      flake.y += flake.vy;
      if (flake.x < 0) flake.x = 1;
      if (flake.y > 0.94) {
        flake.y = 0;
        flake.x = Math.random();
      }
    }

    if (isSmallScreen()) {
      const viewTop = window.scrollY - 220;
      const viewBottom = window.scrollY + window.innerHeight + 220;
      windowCanvases.forEach((c) => {
        const rect = c.getBoundingClientRect();
        const absTop = rect.top + window.scrollY;
        const absBottom = absTop + rect.height;
        if (absBottom >= viewTop && absTop <= viewBottom) {
          drawSceneryOnCanvas(c, timeMs);
        }
      });
    } else {
      windowCanvases.forEach((c) => drawSceneryOnCanvas(c, timeMs));
    }

    requestAnimationFrame(renderAllWindows);
  }
  requestAnimationFrame(renderAllWindows);

  // --------------------------------------------------------------------------
  // 4. COZY AUDIO ENGINE
  // --------------------------------------------------------------------------
  let audioCtx = null;
  let isPlaying = false;
  let musicInterval = null;
  let customAudio = null;

  const audioToggle = document.getElementById("audioToggle");
  const audioIcon = document.getElementById("audioIcon");
  const audioLabel = document.getElementById("audioLabel");

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playNote(freq, duration = 0.65, volume = 0.055, type = "sine") {
    if (!audioCtx || !isPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function playSfx(kind) {
    ensureAudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (kind === "punch") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1480, now + 0.14);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (kind === "plop") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (kind === "cream") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(490, now + 0.18);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    } else if (kind === "page") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.12);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  }

  function startMusic() {
    if (isPlaying) return;
    isPlaying = true;
    audioIcon.textContent = "🎶";
    audioLabel.textContent = "Music On";

    if (CONFIG.customMusicPath && CONFIG.customMusicPath.trim() !== "") {
      customAudio = new Audio(CONFIG.customMusicPath);
      customAudio.loop = true;
      customAudio.volume = 0.45;
      customAudio.play().catch(() => startBuiltInMelody());
    } else {
      startBuiltInMelody();
    }
  }

  function startBuiltInMelody() {
    ensureAudioContext();
    const melody = [
      392.00, 523.25, 523.25, 587.33, 523.25, 493.88, 440.00, 440.00,
      440.00, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392.00,
      392.00, 659.25, 659.25, 698.46, 659.25, 587.33, 523.25, 440.00,
      392.00, 392.00, 440.00, 587.33, 493.88, 523.25, 0, 0
    ];
    let step = 0;
    musicInterval = setInterval(() => {
      if (!isPlaying) return;
      const freq = melody[step % melody.length];
      if (freq > 0) {
        playNote(freq, 0.75, 0.045, "sine");
        playNote(freq * 2, 0.4, 0.012, "triangle");
      }
      step++;
    }, 460);
  }

  function stopMusic() {
    isPlaying = false;
    audioIcon.textContent = "🔇";
    audioLabel.textContent = "Sound Off";
    if (musicInterval) clearInterval(musicInterval);
    if (customAudio) customAudio.pause();
  }

  audioToggle.addEventListener("click", () => {
    if (isPlaying) stopMusic();
    else startMusic();
  });

  // --------------------------------------------------------------------------
  // 5. SCENE UNLOCK, SCROLL TRACKING & STRICT CHAPTER 4 GATE
  // --------------------------------------------------------------------------
  const punchBtn = document.getElementById("punchBtn");
  const vintageTicket = document.getElementById("vintageTicket");
  const punchedHole = document.getElementById("punchedHole");
  const unlockHint = document.getElementById("unlockHint");
  const replayRideBtn = document.getElementById("replayRideBtn");
  const scenePill = document.getElementById("scenePill");
  const scene4 = document.getElementById("scene4");
  const unlockJournalBtn = document.getElementById("unlockJournalBtn");

  let isUnlocked = false;
  let isJournalOpened = false;

  function hideOpenJournal() {
    isJournalOpened = false;
    scene4.classList.add("journal-locked-hidden");
    scene4.setAttribute("aria-hidden", "true");
    unlockJournalBtn.disabled = false;
    setText("unlockJournalText", CONFIG.unlockJournalText);
  }

  function unlockJourney() {
    isUnlocked = true;
    document.body.classList.remove("locked");
    replayRideBtn.classList.remove("hidden");
    unlockHint.textContent = "Journey unlocked! Scroll down to the Cocoa Scene ↓";
    unlockHint.classList.add("unlocked");
    resizeWindowCanvases();
  }

  punchBtn.addEventListener("click", () => {
    playSfx("punch");
    startMusic();
    snowIntensity = 1.85;

    vintageTicket.classList.add("punched");
    punchedHole.classList.add("visible");
    punchBtn.disabled = true;
    document.getElementById("punchBtnText").textContent = "All Aboard! Unlocked ↓";

    unlockJourney();

    setTimeout(() => {
      document.getElementById("scene2").scrollIntoView({ behavior: "smooth" });
    }, 650);
  });

  replayRideBtn.addEventListener("click", () => {
    isUnlocked = false;
    hideOpenJournal();
    document.body.classList.add("locked");
    replayRideBtn.classList.add("hidden");
    vintageTicket.classList.remove("punched");
    punchedHole.classList.remove("visible");
    punchBtn.disabled = false;
    document.getElementById("punchBtnText").textContent = CONFIG.punchButtonText;
    unlockHint.textContent = "Punch your ticket to board & unlock the journey ↓";
    unlockHint.classList.remove("unlocked");
    snowIntensity = 1;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Unlock Journal button in Scene 3 -> reveals Chapter 4 & auto-scrolls down
  unlockJournalBtn.addEventListener("click", () => {
    if (!isUnlocked) return;
    isJournalOpened = true;
    playSfx("page");
    scene4.classList.remove("journal-locked-hidden");
    scene4.setAttribute("aria-hidden", "false");
    unlockJournalBtn.disabled = true;
    setText("unlockJournalText", "Journal Unlocked ✓");
    renderJournalPage(0);

    requestAnimationFrame(() => {
      scene4.scrollIntoView({ behavior: "smooth" });
    });
  });

  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      if (!isUnlocked) {
        scenePill.textContent = "Station 01 • Ticket Booth";
        return;
      }
      const s2Top = document.getElementById("scene2").offsetTop;
      const s3Top = document.getElementById("scene3").offsetTop;
      const s4Top = isJournalOpened ? scene4.offsetTop : Infinity;
      const scrollPos = window.scrollY + window.innerHeight * 0.45;

      if (isJournalOpened && scrollPos >= s4Top) {
        scenePill.textContent = "Chapter 04 • Open Journal";
      } else if (scrollPos >= s3Top) {
        scenePill.textContent = "Carriage 03 • Travel Journal";
      } else if (scrollPos >= s2Top) {
        scenePill.textContent = "Carriage 02 • Hot Cocoa";
      } else {
        scenePill.textContent = "Station 01 • Ticket Booth";
      }
    });
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 6. SCENE 2 INTERACTIONS: CREAM + MARSHMALLOWS
  // --------------------------------------------------------------------------
  const addCreamBtn = document.getElementById("addCreamBtn");
  const addMallowBtn = document.getElementById("addMallowBtn");
  const whippedCream = document.getElementById("whippedCream");
  const marshmallowsLayer = document.getElementById("marshmallowsLayer");
  const mallowCountText = document.getElementById("mallowCountText");

  let hasCream = false;
  let marshmallowCount = 0;

  addCreamBtn.addEventListener("click", () => {
    playSfx("cream");
    hasCream = !hasCream;
    whippedCream.classList.toggle("active", hasCream);
    addCreamBtn.classList.toggle("active-topping", hasCream);
    addCreamBtn.textContent = hasCream ? "🍦 Cream Added ✓" : "🍦 Add Cream";
  });

  addMallowBtn.addEventListener("click", () => {
    playSfx("plop");
    if (marshmallowCount < 4) {
      marshmallowCount++;
      const m = document.createElement("span");
      m.className = "marshmallow";
      marshmallowsLayer.appendChild(m);
    } else {
      marshmallowsLayer.innerHTML = "";
      marshmallowCount = 0;
    }
    mallowCountText.textContent = `${marshmallowCount}/4`;
    addMallowBtn.classList.toggle("active-topping", marshmallowCount > 0);
  });

  // --------------------------------------------------------------------------
  // 7. SCENE 4 INTERACTIONS: 5-PAGE LEATHER TRAVEL JOURNAL
  // --------------------------------------------------------------------------
  let currentPageIndex = 0;
  const pages = CONFIG.journalPages;

  const openBookOuter = document.querySelector(".leather-book-outer");
  const polaroidPhoto = document.getElementById("polaroidPhoto");
  const polaroidDate = document.getElementById("polaroidDate");
  const polaroidCaption = document.getElementById("polaroidCaption");
  const pageDoodle = document.getElementById("pageDoodle");
  const leftPageNum = document.getElementById("leftPageNum");
  const noteTitle = document.getElementById("noteTitle");
  const noteText = document.getElementById("noteText");
  const rightPageNum = document.getElementById("rightPageNum");

  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const pageDots = document.getElementById("pageDots");

  function getPlaceholderArt(theme) {
    const artworks = {
      "snowy-lantern": `
        <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#091126"/>
              <stop offset="100%" stop-color="#1d315c"/>
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#g1)"/>
          <circle cx="100" cy="95" r="56" fill="#ff9f1c" opacity="0.22"/>
          <rect x="96" y="45" width="8" height="135" fill="#3a2618"/>
          <polygon points="82,65 118,65 112,95 88,95" fill="#ffd166"/>
          <polygon points="78,65 122,65 100,50" fill="#2b1810"/>
          <circle cx="50" cy="45" r="2" fill="#fff"/>
          <circle cx="150" cy="60" r="2.5" fill="#f3d97b"/>
          <circle cx="65" cy="130" r="2" fill="#fff"/>
          <path d="M0 175 Q50 162 100 175 T200 175 L200 200 L0 200 Z" fill="#f8fafc"/>
        </svg>`,
      "starry-window": `
        <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="200" fill="#101d3d"/>
          <circle cx="135" cy="58" r="22" fill="#fff3b0"/>
          <polygon points="45,170 75,85 105,170" fill="#091329"/>
          <polygon points="105,170 135,95 165,170" fill="#060d1c"/>
          <text x="45" y="55" fill="#f3d97b" font-size="18">✦</text>
          <text x="90" y="40" fill="#ffffff" font-size="12">★</text>
          <path d="M0 170 L200 170 L200 200 L0 200 Z" fill="#e2e8f0"/>
        </svg>`,
      "cozy-cocoa": `
        <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="200" fill="#2b150d"/>
          <circle cx="100" cy="105" r="65" fill="#ff9f1c" opacity="0.18"/>
          <rect x="65" y="90" width="70" height="58" rx="14" fill="#9b2226"/>
          <ellipse cx="100" cy="90" rx="35" ry="9" fill="#f5ebe0"/>
          <ellipse cx="100" cy="90" rx="30" ry="6" fill="#3d1e10"/>
          <rect x="88" y="85" width="10" height="7" rx="2" fill="#fff"/>
          <rect x="102" y="86" width="10" height="7" rx="2" fill="#fff"/>
          <text x="91" y="126" fill="#f3d97b" font-size="18">❄</text>
        </svg>`,
      "midnight-pine": `
        <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="200" fill="#0b192c"/>
          <polygon points="100,32 58,105 142,105" fill="#1b4332"/>
          <polygon points="100,68 48,152 152,152" fill="#143627"/>
          <rect x="91" y="152" width="18" height="24" fill="#4a2315"/>
          <text x="91" y="30" fill="#ffd166" font-size="22">★</text>
          <circle cx="85" cy="90" r="3.5" fill="#ff6b6b"/>
          <circle cx="115" cy="115" r="3.5" fill="#ffd166"/>
          <circle cx="78" cy="132" r="3.5" fill="#f3d97b"/>
          <path d="M0 176 L200 176 L200 200 L0 200 Z" fill="#f8fafc"/>
        </svg>`,
      "north-star": `
        <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="200" fill="#101835"/>
          <circle cx="100" cy="95" r="60" fill="#d4af37" opacity="0.2"/>
          <polygon points="100,35 112,82 160,95 112,108 100,155 88,108 40,95 88,82" fill="#f3d97b"/>
          <circle cx="100" cy="95" r="10" fill="#fff"/>
          <text x="48" y="52" fill="#fff" font-size="12">✦</text>
          <text x="144" y="146" fill="#fff" font-size="14">✦</text>
        </svg>`
    };
    return artworks[theme] || artworks["snowy-lantern"];
  }

  function renderDots() {
    pageDots.innerHTML = "";
    pages.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `page-dot ${idx === currentPageIndex ? "active" : ""}`;
      dot.setAttribute("aria-label", `Go to page ${idx + 1}`);
      dot.addEventListener("click", () => {
        if (idx !== currentPageIndex) flipToPage(idx);
      });
      pageDots.appendChild(dot);
    });
  }

  function renderJournalPage(index) {
    currentPageIndex = index;
    const data = pages[index];

    if (data.image && data.image.trim() !== "") {
      polaroidPhoto.innerHTML = `<img src="${data.image}" alt="${data.polaroidCaption}" />`;
      const imgEl = polaroidPhoto.querySelector("img");
      if (imgEl) {
        imgEl.addEventListener("error", () => {
          polaroidPhoto.innerHTML = getPlaceholderArt(data.placeholderTheme);
        }, { once: true });
      }
    } else {
      polaroidPhoto.innerHTML = getPlaceholderArt(data.placeholderTheme);
    }

    polaroidDate.textContent = data.polaroidDate;
    polaroidCaption.textContent = data.polaroidCaption;
    pageDoodle.textContent = data.doodle || "❄️";
    leftPageNum.textContent = `Page 0${index + 1}`;

    noteTitle.textContent = data.noteTitle;
    noteText.textContent = data.noteText;
    rightPageNum.textContent = `${index + 1} / ${pages.length}`;

    prevPageBtn.disabled = index === 0;
    nextPageBtn.disabled = index === pages.length - 1;
    nextPageBtn.textContent = index === pages.length - 1 ? "Final Page ★" : "Next Page →";

    renderDots();
  }

  function flipToPage(newIndex) {
    const directionClass = newIndex > currentPageIndex ? "flipping-next" : "flipping-prev";
    playSfx("page");
    openBookOuter.classList.remove("flipping-next", "flipping-prev");
    void openBookOuter.offsetWidth;
    openBookOuter.classList.add(directionClass);

    setTimeout(() => {
      renderJournalPage(newIndex);
    }, 160);
  }

  prevPageBtn.addEventListener("click", () => {
    if (currentPageIndex > 0) flipToPage(currentPageIndex - 1);
  });

  nextPageBtn.addEventListener("click", () => {
    if (currentPageIndex < pages.length - 1) flipToPage(currentPageIndex + 1);
  });

  renderJournalPage(0);
});
