/* =========================================================
   WAX SEAL 3D INTERACTIVE CONTROLLER
   Dr. Minahil & Muhammad Talha — Barat Ceremony
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Audio setup
  const audio = document.getElementById('backgroundMusic');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');

  let isPlaying = false;

  function toggleMusic() {
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      isPlaying = false;
      if (musicToggle) musicToggle.classList.add('paused');
      if (musicLabel) musicLabel.textContent = 'Music';
    } else {
      audio.play().then(() => {
        isPlaying = true;
        if (musicToggle) musicToggle.classList.remove('paused');
        if (musicLabel) musicLabel.textContent = 'Sound';
      }).catch(err => {
        console.log('Audio playback interaction needed:', err);
      });
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
  }

  // =========================================================
  // ROYAL WAX SEAL ENVELOPE INTRO (wax-seal-royale architecture)
  // Enhanced 60fps Red Velvet Monogram Envelope Opening Video
  // =========================================================
  const overlay = document.getElementById('weiOverlay');
  const videoWrap = document.getElementById('weiVideoWrap');
  const video = document.getElementById('weiVideo');
  const tapWrap = document.getElementById('weiTapWrap');

  let hasOpened = false;
  let isOpening = false;
  let openStartedAt = 0;

  function startAudio() {
    if (!audio) return;
    audio.volume = 1;
    audio.play().then(() => {
      isPlaying = true;
      if (musicToggle) musicToggle.classList.remove('paused');
      if (musicLabel) musicLabel.textContent = 'Sound';
    }).catch(err => {
      console.log('Audio autoplay info:', err);
    });
  }

  function startVideo(e) {
    if (isOpening || hasOpened) return;
    if (e && e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    if (e && e.type === 'keydown') e.preventDefault();
    isOpening = true;
    openStartedAt = Date.now();

    // Immediately fade out the cue/tap label
    if (tapWrap) {
      tapWrap.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      tapWrap.style.opacity = '0';
      tapWrap.style.transform = 'translateX(-50%) scale(0.92)';
    }

    // Show video wrap immediately
    if (videoWrap) {
      videoWrap.classList.add('wei-video-in');
    }

    // Start background audio immediately within the user gesture
    startAudio();

    // Play video
    if (video) {
      const vp = video.play();
      if (vp && vp.catch) vp.catch(() => { });

      let overlayHidden = false;
      const hideOverlay = () => {
        if (overlayHidden) return;
        overlayHidden = true;
        if (overlay) {
          overlay.style.transition = 'opacity 0.25s ease';
          overlay.style.opacity = '0';
          overlay.style.pointerEvents = 'none';
          setTimeout(() => {
            overlay.style.display = 'none';
          }, 280);
        }
      };

      video.addEventListener('playing', hideOverlay, { once: true });
      // Fallback in case 'playing' is delayed
      setTimeout(hideOverlay, 120);
    } else if (overlay) {
      overlay.style.display = 'none';
    }
  }

  function finishIntro() {
    if (hasOpened) return;
    hasOpened = true;

    // Smoothly fade out video wrap into the revealed hero page
    if (videoWrap) {
      videoWrap.classList.remove('wei-video-in');
      videoWrap.classList.add('wei-video-out');
      setTimeout(() => {
        videoWrap.style.display = 'none';
      }, 650);
    }
    if (overlay) {
      overlay.style.display = 'none';
      overlay.style.pointerEvents = 'none';
    }

    // Unlock body scroll and reveal invitation
    document.body.classList.remove('intro-locked');
    document.body.classList.add('intro-opened');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Show floating audio button with smooth fade
    if (musicToggle) {
      musicToggle.style.visibility = 'visible';
      musicToggle.style.opacity = '1';
      musicToggle.style.pointerEvents = 'auto';
    }

    // Trigger resize for scratch card canvas
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
      if (typeof window.AOS !== 'undefined') {
        window.AOS.refresh();
      }
    }, 150);
  }

  function skipIntro(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    startAudio();
    if (video) {
      video.pause();
    }
    finishIntro();
  }

  if (overlay) {
    overlay.addEventListener('click', startVideo);
    overlay.addEventListener('touchstart', startVideo, { passive: true });
    overlay.addEventListener('keydown', startVideo);
  }

  if (videoWrap) {
    videoWrap.addEventListener('click', (e) => {
      if (Date.now() - openStartedAt > 600) {
        skipIntro(e);
      }
    });
  }

  if (video) {
    // Smoothly dissolve video wrap into the revealed First Page as flap clears the top
    video.addEventListener('timeupdate', () => {
      if (video.duration && video.currentTime >= video.duration - 0.45 && !video.dataset.fading) {
        video.dataset.fading = '1';
        finishIntro();
      }
    });
    video.addEventListener('ended', finishIntro);
    video.load();
  }

  // Support direct opened link
  if (window.location.search.includes('opened=true')) {
    if (overlay) overlay.style.display = 'none';
    if (videoWrap) videoWrap.style.display = 'none';
    document.body.classList.remove('intro-locked');
    document.body.classList.add('intro-opened');
    if (musicToggle) {
      musicToggle.style.visibility = 'visible';
      musicToggle.style.opacity = '1';
      musicToggle.style.pointerEvents = 'auto';
    }
  }

  // Atmospheric Gold Embers, Fireflies & Twinkling Stars Canvas on Hero
  const canvas = document.getElementById('heroParticlesCanvas');
  const heroSection = document.getElementById('hero');

  if (canvas && heroSection) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = heroSection.offsetWidth || window.innerWidth);
    let height = (canvas.height = heroSection.offsetHeight || window.innerHeight);

    let mouseX = -9999;
    let mouseY = -9999;

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    heroSection.addEventListener('mouseleave', () => {
      mouseX = -9999;
      mouseY = -9999;
    });

    heroSection.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        const rect = heroSection.getBoundingClientRect();
        mouseX = e.touches[0].clientX - rect.left;
        mouseY = e.touches[0].clientY - rect.top;
      }
    }, { passive: true });

    heroSection.addEventListener('touchend', () => {
      mouseX = -9999;
      mouseY = -9999;
    });

    window.addEventListener('resize', () => {
      width = canvas.width = heroSection.offsetWidth || window.innerWidth;
      height = canvas.height = heroSection.offsetHeight || window.innerHeight;
    });

    const particles = [];
    const count = Math.min(width > 600 ? 55 : 36, 60);

    for (let i = 0; i < count; i++) {
      const typeRand = Math.random();
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        baseR: typeRand > 0.85 ? Math.random() * 2.8 + 1.2 : Math.random() * 1.8 + 0.6,
        baseAlpha: Math.random() * 0.55 + 0.25,
        alpha: 0.5,
        speedY: Math.random() * 0.55 + 0.18,
        speedX: (Math.random() - 0.5) * 0.25,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.04 + 0.015,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.05 + 0.02,
        isStar: typeRand > 0.75,
        starSize: Math.random() * 3.5 + 2.0
      });
    }

    function drawSparkleStar(cx, cy, spikes, outerRadius, innerRadius, alpha) {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fillStyle = `rgba(255, 235, 150, ${alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#ffd700';
      ctx.fill();
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.pulse += p.pulseSpeed;

        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.35;

        // Interactive cursor repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80 && dist > 0) {
          const force = (80 - dist) / 80;
          p.x += (dx / dist) * force * 2.5;
          p.y += (dy / dist) * force * 2.5;
        }

        // Pulse alpha
        p.alpha = Math.max(0.1, Math.min(1.0, p.baseAlpha + Math.sin(p.pulse) * 0.35));

        // Recycle particle
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        if (p.isStar && Math.sin(p.pulse) > 0.4) {
          drawSparkleStar(p.x, p.y, 4, p.starSize * (0.8 + Math.sin(p.pulse) * 0.4), p.starSize * 0.25, p.alpha);
        } else {
          ctx.beginPath();
          const r = p.baseR * (0.85 + Math.sin(p.pulse) * 0.2);
          ctx.fillStyle = `rgba(255, 220, 110, ${p.alpha})`;
          ctx.shadowBlur = r * 3.5;
          ctx.shadowColor = '#d4af37';
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2, false);
          ctx.fill();
        }
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();

    // Subtle 3D Tilt / Parallax Motion on outer wrapper so palace & couple animations keep running
    const heroArtWrapper = heroSection.querySelector('.hero-art-wrapper');
    const heroContent = heroSection.querySelector('.hero-sky-content');

    if (heroArtWrapper && heroContent) {
      let targetX = 0, targetY = 0;
      let currentX = 0, currentY = 0;

      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        targetX = normX * 8;
        targetY = normY * 6;
      });

      if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
        window.addEventListener('deviceorientation', (e) => {
          if (e.gamma !== null && e.beta !== null) {
            targetX = Math.max(-8, Math.min(8, (e.gamma / 45) * 6));
            targetY = Math.max(-6, Math.min(6, ((e.beta - 45) / 45) * 5));
          }
        }, { passive: true });
      }

      function updateParallax() {
        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;
        heroArtWrapper.style.transform = `translate(${currentX * -0.45}px, ${currentY * -0.45}px)`;
        heroContent.style.transform = `translate(${currentX * 0.45}px, ${currentY * 0.45}px)`;
        requestAnimationFrame(updateParallax);
      }
      updateParallax();
    }
  }

  // 3-Split Circular Gold Foil Scratch-to-Reveal Controller (Date / Month / Year)
  const scratchCircles = document.querySelectorAll('.scratch-circle-canvas');
  const scratchNote = document.getElementById('scratchNote');
  let revealedCircles = 0;

  if (scratchCircles.length > 0) {
    scratchCircles.forEach((circleCanvas) => {
      const inner = circleCanvas.closest('.scratch-circle-inner');
      const ctx = circleCanvas.getContext('2d');
      const label = circleCanvas.dataset.label || 'SCRATCH';
      let isDrawing = false;
      let isRevealed = false;
      let lastPt = null;

      function paintFoil() {
        if (!inner || isRevealed) return;
        const rect = inner.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        circleCanvas.width = rect.width * dpr;
        circleCanvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const w = rect.width;
        const h = rect.height;
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#c89b3c');
        grad.addColorStop(0.28, '#f7df94');
        grad.addColorStop(0.52, '#fff1b8');
        grad.addColorStop(0.75, '#d4af37');
        grad.addColorStop(1, '#b58925');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Brushed metallic dust flecks
        for (let i = 0; i < 45; i++) {
          ctx.beginPath();
          ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 220, ${Math.random() * 0.45 + 0.15})`;
          ctx.fill();
        }

        // Subtle label
        ctx.fillStyle = 'rgba(56, 7, 16, 0.72)';
        ctx.font = `700 ${Math.max(9, Math.round(w * 0.1))}px "DM Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, w / 2, h / 2 - 4);

        ctx.fillStyle = 'rgba(56, 7, 16, 0.52)';
        ctx.font = `600 ${Math.max(8, Math.round(w * 0.085))}px "DM Sans", sans-serif`;
        ctx.fillText('✦', w / 2, h / 2 + Math.max(10, w * 0.14));
      }

      function getPt(e) {
        const rect = circleCanvas.getBoundingClientRect();
        const src = e.touches && e.touches[0] ? e.touches[0] : e;
        return { x: src.clientX - rect.left, y: src.clientY - rect.top };
      }

      function scratchAt(pt) {
        if (isRevealed) return;
        const w = circleCanvas.getBoundingClientRect().width || 100;
        const r = Math.max(14, w * 0.16);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = r * 2;
        if (lastPt) {
          ctx.beginPath();
          ctx.moveTo(lastPt.x, lastPt.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        lastPt = pt;
      }

      function checkReveal() {
        if (isRevealed || !circleCanvas.width || !circleCanvas.height) return;
        const data = ctx.getImageData(0, 0, circleCanvas.width, circleCanvas.height).data;
        let cleared = 0;
        let total = 0;
        for (let i = 3; i < data.length; i += 24) {
          total++;
          if (data[i] === 0) cleared++;
        }
        if (total && cleared / total > 0.36) {
          triggerCircleReveal();
        }
      }

      function triggerCircleReveal() {
        if (isRevealed) return;
        isRevealed = true;
        circleCanvas.style.opacity = '0';
        circleCanvas.style.transform = 'scale(1.08)';
        circleCanvas.style.pointerEvents = 'none';
        if (inner) inner.classList.add('is-revealed');
        revealedCircles++;
        if (revealedCircles >= scratchCircles.length && scratchNote) {
          scratchNote.textContent = '11 • January • 2027 — Save the date! ✦';
          document.dispatchEvent(new CustomEvent('invitation:date-revealed'));
          launchPetalBurst();
        } else if (scratchNote) {
          const remaining = scratchCircles.length - revealedCircles;
          scratchNote.textContent = `${remaining} more circle${remaining > 1 ? 's' : ''} left to reveal!`;
        }
      }

      circleCanvas.addEventListener('mousedown', (e) => { isDrawing = true; scratchAt(getPt(e)); });
      circleCanvas.addEventListener('mousemove', (e) => { if (isDrawing) scratchAt(getPt(e)); });
      window.addEventListener('mouseup', () => { if (isDrawing) { isDrawing = false; lastPt = null; checkReveal(); } });

      circleCanvas.addEventListener('touchstart', (e) => { e.preventDefault(); isDrawing = true; scratchAt(getPt(e)); }, { passive: false });
      circleCanvas.addEventListener('touchmove', (e) => { e.preventDefault(); if (isDrawing) scratchAt(getPt(e)); }, { passive: false });
      circleCanvas.addEventListener('touchend', () => { isDrawing = false; lastPt = null; checkReveal(); });
      circleCanvas.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerCircleReveal();
        }
      });

      paintFoil();
      if (window.ResizeObserver && inner) {
        new ResizeObserver(() => {
          if (!isRevealed) paintFoil();
        }).observe(inner);
      }
    });
  }

  // Lightweight celebratory petal burst when all 3 scratch circles reveal
  function launchPetalBurst() {
    const shower = document.createElement('div');
    shower.className = 'petal-shower';
    document.body.appendChild(shower);
    const colors = [
      'linear-gradient(135deg, #C9414F, #8C1620)',
      'linear-gradient(135deg, #E3C08A, #C9A35F)',
      'linear-gradient(135deg, #6F0B17, #3A070C)',
      'linear-gradient(135deg, #D9B36A, #C9A35F)'
    ];
    const items = [];
    for (let i = 0; i < 36; i++) {
      const el = document.createElement('i');
      const size = 8 + Math.random() * 10;
      el.style.width = size + 'px';
      el.style.height = size * 0.65 + 'px';
      el.style.borderRadius = '80% 0 80% 0';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      shower.appendChild(el);
      items.push({
        el,
        x: Math.random() * window.innerWidth,
        y: -(Math.random() * 180 + 20),
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.4 + Math.random() * 2.2,
        rot: Math.random() * 360,
        rotV: (Math.random() - 0.5) * 4,
        opacity: 0.9
      });
    }
    let frame = 0;
    function tick() {
      frame++;
      items.forEach((p) => {
        p.x += p.vx + Math.sin(frame * 0.04) * 0.4;
        p.y += p.vy;
        p.rot += p.rotV;
        if (frame > 130) p.opacity = Math.max(0, p.opacity - 0.025);
        p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
        p.el.style.opacity = p.opacity;
      });
      if (frame < 180) requestAnimationFrame(tick);
      else shower.remove();
    }
    requestAnimationFrame(tick);
  }

  // Copy Address Toast
  const copyBtn = document.getElementById('copyAddressBtn');
  const toast = document.getElementById('toastMsg');

  if (copyBtn && toast) {
    copyBtn.addEventListener('click', () => {
      const address = "Marquesina by TOPAZ, Hall No. 18, 19, Garrison Marriage Halls Complex, Lieutenant Saadat Farooq Shaheed Road, Saddar Town, Cantonment Lahore, Pakistan";
      navigator.clipboard.writeText(address).then(() => {
        toast.textContent = "Address copied to clipboard! ✦";
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2800);
      }).catch(() => {
        toast.textContent = "Venue: Marquesina by TOPAZ, Lahore";
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2800);
      });
    });
  }
});
