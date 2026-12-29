(() => {
  const header = document.getElementById('siteHeader');

  // Act 1: Multi-Scene Cinematic Scroll Hero elements
  const cinemaTrack = document.getElementById('top');
  const frame1 = document.getElementById('frame1');
  const frame2 = document.getElementById('frame2');
  const frame3 = document.getElementById('frame3');
  const frame1Img = frame1?.querySelector('img');
  const frame2Img = frame2?.querySelector('img');
  const frame3Img = frame3?.querySelector('img');
  const caption1 = document.getElementById('caption1');
  const caption2 = document.getElementById('caption2');
  const caption3 = document.getElementById('caption3');
  const cinemaCurtain = document.getElementById('cinemaCurtain');
  const cinemaRailFill = document.getElementById('cinemaRailFill');
  const cinemaChapter = document.getElementById('cinemaChapter');
  const cinemaMeter = document.getElementById('cinemaMeter');

  // Act 2: Haulpoint Horizontal Services Strip elements
  const track = document.getElementById('services');
  const strip = document.getElementById('strip');
  const giantLetters = document.getElementById('giantLetters');
  const progressBar = document.getElementById('stageProgress');
  const telemetryText = document.getElementById('telemetryText');
  const cards = Array.from(document.querySelectorAll('[data-card]'));

  // Act 3: Showcase parallax images
  const parallaxBoxes = Array.from(document.querySelectorAll('[data-parallax-media]'));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let trackScrollSpan = vh * 2;
  let smoothY = window.scrollY;
  let lastY = window.scrollY;
  let lastTime = performance.now();
  let smoothVel = 0;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Smooth window opacity: fades in [in0..in1], holds, fades out [out0..out1]
  function windowAlpha(p, in0, in1, out0, out1) {
    const fadeIn = in1 > in0 ? smoothstep(in0, in1, p) : 1;
    const fadeOut = out1 > out0 ? 1 - smoothstep(out0, out1, p) : 1;
    return fadeIn * fadeOut;
  }

  function measure() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    if (track && strip) {
      const stripWidth = strip.scrollWidth;
      const travel = Math.max(stripWidth - vw * 0.72, vw * 0.8);
      trackScrollSpan = Math.max(vh * 1.4, travel * 1.05);
      track.style.height = `${Math.round(vh + trackScrollSpan)}px`;
    }
  }

  function tick(now) {
    const dt = Math.max(1, now - lastTime);
    lastTime = now;

    const rawY = window.scrollY;
    if (reducedMotion) {
      smoothY = rawY;
    } else {
      smoothY += (rawY - smoothY) * (1 - Math.exp(-dt / 105));
    }

    const instVel = Math.abs(rawY - lastY) / (dt / 16);
    smoothVel += (instVel - smoothVel) * 0.14;
    lastY = rawY;

    if (header) {
      header.classList.toggle('scrolled', rawY > 24);
    }

    // ===========================
    // ACT 1: MULTI-SCENE CINEMATIC HERO
    // ===========================
    if (cinemaTrack && frame1 && frame2 && frame3) {
      const cinemaSpan = Math.max(1, cinemaTrack.offsetHeight - vh);
      const p = clamp((smoothY - cinemaTrack.offsetTop) / cinemaSpan, 0, 1);

      // Scene 1 camera push-in (0.0 -> 0.42)
      const s1Scale = lerp(1.0, 1.16, smoothstep(0.0, 0.42, p));
      if (frame1Img) {
        frame1Img.style.transform = `scale(${s1Scale.toFixed(4)})`;
      }

      // Scene 2 vertical cinema wipe (0.28 -> 0.48) + slow pull-back
      const wipe2 = smoothstep(0.28, 0.48, p);
      frame2.style.clipPath = `inset(${((1 - wipe2) * 100).toFixed(2)}% 0 0 0)`;
      if (frame2Img) {
        const s2Scale = lerp(1.15, 1.02, smoothstep(0.28, 0.72, p));
        frame2Img.style.transform = `scale(${s2Scale.toFixed(4)})`;
      }

      // Scene 3 vertical cinema wipe (0.60 -> 0.78) + slow zoom-in
      const wipe3 = smoothstep(0.60, 0.78, p);
      frame3.style.clipPath = `inset(${((1 - wipe3) * 100).toFixed(2)}% 0 0 0)`;
      if (frame3Img) {
        const s3Scale = lerp(1.02, 1.14, smoothstep(0.60, 0.98, p));
        frame3Img.style.transform = `scale(${s3Scale.toFixed(4)})`;
      }

      // Rising obsidian curtain (0.88 -> 1.00)
      if (cinemaCurtain) {
        const curtainT = smoothstep(0.88, 1.0, p);
        cinemaCurtain.style.transform = `translate3d(0, ${((1 - curtainT) * 100).toFixed(2)}%, 0)`;
      }

      // Captions with smooth entry & exit drift
      if (caption1) {
        const a1 = windowAlpha(p, 0, 0, 0.22, 0.34);
        const y1 = smoothstep(0.22, 0.34, p) * -42;
        caption1.style.opacity = a1.toFixed(3);
        caption1.style.transform = `translate3d(0, ${y1.toFixed(1)}px, 0)`;
        caption1.style.pointerEvents = a1 > 0.2 ? 'auto' : 'none';
      }

      if (caption2) {
        const a2 = windowAlpha(p, 0.38, 0.47, 0.56, 0.65);
        const y2 = (1 - smoothstep(0.38, 0.47, p)) * 34 - smoothstep(0.56, 0.65, p) * 34;
        caption2.style.opacity = a2.toFixed(3);
        caption2.style.transform = `translate3d(0, ${y2.toFixed(1)}px, 0)`;
      }

      if (caption3) {
        const a3 = windowAlpha(p, 0.70, 0.79, 0.87, 0.94);
        const y3 = (1 - smoothstep(0.70, 0.79, p)) * 34 - smoothstep(0.87, 0.94, p) * 34;
        caption3.style.opacity = a3.toFixed(3);
        caption3.style.transform = `translate3d(0, ${y3.toFixed(1)}px, 0)`;
      }

      if (cinemaRailFill) {
        cinemaRailFill.style.width = `${(p * 100).toFixed(1)}%`;
      }

      if (cinemaChapter) {
        if (p < 0.34) {
          cinemaChapter.textContent = '01 / 03 · COMMERCIAL PLANT ROOMS';
        } else if (p < 0.66) {
          cinemaChapter.textContent = '02 / 03 · INDUSTRIAL DIAGNOSTICS';
        } else {
          cinemaChapter.textContent = '03 / 03 · PRECISION MANCHESTER CRAFT';
        }
      }

      if (cinemaMeter) {
        cinemaMeter.textContent =
          p < 0.04
            ? 'SCROLL TO PLAY ↓'
            : `REEL ${String(Math.round(p * 100)).padStart(2, '0')}% · ${String(
                Math.min(99, Math.round(smoothVel * 2))
              ).padStart(2, '0')} FPS`;
      }
    }

    // ===========================
    // ACT 2: HAULPOINT HORIZONTAL SERVICES STRIP
    // ===========================
    if (track && strip) {
      const localY = smoothY - track.offsetTop;
      const r = clamp(localY / trackScrollSpan, 0, 1);
      const maxShift = Math.max(0, strip.scrollWidth - vw * 0.86);
      const stripX = -r * maxShift;
      strip.style.transform = `translate3d(${stripX.toFixed(1)}px, 0, 0)`;

      if (giantLetters) {
        const lettersShift = -r * (giantLetters.offsetWidth * 0.45);
        giantLetters.style.transform = `translate3d(${lettersShift.toFixed(1)}px, 0, 0)`;
      }

      if (progressBar) {
        progressBar.style.width = `${(r * 100).toFixed(1)}%`;
      }

      if (telemetryText) {
        const activeIdx = clamp(Math.floor(r * 5) + 1, 1, 5);
        telemetryText.textContent = `SERVICES · 0${activeIdx} / 05`;
      }

      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const s = clamp((1.05 - rect.left / vw) / 0.36, 0.1, 1.65) * 100;
        const targets = card.querySelectorAll('.sweep-text');
        for (const el of targets) {
          el.style.setProperty('--s', `${s.toFixed(1)}%`);
        }
      }
    }

    // ===========================
    // ACT 3: SUBTLE PARALLAX ON SHOWCASE PHOTOGRAPHS
    // ===========================
    if (!reducedMotion) {
      for (const box of parallaxBoxes) {
        const rect = box.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
          const offset = (progress - 0.5) * -36;
          const img = box.querySelector('img');
          if (img) {
            img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.04)`;
          }
        }
      }
    }

    requestAnimationFrame(tick);
  }

  // Scroll-triggered section reveals
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 }
    );
    for (const el of revealEls) io.observe(el);
  } else {
    for (const el of revealEls) el.classList.add('is-visible');
  }

  // Honest Quote Form -> Prefilled mailto
  const quoteForm = document.getElementById('quoteForm');
  const formNote = document.getElementById('formNote');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(quoteForm);
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const service = String(fd.get('service') || '').trim();
      const details = String(fd.get('details') || '').trim();

      const subject = `Quote Request: ${service} — ${name}`;
      const body = [
        'Hello Manchester Plumbing & Heating,',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        '',
        'Details:',
        details,
      ].join('\n');

      window.location.href = `mailto:info@manchesterplumbingandheating.co.uk?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      if (formNote) {
        formNote.textContent =
          'Opened your email app with your quote details prefilled. For urgent breakdowns, call 0161 635 0446.';
      }
    });
  }

  measure();
  window.addEventListener('resize', measure);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measure);
  }
  requestAnimationFrame(tick);
})();
