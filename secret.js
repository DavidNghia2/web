/**
 * ==============================================================================
 * LOGIC KHÔNG GIAN BÍ MẬT 07/11/2026 — 5 MÀN HÌNH 100DVH (SECRET.JS)
 * - Bảo vệ truy cập qua sessionStorage (chỉ mở khi nhập đúng mật mã 071126)
 * - Canvas bầu trời sao, sao băng & đom đóm phát sáng (kèm hiệu ứng bung đom đóm)
 * - Màn 0: Phong thư niêm phong sáp đỏ 3D mở đầu & kích hoạt âm thanh hợp lệ
 * - 5 Màn hình độc lập tối ưu Mobile-First (Hero+Đồng hồ -> Tâm thư cuộn nội bộ
 *   -> Bộ thẻ ảnh lật 3D -> Chòm sao 7 ngôi sao -> Giữ trái tim 3 giây)
 * - Đĩa than thu gọn trên Topbar + bong bóng Lyric thông minh
 * ==============================================================================
 */

(function () {
  'use strict';

  const SESSION_KEY = 'secret_aurora_unlocked';
  const SESSION_VAL = 'MDcxMTI2';

  function verifySecretAccess() {
    try {
      const token = sessionStorage.getItem(SESSION_KEY);
      if (token === SESSION_VAL) {
        return true;
      }
    } catch (err) {
      // Ignore storage restriction
    }
    window.location.replace('index.html');
    return false;
  }

  if (!verifySecretAccess()) {
    return;
  }

  let burstFirefliesFn = null;
  let audioSystem = null;
  let triggerLetterRevealFn = null;
  let pauseSecretVideoFn = null;
  let currentScreen = 1;
  const TOTAL_SCREENS = 5;

  document.addEventListener('DOMContentLoaded', () => {
    const cfg = window.SECRET_CONFIG;
    if (!cfg) return;

    populateStaticTexts(cfg);
    burstFirefliesFn = initAuroraFirefliesCanvas();
    audioSystem = initSecretMusicSystem(cfg.musicPlaylist || (cfg.music ? [cfg.music] : []));

    initEnvelopeStage();
    initLockAndReturnButtons();
    initMilestoneCounter(cfg);
    triggerLetterRevealFn = initHeartfeltLetter(cfg);
    pauseSecretVideoFn = initSecretVideosAndTabs(cfg);
    initFlipCardDeck(cfg);
    initConstellation(cfg);
    initHoldHeartPromise(cfg);
    initSecretScreenNavigation();
  });

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === 'string') {
      el.textContent = value;
    }
  }

  function populateStaticTexts(cfg) {
    if (cfg.envelope) {
      setText('env-eyebrow', cfg.envelope.eyebrow);
      setText('env-to-label', cfg.envelope.toLabel);
      setText('env-hint', cfg.envelope.sealHint);
      setText('env-subnote', cfg.envelope.subNote);
    }
    setText('topbar-date', cfg.milestoneDateDisplay || '07 / 11 / 2026');
    setText('letter-date-stamp', (cfg.milestoneDateDisplay || '07 / 11 / 2026').replace(/\//g, '•'));

    if (cfg.hero) {
      setText('hero-badge', cfg.hero.badge);
      setText('hero-title', cfg.hero.title);
      setText('hero-recipient', cfg.hero.recipientHighlight || cfg.recipientName);
      setText('hero-subtitle', cfg.hero.subtitle);
    }
    if (cfg.counter) {
      setText('counter-heading', cfg.counter.heading);
    }
    if (cfg.letter) {
      setText('letter-badge', cfg.letter.badge);
      setText('letter-heading', cfg.letter.heading);
      setText('letter-salutation', cfg.letter.salutation);
      setText('letter-closing', cfg.letter.closing);
      setText('letter-signature', cfg.letter.signature);
    }
    if (cfg.photosSection) {
      setText('photos-badge', cfg.photosSection.badge);
      setText('photos-heading', cfg.photosSection.heading);
      setText('photos-hint', cfg.photosSection.hint);
    }
    if (cfg.constellation) {
      setText('const-badge', cfg.constellation.badge);
      setText('const-heading', cfg.constellation.heading);
      setText('const-hint', cfg.constellation.hint);
    }
    if (cfg.holdHeart) {
      setText('promise-badge', cfg.holdHeart.badge);
      setText('promise-heading', cfg.holdHeart.heading);
      setText('hold-instruction', cfg.holdHeart.instruction);
      setText('promise-unlocked-badge', cfg.holdHeart.unlockedBadge);
      setText('promise-title', cfg.holdHeart.promiseTitle);
      setText('promise-text', cfg.holdHeart.promiseText);
      setText('promise-footer', cfg.holdHeart.promiseFooter);
    }
  }

  /* ============================================================================
   * 1. CANVAS SAO ĐÊM, SAO BĂNG & ĐOM ĐÓM PHÁT SÁNG
   * ============================================================================ */
  function initAuroraFirefliesCanvas() {
    const canvas = document.getElementById('aurora-fireflies-canvas');
    if (!canvas) return () => {};
    const ctx = canvas.getContext('2d');

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.45 + 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.006
    }));

    const fireflyColors = ['#fde68a', '#fef08a', '#6ee7b7', '#a7f3d0', '#fbcfe8'];
    const fireflies = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.3 + 1.3,
      vx: (Math.random() - 0.5) * 0.44,
      vy: (Math.random() - 0.5) * 0.4 - 0.08,
      phase: Math.random() * Math.PI * 2,
      glowSpeed: Math.random() * 0.032 + 0.014,
      color: fireflyColors[Math.floor(Math.random() * fireflyColors.length)]
    }));

    const burstParticles = [];
    const shootingStars = [];

    setInterval(() => {
      if (Math.random() < 0.55) {
        shootingStars.push({
          x: Math.random() * w * 0.75 + w * 0.1,
          y: Math.random() * h * 0.3,
          vx: Math.random() * 6 + 6,
          vy: Math.random() * 2.4 + 1.7,
          len: Math.random() * 72 + 50,
          life: 1
        });
      }
    }, 5200);

    function burst(cx, cy, count = 34) {
      const palette = ['#fde68a', '#34d399', '#38bdf8', '#c4b5fd', '#f472b6'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = Math.random() * 4.2 + 1.3;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          r: Math.random() * 3 + 1.4,
          life: 1,
          decay: Math.random() * 0.014 + 0.009,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    }

    function render() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.022;
        if (st.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.35);
        grad.addColorStop(0, `rgba(255, 255, 255, ${st.life})`);
        grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.len, st.y - st.len * 0.35);
        ctx.stroke();
      }

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        f.phase += f.glowSpeed;
        f.x += f.vx + Math.sin(f.phase * 0.7) * 0.28;
        f.y += f.vy + Math.cos(f.phase * 0.5) * 0.22;

        if (f.x < -20) f.x = w + 20;
        if (f.x > w + 20) f.x = -20;
        if (f.y < -20) f.y = h + 20;
        if (f.y > h + 20) f.y = -20;

        const glow = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(f.phase));
        const haloRadius = f.r * 5;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, haloRadius);
        grad.addColorStop(0, f.color);
        grad.addColorStop(0.35, f.color + '88');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.save();
        ctx.globalAlpha = glow;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.015;
        p.life -= p.decay;
        if (p.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(render);
    }

    render();
    return burst;
  }

  /* ============================================================================
   * 2. MÀN 0: PHONG THƯ NIÊM PHONG SÁP ĐỎ 3D (F1)
   * ============================================================================ */
  function initEnvelopeStage() {
    const stage = document.getElementById('secret-envelope-stage');
    const btnOpen = document.getElementById('btn-open-envelope');
    const env3d = document.getElementById('envelope-3d');
    const appShell = document.getElementById('secret-app-shell');

    if (!stage || !btnOpen || !env3d) return;

    let opened = false;
    btnOpen.addEventListener('click', () => {
      if (opened) return;
      opened = true;

      env3d.classList.add('opening');

      const rect = env3d.getBoundingClientRect();
      if (burstFirefliesFn) {
        burstFirefliesFn(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
      }

      if (audioSystem) {
        audioSystem.playSoftChime();
        audioSystem.startMusic();
      }

      setTimeout(() => {
        stage.classList.add('fade-out');
        document.body.classList.remove('envelope-locked');

        setTimeout(() => {
          if (appShell) {
            appShell.classList.add('revealed');
            appShell.setAttribute('aria-hidden', 'false');
          }
          // Hiển thị thoáng câu lyric tâm đắc trong 4.5s rồi tự ẩn gọn
          if (audioSystem && audioSystem.flashLyricBriefly) {
            audioSystem.flashLyricBriefly(4500);
          }
        }, 280);
      }, 950);
    });
  }

  /* ============================================================================
   * 3. ĐIỀU HƯỚNG 5 MÀN HÌNH ĐỘC LẬP (BOTTOM STORY BAR + DOTS + KEYBOARD)
   * ============================================================================ */
  function initSecretScreenNavigation() {
    const screens = Array.from(document.querySelectorAll('.secret-screen'));
    const dots = Array.from(document.querySelectorAll('.nav-dot'));
    const btnPrev = document.getElementById('btn-nav-prev');
    const btnNext = document.getElementById('btn-nav-next');
    const nextLabel = document.getElementById('nav-next-label');
    const nextArrow = btnNext ? btnNext.querySelector('.nav-next-arrow') : null;
    const stepText = document.getElementById('nav-step-text');

    const nextLabelsByScreen = {
      1: 'Đọc tâm thư 💌',
      2: 'Xem kỷ niệm 🎞️',
      3: 'Chòm sao ✨',
      4: 'Bí mật cuối 💫',
      5: 'Xem lại từ đầu ✦'
    };

    function goToScreen(num) {
      const target = Math.max(1, Math.min(TOTAL_SCREENS, num));
      currentScreen = target;

      screens.forEach((sec) => {
        const sNum = parseInt(sec.getAttribute('data-screen'), 10);
        sec.classList.toggle('active', sNum === target);
      });

      dots.forEach((dot) => {
        const dNum = parseInt(dot.getAttribute('data-goto'), 10);
        dot.classList.toggle('active', dNum === target);
      });

      if (stepText) stepText.textContent = `${target} / ${TOTAL_SCREENS}`;
      if (btnPrev) btnPrev.disabled = target === 1;
      if (nextLabel) nextLabel.textContent = nextLabelsByScreen[target] || 'Tiếp theo';
      if (nextArrow) nextArrow.textContent = target === TOTAL_SCREENS ? '↺' : '→';

      // Đóng bong bóng lyric nếu đang mở khi chuyển màn
      const lyricBubble = document.getElementById('vinyl-lyric-bubble');
      if (lyricBubble) lyricBubble.classList.add('collapsed');

      // Nếu rời khỏi Màn 3, dừng video đang chạy & khôi phục nhạc nền mượt mà
      if (target !== 3 && typeof pauseSecretVideoFn === 'function') {
        pauseSecretVideoFn(true);
      }

      // Khi vào Màn 2: cuộn đầu thư & kích hoạt hiện từng đoạn tâm thư
      if (target === 2) {
        const letterScroll = document.getElementById('letter-scroll-area');
        if (letterScroll) letterScroll.scrollTop = 0;
        if (typeof triggerLetterRevealFn === 'function') {
          triggerLetterRevealFn();
        }
      }

      if (audioSystem) {
        audioSystem.playSoftChime(580 + target * 55);
      }
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (currentScreen > 1) goToScreen(currentScreen - 1);
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        if (currentScreen < TOTAL_SCREENS) {
          goToScreen(currentScreen + 1);
        } else {
          goToScreen(1);
        }
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = parseInt(dot.getAttribute('data-goto'), 10);
        if (target && target !== currentScreen) {
          goToScreen(target);
        }
      });
    });

    // Hỗ trợ phím mũi tên trên máy tính (không xung đột khi đang focus vào thẻ ảnh lật)
    window.addEventListener('keydown', (e) => {
      if (document.body.classList.contains('envelope-locked')) return;
      if (document.activeElement && document.activeElement.id === 'active-flip-card') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (currentScreen < TOTAL_SCREENS) goToScreen(currentScreen + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (currentScreen > 1) goToScreen(currentScreen - 1);
      }
    });

    // Expose nhẹ cho test
    window.goToSecretScreen = goToScreen;
  }

  /* ============================================================================
   * 4. NÚT KHÓA LẠI KHÔNG GIAN BÍ MẬT
   * ============================================================================ */
  function initLockAndReturnButtons() {
    function lockAndReturn() {
      if (audioSystem) audioSystem.stopMusic();
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch (err) {
        // Ignore
      }
      window.location.href = 'index.html';
    }

    const btnLock = document.getElementById('btn-secret-lock');
    const btnEnvBack = document.getElementById('btn-env-back');
    if (btnLock) btnLock.addEventListener('click', lockAndReturn);
    if (btnEnvBack) btnEnvBack.addEventListener('click', lockAndReturn);
  }

  /* ============================================================================
   * 5. ĐỒNG HỒ THỜI GIAN THỰC TỪ NGÀY 07/11/2026 (F2)
   * ============================================================================ */
  function initMilestoneCounter(cfg) {
    const targetMs = new Date(cfg.milestoneDateISO || '2026-11-07T00:00:00+07:00').getTime();
    const elDays = document.getElementById('cnt-days');
    const elHours = document.getElementById('cnt-hours');
    const elMinutes = document.getElementById('cnt-minutes');
    const elSeconds = document.getElementById('cnt-seconds');
    const elSub = document.getElementById('counter-subline');

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function update() {
      const now = Date.now();
      const diffMs = now - targetMs;
      const absMs = Math.abs(diffMs);

      const totalSec = Math.floor(absMs / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      if (elDays) elDays.textContent = pad(days);
      if (elHours) elHours.textContent = pad(hours);
      if (elMinutes) elMinutes.textContent = pad(minutes);
      if (elSeconds) elSeconds.textContent = pad(seconds);

      if (elSub && cfg.counter) {
        if (diffMs >= 0 && days === 0) {
          elSub.textContent = cfg.counter.sublineToday;
        } else if (diffMs >= 0) {
          elSub.textContent = cfg.counter.sublinePast;
        } else {
          elSub.textContent = cfg.counter.sublineFuture;
        }
      }
    }

    update();
    setInterval(update, 1000);
  }

  /* ============================================================================
   * 6. TÂM THƯ HIỆN CHẬM TỪNG ĐOẠN TRONG KHUNG CUỘN NỘI BỘ (F3)
   * ============================================================================ */
  function initHeartfeltLetter(cfg) {
    const bodyEl = document.getElementById('letter-body');
    const signoffEl = document.getElementById('letter-signoff');
    const btnFast = document.getElementById('btn-reveal-all-letter');
    if (!bodyEl || !cfg.letter || !Array.isArray(cfg.letter.paragraphs)) return () => {};

    bodyEl.innerHTML = '';
    const paragraphEls = cfg.letter.paragraphs.map((text) => {
      const p = document.createElement('p');
      p.className = 'letter-paragraph';
      p.textContent = text;
      bodyEl.appendChild(p);
      return p;
    });

    let timers = [];
    let hasRevealedAll = false;

    function revealAllImmediately() {
      timers.forEach(t => clearTimeout(t));
      timers = [];
      hasRevealedAll = true;
      paragraphEls.forEach(p => p.classList.add('visible'));
      if (signoffEl) signoffEl.classList.add('visible');
      if (btnFast) {
        btnFast.textContent = 'Đã hiện đủ ✦';
        btnFast.disabled = true;
        btnFast.style.opacity = '0.65';
      }
    }

    function startSequentialReveal() {
      if (hasRevealedAll) return;
      timers.forEach(t => clearTimeout(t));
      timers = [];
      paragraphEls.forEach((p, idx) => {
        timers.push(setTimeout(() => {
          p.classList.add('visible');
        }, 120 + idx * 380));
      });
      timers.push(setTimeout(() => {
        if (signoffEl) signoffEl.classList.add('visible');
        hasRevealedAll = true;
      }, 240 + paragraphEls.length * 380));
    }

    if (btnFast) {
      btnFast.addEventListener('click', revealAllImmediately);
    }

    return startSequentialReveal;
  }

  /* ============================================================================
   * 7. BỘ THẺ ẢNH LẬT 3D TƯƠNG TÁC — VUỐT & CHẠM LẬT MẶT SAU (F4A)
   * ============================================================================ */
  function initFlipCardDeck(cfg) {
    const photos = Array.isArray(cfg.photos) ? cfg.photos : [];
    if (photos.length === 0) return;

    const cardEl = document.getElementById('active-flip-card');
    const stageEl = document.getElementById('flip-deck-stage');
    const imgEl = document.getElementById('flip-photo-img');
    const capEl = document.getElementById('flip-photo-caption');
    const dateEl = document.getElementById('flip-photo-date');
    const backTitleEl = document.getElementById('flip-back-title');
    const backMsgEl = document.getElementById('flip-back-message');
    const dotsEl = document.getElementById('deck-dots');
    const counterEl = document.getElementById('deck-counter-label');
    const btnPrev = document.getElementById('btn-deck-prev');
    const btnNext = document.getElementById('btn-deck-next');
    const btnZoom = document.getElementById('btn-zoom-photo');
    const lightbox = document.getElementById('secret-photo-lightbox');
    const lightboxImg = document.getElementById('secret-lightbox-img');
    const lightboxCap = document.getElementById('secret-lightbox-caption');
    const lightboxDate = document.getElementById('secret-lightbox-date');
    const btnCloseLightbox = document.getElementById('btn-close-lightbox');
    const lightboxBackdrop = document.getElementById('secret-lightbox-backdrop');

    let currentIdx = 0;
    let isSwiping = false;

    function openLightbox(item) {
      if (!lightbox || !lightboxImg || !item) return;
      lightboxImg.src = item.url;
      lightboxImg.alt = item.caption || 'Ảnh kỷ niệm';
      if (lightboxCap) lightboxCap.textContent = item.caption || '';
      if (lightboxDate) lightboxDate.textContent = item.date ? `✦ ${item.date} ✦` : '';
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      if (audioSystem) audioSystem.playSoftChime(780);
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    if (btnZoom) {
      btnZoom.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(photos[currentIdx]);
      });
    }
    if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });

    function renderDots() {
      if (!dotsEl) return;
      dotsEl.innerHTML = '';
      photos.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'deck-dot' + (idx === currentIdx ? ' active' : '');
        dot.setAttribute('aria-label', `Xem ảnh ${idx + 1}`);
        dot.addEventListener('click', () => goToPhoto(idx));
        dotsEl.appendChild(dot);
      });
    }

    function renderPhoto(idx) {
      const item = photos[idx];
      if (!item) return;

      if (imgEl) {
        imgEl.src = item.url;
        imgEl.alt = item.caption || `Khoảnh khắc ${idx + 1}`;
      }
      if (capEl) capEl.textContent = item.caption || '';
      if (dateEl) dateEl.textContent = item.date ? `✦ ${item.date} ✦` : '';
      if (backTitleEl) backTitleEl.textContent = item.backTitle || 'Lời nhắn bí mật';
      if (backMsgEl) backMsgEl.textContent = item.backMessage || '';
      if (counterEl) counterEl.textContent = `${idx + 1} / ${photos.length}`;

      if (dotsEl) {
        Array.from(dotsEl.children).forEach((d, i) => {
          d.classList.toggle('active', i === idx);
        });
      }
    }

    function goToPhoto(nextIdx) {
      const wrapped = (nextIdx + photos.length) % photos.length;
      if (wrapped === currentIdx) return;

      if (cardEl) {
        cardEl.classList.remove('is-flipped');
        cardEl.classList.add('switching');
      }

      setTimeout(() => {
        currentIdx = wrapped;
        renderPhoto(currentIdx);
        if (cardEl) cardEl.classList.remove('switching');
      }, 170);
    }

    function toggleFlip() {
      if (!cardEl || isSwiping) return;
      cardEl.classList.toggle('is-flipped');
      if (audioSystem) audioSystem.playSoftChime(660);
    }

    if (cardEl) {
      cardEl.addEventListener('click', toggleFlip);
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        } else if (e.key === 'ArrowRight') {
          e.stopPropagation();
          goToPhoto(currentIdx + 1);
        } else if (e.key === 'ArrowLeft') {
          e.stopPropagation();
          goToPhoto(currentIdx - 1);
        }
      });
    }

    if (btnPrev) btnPrev.addEventListener('click', () => goToPhoto(currentIdx - 1));
    if (btnNext) btnNext.addEventListener('click', () => goToPhoto(currentIdx + 1));

    if (stageEl) {
      let startX = 0;
      let startY = 0;

      stageEl.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length > 0) {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          isSwiping = false;
        }
      }, { passive: true });

      stageEl.addEventListener('touchend', (e) => {
        if (!e.changedTouches || e.changedTouches.length === 0) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;

        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          isSwiping = true;
          if (dx < 0) {
            goToPhoto(currentIdx + 1);
          } else {
            goToPhoto(currentIdx - 1);
          }
          setTimeout(() => {
            isSwiping = false;
          }, 260);
        }
      }, { passive: true });
    }

    renderDots();
    renderPhoto(0);
  }

  /* ============================================================================
   * 8. CHÒM SAO "7 ĐIỀU ANH THƯƠNG Ở MAI" (F5)
   * ============================================================================ */
  function initConstellation(cfg) {
    const stars = cfg.constellation && Array.isArray(cfg.constellation.stars)
      ? cfg.constellation.stars
      : [];
    const svgEl = document.getElementById('constellation-svg');
    const nodesEl = document.getElementById('constellation-nodes');
    const titleEl = document.getElementById('star-msg-title');
    const bodyEl = document.getElementById('star-msg-body');
    const progressEl = document.getElementById('star-progress-pill');

    if (!svgEl || !nodesEl || stars.length === 0) return;

    const visitedIds = new Set();
    const svgNS = 'http://www.w3.org/2000/svg';
    svgEl.innerHTML = '';

    for (let i = 0; i < stars.length - 1; i++) {
      const a = stars[i];
      const b = stars[i + 1];
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', String(a.x));
      line.setAttribute('y1', String(a.y));
      line.setAttribute('x2', String(b.x));
      line.setAttribute('y2', String(b.y));
      line.setAttribute('class', 'constellation-line');
      svgEl.appendChild(line);
    }

    nodesEl.innerHTML = '';
    const nodeBtns = [];

    stars.forEach((star) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'star-node';
      btn.style.left = `${star.x}%`;
      btn.style.top = `${star.y}%`;
      btn.setAttribute('aria-label', star.title);

      const core = document.createElement('span');
      core.className = 'star-core';
      const label = document.createElement('span');
      label.className = 'star-label';
      label.textContent = star.label;

      btn.appendChild(core);
      btn.appendChild(label);

      btn.addEventListener('click', () => {
        nodeBtns.forEach(n => n.classList.remove('active'));
        btn.classList.add('active', 'visited');
        visitedIds.add(star.id);

        if (titleEl) titleEl.textContent = star.title;
        if (bodyEl) bodyEl.textContent = star.message;
        if (progressEl) {
          progressEl.textContent = visitedIds.size === stars.length
            ? `✦ ${stars.length}/${stars.length} ngôi sao!`
            : `${visitedIds.size} / ${stars.length}`;
        }

        const rect = btn.getBoundingClientRect();
        if (burstFirefliesFn) {
          burstFirefliesFn(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
        }
        if (audioSystem) audioSystem.playSoftChime(740 + star.id * 45);
      });

      nodesEl.appendChild(btn);
      nodeBtns.push(btn);
    });

    if (progressEl) {
      progressEl.textContent = `0 / ${stars.length}`;
    }
  }

  /* ============================================================================
   * 9. NHẤN GIỮ TRÁI TIM CỰC QUANG 3 GIÂY MỞ LỜI HỨA BÍ MẬT (F6A)
   * ============================================================================ */
  function initHoldHeartPromise(cfg) {
    const btnHeart = document.getElementById('btn-hold-heart');
    const ringEl = document.getElementById('hold-ring-progress');
    const statusEl = document.getElementById('hold-status-text');
    const stageEl = document.getElementById('hold-heart-stage');
    const promiseCard = document.getElementById('promise-revealed-card');

    if (!btnHeart || !ringEl || !stageEl || !promiseCard) return;

    const HOLD_DURATION = 3000;
    const CIRCUMFERENCE = 2 * Math.PI * 60;
    ringEl.style.strokeDasharray = String(CIRCUMFERENCE);
    ringEl.style.strokeDashoffset = String(CIRCUMFERENCE);

    let isHolding = false;
    let isUnlocked = false;
    let holdStart = 0;
    let rafId = null;

    function startHold(e) {
      if (isUnlocked) return;
      if (e && e.cancelable) e.preventDefault();
      isHolding = true;
      holdStart = performance.now();
      btnHeart.classList.add('is-holding');
      if (statusEl) {
        statusEl.textContent = (cfg.holdHeart && cfg.holdHeart.holdingText) || 'Giữ thêm chút nữa nhé em...';
      }
      tickHold();
    }

    function cancelHold() {
      if (!isHolding || isUnlocked) return;
      isHolding = false;
      if (rafId) cancelAnimationFrame(rafId);
      btnHeart.classList.remove('is-holding');
      ringEl.style.transition = 'stroke-dashoffset 0.3s ease';
      ringEl.style.strokeDashoffset = String(CIRCUMFERENCE);
      if (statusEl) {
        statusEl.textContent = 'Giữ liền 3 giây để trái tim sáng trọn vẹn nhé em 🤍';
      }
      setTimeout(() => {
        ringEl.style.transition = '';
      }, 310);
    }

    function tickHold() {
      if (!isHolding || isUnlocked) return;
      const elapsed = performance.now() - holdStart;
      const progress = Math.min(elapsed / HOLD_DURATION, 1);
      ringEl.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));

      const remaining = Math.max(0, ((HOLD_DURATION - elapsed) / 1000)).toFixed(1);
      if (statusEl && progress < 1) {
        statusEl.textContent = `Đang mở khóa lời hứa... còn ${remaining}s ✨`;
      }

      if (progress >= 1) {
        unlockSecretPromise();
        return;
      }
      rafId = requestAnimationFrame(tickHold);
    }

    function unlockSecretPromise() {
      isUnlocked = true;
      isHolding = false;
      if (rafId) cancelAnimationFrame(rafId);
      btnHeart.classList.remove('is-holding');

      const rect = btnHeart.getBoundingClientRect();
      if (burstFirefliesFn) {
        burstFirefliesFn(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);
        setTimeout(() => {
          burstFirefliesFn(window.innerWidth * 0.3, window.innerHeight * 0.45, 36);
          burstFirefliesFn(window.innerWidth * 0.7, window.innerHeight * 0.45, 36);
        }, 280);
      }

      if (audioSystem) {
        audioSystem.playUnlockChord();
      }

      stageEl.classList.add('hidden-stage');
      promiseCard.classList.add('unlocked');
      promiseCard.setAttribute('aria-hidden', 'false');
    }

    btnHeart.addEventListener('contextmenu', (e) => e.preventDefault());
    btnHeart.addEventListener('pointerdown', startHold);
    btnHeart.addEventListener('pointerup', cancelHold);
    btnHeart.addEventListener('pointerleave', cancelHold);
    btnHeart.addEventListener('pointercancel', cancelHold);

    btnHeart.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !isHolding) startHold(e);
    });
    btnHeart.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === ' ') cancelHold();
    });
  }

  /* ============================================================================
   * 9B. TRÌNH PHÁT 2 VIDEO HIGHLIGHT & 2 TAB MÀN 3 (TỰ DỪNG NHẠC NỀN KHI PHÁT)
   * ============================================================================ */
  function initSecretVideosAndTabs(cfg) {
    const tabVideos = document.getElementById('tab-videos');
    const tabPhotos = document.getElementById('tab-photos');
    const panelVideos = document.getElementById('panel-videos');
    const panelPhotos = document.getElementById('panel-photos');
    const videoEl = document.getElementById('secret-video-player');
    const titleEl = document.getElementById('video-title');
    const subEl = document.getElementById('video-subtitle');
    const switcherEl = document.getElementById('video-switcher');

    const videos = Array.isArray(cfg.videos) ? cfg.videos : [];
    let activeVideoIdx = 0;

    function stopVideo(shouldResumeBgm) {
      if (videoEl && !videoEl.paused) {
        videoEl.pause();
      }
      if (shouldResumeBgm && audioSystem && audioSystem.resumeAfterVideo) {
        audioSystem.resumeAfterVideo();
      }
    }

    function selectVideo(idx) {
      const item = videos[idx];
      if (!item || !videoEl) return;
      const wasPlaying = !videoEl.paused;
      stopVideo(false);
      activeVideoIdx = idx;

      videoEl.src = item.src;
      if (item.poster) videoEl.poster = item.poster;
      if (titleEl) titleEl.textContent = item.title || '';
      if (subEl) subEl.textContent = item.subtitle || '';

      if (switcherEl) {
        Array.from(switcherEl.children).forEach((btn, i) => {
          btn.classList.toggle('active', i === idx);
        });
      }

      if (wasPlaying) {
        videoEl.play().catch(() => {});
      } else if (audioSystem && audioSystem.resumeAfterVideo) {
        audioSystem.resumeAfterVideo();
      }
    }

    if (switcherEl && videos.length > 0) {
      switcherEl.innerHTML = '';
      videos.forEach((v, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'video-pick-btn' + (idx === 0 ? ' active' : '');
        btn.textContent = v.tabLabel || `Clip ${idx + 1}`;
        btn.addEventListener('click', () => selectVideo(idx));
        switcherEl.appendChild(btn);
      });
      selectVideo(0);
    }

    // Đồng bộ âm thanh: khi video phát -> DỪNG nhạc nền Đĩa Than ngay lập tức
    if (videoEl) {
      videoEl.addEventListener('play', () => {
        if (audioSystem && audioSystem.pauseForVideo) {
          audioSystem.pauseForVideo();
        }
      });

      videoEl.addEventListener('pause', () => {
        if (audioSystem && audioSystem.resumeAfterVideo) {
          audioSystem.resumeAfterVideo();
        }
      });

      videoEl.addEventListener('ended', () => {
        if (audioSystem && audioSystem.resumeAfterVideo) {
          audioSystem.resumeAfterVideo();
        }
      });
    }

    function switchMode(mode) {
      const showVideos = mode === 'videos';
      if (tabVideos) {
        tabVideos.classList.toggle('active', showVideos);
        tabVideos.setAttribute('aria-selected', String(showVideos));
      }
      if (tabPhotos) {
        tabPhotos.classList.toggle('active', !showVideos);
        tabPhotos.setAttribute('aria-selected', String(!showVideos));
      }
      if (panelVideos) panelVideos.classList.toggle('active', showVideos);
      if (panelPhotos) panelPhotos.classList.toggle('active', !showVideos);

      if (!showVideos) {
        stopVideo(true);
      }
    }

    if (tabVideos) tabVideos.addEventListener('click', () => switchMode('videos'));
    if (tabPhotos) tabPhotos.addEventListener('click', () => switchMode('photos'));

    // Mặc định mở tab Video trước (có 2 clip kỷ niệm nổi bật)
    switchMode(videos.length > 0 ? 'videos' : 'photos');

    return stopVideo;
  }

  /* ============================================================================
   * 10. ĐĨA THAN PHÁT NHẠC GỌN TRÊN TOPBAR (PLAYLIST 3 BÀI + TỰ DỪNG KHI XEM CLIP)
   * ============================================================================ */
  function initSecretMusicSystem(playlistInput) {
    const audioEl = document.getElementById('secret-audio-player');
    const discEl = document.getElementById('vinyl-disc');
    const btnDisc = document.getElementById('btn-vinyl-toggle');
    const btnPlayIcon = document.getElementById('btn-vinyl-play-icon');
    const btnNext = document.getElementById('btn-vinyl-next');
    const titleEl = document.getElementById('vinyl-title');
    const artistEl = document.getElementById('vinyl-artist');
    const metaToggle = document.getElementById('vinyl-meta-toggle');
    const lyricBubble = document.getElementById('vinyl-lyric-bubble');
    const lyricText = document.getElementById('vinyl-lyric-text');

    const playlist = Array.isArray(playlistInput) && playlistInput.length > 0
      ? playlistInput
      : [{ title: 'Giai Điệu Cực Quang', artist: '', src: '', startTime: 0, highlightLyric: '' }];

    let trackIdx = 0;
    let isPlaying = false;
    let pausedByVideo = false;
    let hasSeekedCurrent = false;
    let audioCtx = null;
    let musicBoxTimer = null;
    let lyricAutoHideTimer = null;
    let noteIndex = 0;

    const auroraMelody = [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 739.99, 880.0, 659.25, 523.25, 587.33];

    function getCurrentTrack() {
      return playlist[trackIdx] || playlist[0];
    }

    function loadTrack(idx, autoPlay = false) {
      trackIdx = (idx + playlist.length) % playlist.length;
      const track = getCurrentTrack();
      hasSeekedCurrent = false;

      if (titleEl) titleEl.textContent = track.title || 'Giai Điệu Cực Quang';
      if (artistEl) artistEl.textContent = track.artist ? `${track.artist} • lyric ♫` : 'Chạm xem lyric ♫';
      if (lyricText) lyricText.textContent = track.highlightLyric || '';

      if (audioEl && track.src) {
        audioEl.loop = playlist.length <= 1;
        audioEl.src = track.src;
        audioEl.load();
      }

      if (autoPlay) {
        startMusic();
        flashLyricBriefly(3800);
      }
    }

    function ensureAudioCtx() {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playSoftChime(freq = 880) {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.75);
    }

    function playUnlockChord() {
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((f, idx) => {
        setTimeout(() => playSoftChime(f), idx * 110);
      });
    }

    function updateUI(playing) {
      isPlaying = playing;
      if (discEl) discEl.classList.toggle('spinning', playing);
      if (btnPlayIcon) btnPlayIcon.textContent = playing ? '❚❚' : '▶';
    }

    function startFallbackMusicBox() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      if (musicBoxTimer) clearInterval(musicBoxTimer);

      const playNextNote = () => {
        if (!isPlaying) return;
        const freq = auroraMelody[noteIndex % auroraMelody.length];
        noteIndex++;
        playSoftChime(freq);
      };

      updateUI(true);
      playNextNote();
      musicBoxTimer = setInterval(playNextNote, 1350);
    }

    function stopFallbackMusicBox() {
      if (musicBoxTimer) {
        clearInterval(musicBoxTimer);
        musicBoxTimer = null;
      }
    }

    function startMusic() {
      pausedByVideo = false;
      const track = getCurrentTrack();
      const hasCustomSrc = Boolean(track && track.src && track.src.trim().length > 0);
      const startTime = Number(track && track.startTime) || 0;

      if (hasCustomSrc && audioEl) {
        if (!hasSeekedCurrent && startTime > 0) {
          const seekIt = () => {
            try {
              if (audioEl.duration && startTime < audioEl.duration) {
                audioEl.currentTime = startTime;
              }
            } catch (e) {
              // Ignore
            }
            hasSeekedCurrent = true;
          };

          if (audioEl.readyState >= 1) {
            seekIt();
          } else {
            audioEl.addEventListener('loadedmetadata', seekIt, { once: true });
          }
        }

        const p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(() => updateUI(true)).catch(() => updateUI(false));
        } else {
          updateUI(true);
        }
      } else {
        startFallbackMusicBox();
      }
    }

    function stopMusic() {
      pausedByVideo = false;
      if (audioEl) audioEl.pause();
      stopFallbackMusicBox();
      updateUI(false);
    }

    function pauseForVideo() {
      if (isPlaying) {
        pausedByVideo = true;
        if (audioEl) audioEl.pause();
        stopFallbackMusicBox();
        updateUI(false);
      }
    }

    function resumeAfterVideo() {
      if (pausedByVideo) {
        pausedByVideo = false;
        startMusic();
      }
    }

    function toggleMusic() {
      if (isPlaying) stopMusic();
      else startMusic();
    }

    function nextTrack() {
      if (playlist.length <= 1) return;
      loadTrack(trackIdx + 1, true);
    }

    function flashLyricBriefly(ms = 4500) {
      const track = getCurrentTrack();
      if (!lyricBubble || !track || !track.highlightLyric) return;
      lyricBubble.classList.remove('collapsed');
      if (lyricAutoHideTimer) clearTimeout(lyricAutoHideTimer);
      lyricAutoHideTimer = setTimeout(() => {
        lyricBubble.classList.add('collapsed');
      }, ms);
    }

    if (audioEl) {
      audioEl.addEventListener('play', () => updateUI(true));
      audioEl.addEventListener('pause', () => updateUI(false));
      audioEl.addEventListener('ended', () => {
        if (playlist.length > 1) {
          loadTrack(trackIdx + 1, true);
        }
      });
    }

    if (btnDisc) btnDisc.addEventListener('click', toggleMusic);
    if (btnPlayIcon) btnPlayIcon.addEventListener('click', toggleMusic);
    if (btnNext) {
      if (playlist.length <= 1) btnNext.style.display = 'none';
      btnNext.addEventListener('click', nextTrack);
    }

    if (metaToggle && lyricBubble) {
      metaToggle.addEventListener('click', () => {
        const track = getCurrentTrack();
        if (!track || !track.highlightLyric) return;
        if (lyricAutoHideTimer) clearTimeout(lyricAutoHideTimer);
        lyricBubble.classList.toggle('collapsed');
      });
    }

    loadTrack(0, false);

    return {
      startMusic,
      stopMusic,
      toggleMusic,
      nextTrack,
      pauseForVideo,
      resumeAfterVideo,
      playSoftChime,
      playUnlockChord,
      flashLyricBriefly
    };
  }
})();
