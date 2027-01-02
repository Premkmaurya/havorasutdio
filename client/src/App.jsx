import React, { useEffect, useRef, useState } from 'react';
import { IMG_URLS, CROPS, LAMP_MAP, FRAMES } from './constants.js';
import { Chrome, NavOverlay } from './components/Chrome.jsx';
import { LineArtLamp, PreorderButton } from './components/LineArtLamp.jsx';
import { EnquiryModal } from './components/EnquiryModal.jsx';
import { FeaturedCollections } from './components/FeaturedCollections/FeaturedCollections.jsx';
import { FeaturedFurniture } from './components/FeaturedFurniture/FeaturedFurniture.jsx';
import { Footer } from './components/Footer/Footer.jsx';
import {
  ProblemStatementsSection,
  ProjectsSection,
  ServicesSection,
} from './components/Sections.jsx';

export default function App() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const goToRef = useRef(null);
  const menuOpenRef = useRef(false);
  const enquiryOpenRef = useRef(false);
  const quickViewOpenRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    enquiryOpenRef.current = enquiryOpen;
  }, [enquiryOpen]);

  useEffect(() => {
    const track = trackRef.current;
    const sections = Array.from(track.querySelectorAll('.sec'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Prevent default on all anchor clicks
    const onDocClick = (e) => {
      const a = e.target.closest('a');
      if (a) e.preventDefault();
    };
    document.addEventListener('click', onDocClick);

    // Set lamp background images once
    Object.keys(LAMP_MAP).forEach((id) => {
      const el = document.getElementById(id);
      const crop = CROPS[LAMP_MAP[id]];
      if (el) {
        el.style.backgroundImage = `url("${IMG_URLS[crop.img]}")`;
      }
    });

    // Strip-masked giant words
    const wordStates = { w0: 'in', w1: 'down', w3: 'down' };
    const wordData = {};

    function buildWordStrips(id, sw) {
      const el = document.getElementById(id);
      if (!el) return;
      const word = el.dataset.word;
      const width = parseFloat(el.dataset.wPx);
      const N = Math.ceil(width / sw) + 1;

      if (wordData[id]) {
        wordData[id].spans.forEach((sp) => sp.getAnimations().forEach((a) => a.cancel()));
      }

      const ghost = el.querySelector('.ghost');
      el.innerHTML = '';
      el.appendChild(ghost);

      const spans = [];
      const rands = [];
      let seed = word.length * 7 + word.charCodeAt(0);

      for (let i = 0; i < N; i++) {
        seed = (seed * 9301 + 49297) % 233280;
        const r = seed / 233280;
        rands.push(r);

        const strip = document.createElement('div');
        strip.className = 'strip';
        strip.style.left = `${i * sw}px`;
        strip.style.width = `${sw + 0.6}px`;

        const span = document.createElement('span');
        span.textContent = word;
        span.style.left = `${-i * sw}px`;

        if (wordStates[id] === 'up') {
          span.style.transform = 'translateY(-105%)';
        } else if (wordStates[id] === 'down') {
          span.style.transform = 'translateY(105%)';
        } else {
          span.style.transform = 'none';
        }

        strip.appendChild(span);
        el.appendChild(strip);
        spans.push(span);
      }

      wordData[id] = { spans, rands };
    }

    function animateWord(id, action, dir, customBase) {
      const data = wordData[id];
      if (!data) return;

      const targetState = action === 'arrive' ? 'in' : (dir > 0 ? 'up' : 'down');

      if (reducedMotion) {
        wordStates[id] = targetState;
        const tf = targetState === 'in' ? 'none' : (targetState === 'up' ? 'translateY(-105%)' : 'translateY(105%)');
        data.spans.forEach((sp) => {
          sp.getAnimations().forEach((a) => a.cancel());
          sp.style.transform = tf;
        });
        return;
      }

      const fromTf = action === 'leave'
        ? 'none'
        : (dir > 0 ? 'translateY(105%)' : 'translateY(-105%)');
      const toTf = action === 'leave'
        ? (dir > 0 ? 'translateY(-105%)' : 'translateY(105%)')
        : 'none';
      const easing = action === 'leave'
        ? 'cubic-bezier(.6,0,.8,.4)'
        : 'cubic-bezier(.22,.8,.3,1)';
      const base = customBase !== undefined
        ? customBase
        : (action === 'leave' ? 400 : 1100);

      wordStates[id] = targetState;

      data.spans.forEach((sp, i) => {
        sp.getAnimations().forEach((a) => a.cancel());
        sp.style.transform = toTf;
        sp.animate(
          [{ transform: fromTf }, { transform: toTf }],
          {
            duration: 330,
            delay: base + data.rands[i] * 260,
            easing,
            fill: 'backwards',
          }
        );
      });
    }

    // Layout engine
    let curS = 1;
    let pos = 0;
    let idx = 0;

    function renderTrack() {
      track.style.transform = `translate3d(0, ${-pos * window.innerHeight}px, 0)`;
      const p0 = Math.max(0, Math.min(1, pos));
      const ty = `${-0.82 * p0 * window.innerHeight}px`;
      ['L1', 'L2', 'L3', 'L4'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.style.translate = `0 ${ty}`;
      });
    }

    function layout() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const isPort = (W / H < 1.05) || (W < 820);
      document.documentElement.classList.toggle('port', isPort);

      const frame = isPort ? FRAMES.port : FRAMES.land;
      const X = W / frame.W;
      const Y = H / frame.H;
      const S = Math.min(X, Y);
      curS = S;

      const [lx, ly, lw] = frame.logo;
      const stageEl = stageRef.current;
      const logo = stageEl.querySelector(':scope > .logo');
      if (logo) {
        logo.style.left = `${lx * X}px`;
        logo.style.top = `${ly * Y}px`;
        logo.style.width = `${lw * S}px`;
      }

      const menuBtn = stageEl.querySelector(':scope > .menu-btn');
      if (menuBtn) {
        menuBtn.style.right = `${lx * X}px`;
        menuBtn.style.top = `${ly * Y}px`;
        menuBtn.style.width = `${lw * 1.5 * S}px`;
      }

      sections.forEach((sec) => {
        sec.style.height = `${H}px`;
      });

      // Lamps
      Object.entries(frame.lamps).forEach(([id, [cx, by, width, blur]]) => {
        const el = document.getElementById(id);
        if (!el) return;
        const crop = CROPS[LAMP_MAP[id]];
        const w = width * S;
        const k = w / crop.w;
        const h = crop.h * k;
        const left = cx * X - w / 2;
        const top = by * Y - h;

        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.left = `${left}px`;
        el.style.top = `${top}px`;
        el.style.backgroundSize = `${crop.natW * k}px auto`;
        el.style.backgroundPosition = `${-crop.x * k}px ${-crop.y * k}px`;
        el.style.filter = blur ? `blur(${blur * S}px)` : 'none';

        el.style.setProperty('--cx', `${crop.cx * 100}%`);
        el.style.setProperty('--cw', `${Math.max(1.5, crop.cw * w)}px`);
        el.style.setProperty('--cc', crop.colour);
        el.style.setProperty('--ft', `${3000 - top + 58 * Y}px`);
      });

      // Line-art lamps
      Object.entries(frame.lineArts).forEach(([id, [cx, by, width]]) => {
        const el = document.getElementById(id);
        if (!el) return;
        const w = width * S;
        const h = w * 300 / 306;
        const left = cx * X - w / 2;
        const top = by * Y - h * 282 / 300;

        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.left = `${left}px`;
        el.style.top = `${top}px`;
        el.style.setProperty('--law', `${6 * w / 306}px`);
        el.style.setProperty('--ft', `${3000 - top + 58 * Y}px`);
        el.querySelector('svg').setAttribute('stroke-width', (1.6 * 306 / w).toFixed(3));
      });

      function placeText(id, [x, top, w, f, lh]) {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.left = `${x * X}px`;
        el.style.top = `${top * Y}px`;
        el.style.width = `${w * S}px`;
        el.style.fontSize = `${Math.max(11, f * S)}px`;
        el.style.lineHeight = `${Math.max(14, lh * S)}px`;
      }

      placeText('hero-meta', frame.heroMeta);
      placeText('copy1', frame.copy1);
      {
        const sp = document.getElementById('copy1');
        if (sp) {
          sp.style.height = isPort ? 'auto' : `${(810 - 120 - 44) * Y}px`;
        }
      }
      const p2 = document.querySelector('#copy1 p + p');
      if (p2) p2.style.marginTop = `${30 * S}px`;
      placeText('copy2', frame.copy2);

      // Specs label
      {
        const el = document.getElementById('specsL');
        const [x, y, f] = frame.specsL;
        el.style.left = `${x * X}px`;
        el.style.top = `${y * Y}px`;
        el.style.fontSize = `${Math.max(11, f * S)}px`;
      }

      // Bullets
      const bd = Math.max(3, 4 * S);
      Object.entries(frame.bullets).forEach(([id, spec]) => {
        placeText(id, spec);
        const el = document.getElementById(id);
        if (el) el.style.setProperty('--bd', `${bd}px`);
      });

      // Preorder headline
      {
        const el = document.getElementById('head');
        const [x, y, f] = frame.head;
        el.style.left = `${x * X}px`;
        el.style.top = `${y * Y}px`;
        el.style.fontSize = `${Math.max(11, f * S)}px`;
      }

      // Buttons
      function placeBtn(id, [x, top, w, h, f]) {
        const el = document.getElementById(id);
        if (!el) return;
        const pad = Math.max(14, 18 * S);
        const aw = Math.max(13, 16 * S);
        el.style.left = `${x * X}px`;
        el.style.top = `${top * Y}px`;
        el.style.width = `${Math.max(120, w * S)}px`;
        el.style.height = `${Math.max(40, h * S)}px`;
        el.style.fontSize = `${Math.max(14, f * S)}px`;
        el.style.paddingLeft = `${pad}px`;
        el.style.paddingRight = `${pad}px`;
        const svg = el.querySelector('svg');
        svg.style.width = `${aw}px`;
        svg.style.height = `${aw}px`;
      }

      placeBtn('btn2', frame.btn2);
      placeBtn('btn3', frame.btn3);

      // Giant words
      const sw = Math.max(6, 26 * S);
      Object.entries(frame.words).forEach(([id, [left, baseline, width]]) => {
        const el = document.getElementById(id);
        if (!el) return;
        const word = el.dataset.word;
        el.innerHTML = `<span class="ghost">${word}</span>`;
        el.style.fontSize = '100px';
        const w0 = el.querySelector('.ghost').getBoundingClientRect().width || 100;
        const targetW = width * X;
        const fs = 100 * targetW / w0;
        const lPx = left * X;
        const tPx = baseline * Y - fs * 1.05;

        el.style.fontSize = `${fs}px`;
        el.style.left = `${lPx}px`;
        el.style.top = `${tPx}px`;
        el.dataset.lPx = lPx;
        el.dataset.tPx = tPx;
        el.dataset.wPx = targetW;
        el.dataset.fs = fs;

        buildWordStrips(id, sw);
      });

      renderTrack();
    }

    // Section stepping & effects
    const SEC_WORDS = { 0: 'w0', 1: 'w1', 8: 'w3' };
    const MAX_SEC = sections.length - 1;
    let tweenRaf = null;
    let lastStep = -Infinity;
    let pendingDir = null;
    let pendingTimer = null;
    let inputEnabled = false;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function triggerEnterEffects(to, dir) {
      if (to === 1 && dir > 0 && !reducedMotion) {
        const w1 = document.getElementById('w1');
        w1.getAnimations().forEach((a) => a.cancel());
        w1.animate(
          [{ transform: `translateY(${0.1 * window.innerHeight}px)` }, { transform: 'none' }],
          { duration: 2400, delay: 900, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }
        );
      }

      if (to === 7 && !reducedMotion) {
        const bullets = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'];
        bullets.forEach((id, i) => {
          const el = document.getElementById(id);
          el.getAnimations().forEach((a) => a.cancel());
          el.animate(
            [
              { opacity: 0, transform: `translateY(${14 * curS}px)` },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: 420,
              delay: 1000 + i * 100,
              easing: 'cubic-bezier(.2,.7,.3,1)',
              fill: 'backwards',
            }
          );
        });
      }

      if (to === 8) {
        const tick = document.getElementById('tick');
        if (reducedMotion) {
          tick.textContent = '249';
          return;
        }
        tick.textContent = '268';
        const start = performance.now() + 300;
        function stepCount(now) {
          if (now < start) {
            requestAnimationFrame(stepCount);
            return;
          }
          const t = Math.min(1, (now - start) / 800);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = Math.round(268 + (249 - 268) * eased);
          tick.textContent = String(val);
          if (t < 1) requestAnimationFrame(stepCount);
        }
        requestAnimationFrame(stepCount);
      }
    }

    function go(dir) {
      const to = idx + dir;
      if (to < 0 || to > MAX_SEC) return;
      const from = idx;
      idx = to;
      setActiveIdx(to);

      const fromWord = SEC_WORDS[from];
      const toWord = SEC_WORDS[to];
      if (fromWord) animateWord(fromWord, 'leave', dir);
      if (toWord) animateWord(toWord, 'arrive', dir);

      triggerEnterEffects(to, dir);

      if (reducedMotion) {
        if (tweenRaf) cancelAnimationFrame(tweenRaf);
        pos = to;
        renderTrack();
        return;
      }

      if (tweenRaf) cancelAnimationFrame(tweenRaf);
      const startPos = pos;
      const startTime = performance.now();

      function frame(now) {
        const t = Math.min(1, (now - startTime) / 1600);
        pos = startPos + (to - startPos) * easeInOutCubic(t);
        renderTrack();
        if (t < 1) {
          tweenRaf = requestAnimationFrame(frame);
        } else {
          pos = to;
          renderTrack();
          tweenRaf = null;
        }
      }
      tweenRaf = requestAnimationFrame(frame);
    }

    goToRef.current = (targetIdx) => {
      if (targetIdx < 0 || targetIdx > MAX_SEC || targetIdx === idx) return;
      go(targetIdx - idx);
    };

    function step(dir) {
      if (!inputEnabled) return;
      const now = performance.now();
      const elapsed = now - lastStep;
      if (elapsed < 1650) {
        pendingDir = dir;
        if (!pendingTimer) {
          pendingTimer = setTimeout(() => {
            pendingTimer = null;
            const d = pendingDir;
            pendingDir = null;
            if (d) step(d);
          }, 1650 - elapsed);
        }
        return;
      }
      lastStep = now;
      go(dir);
    }

    // Wheel input
    let lastEvt = 0;
    let history = [];
    let armed = true;

    const onWheel = (e) => {
      if (quickViewOpenRef.current) return;
      const ffScroll = e.target.closest?.('.ff-section, .hvf-section');
      if (ffScroll && ffScroll.scrollHeight > ffScroll.clientHeight + 2) {
        const atTop = ffScroll.scrollTop <= 1;
        const atBottom = ffScroll.scrollTop + ffScroll.clientHeight >= ffScroll.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return;
      }
      e.preventDefault();
      if (menuOpenRef.current || enquiryOpenRef.current) return;
      let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) d *= 33;
      if (e.deltaMode === 2) d *= window.innerHeight;
      const a = Math.abs(d);
      const now = performance.now();
      const gap = now - lastEvt;
      lastEvt = now;
      if (a < 1) return;

      if (gap > 180) {
        history = [];
        armed = true;
      }
      const prev = history.slice(-4);
      const avg = prev.length ? prev.reduce((s, v) => s + v, 0) / prev.length : 0;
      history.push(a);
      if (history.length > 8) history.shift();

      if (prev.length && a < prev[prev.length - 1] * 0.97) {
        armed = true;
      }
      const impulse = armed && (!prev.length || a > avg * 1.35 + 2);
      if (impulse) armed = false;
      const sustained = prev.length >= 2 && a >= avg * 0.98 && a >= 8 && (now - lastStep >= 1650);

      if (impulse || sustained) {
        step(d > 0 ? 1 : -1);
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });

    // Keyboard input
    const onKeyDown = (e) => {
      if (quickViewOpenRef.current) return;
      if (e.key === 'Escape') {
        if (enquiryOpenRef.current) {
          setEnquiryOpen(false);
          return;
        }
        if (menuOpenRef.current) {
          setMenuOpen(false);
          return;
        }
      }
      if (menuOpenRef.current || enquiryOpenRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        step(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Touch input
    let touchY = null;
    let touchConsumed = false;

    const onTouchStart = (e) => {
      if (e.touches.length) {
        touchY = e.touches[0].clientY;
        touchConsumed = false;
      }
    };
    const onTouchMove = (e) => {
      if (quickViewOpenRef.current) return;
      const ffScroll = e.target.closest?.('.ff-section, .hvf-section');
      if (ffScroll && ffScroll.scrollHeight > ffScroll.clientHeight + 2 && touchY !== null && e.touches.length) {
        const dy = touchY - e.touches[0].clientY;
        const atTop = ffScroll.scrollTop <= 1;
        const atBottom = ffScroll.scrollTop + ffScroll.clientHeight >= ffScroll.scrollHeight - 2;
        if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return;
      }
      e.preventDefault();
      if (menuOpenRef.current || enquiryOpenRef.current) return;
      if (touchY === null || touchConsumed || !e.touches.length) return;
      const dy = touchY - e.touches[0].clientY;
      if (Math.abs(dy) > 40) {
        touchConsumed = true;
        step(dy > 0 ? 1 : -1);
      }
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });

    // Resize (debounced 80ms)
    let resizeTimer = null;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 80);
    };
    window.addEventListener('resize', onResize);

    // Load intro
    let introStarted = false;
    function runIntro() {
      if (introStarted) return;
      introStarted = true;
      document.documentElement.classList.add('ready');

      if (reducedMotion) {
        inputEnabled = true;
        return;
      }

      const w0 = document.getElementById('w0');
      const lPx = parseFloat(w0.dataset.lPx);
      const wPx = parseFloat(w0.dataset.wPx);
      const fs = parseFloat(w0.dataset.fs);
      const cx = window.innerWidth / 2 - (lPx + wPx * 0.345 / 2);

      w0.style.transformOrigin = `0 ${fs * 1.05}px`;
      const startTf = `translate(${cx}px, 0) scale(0.345)`;

      animateWord('w0', 'arrive', 1, 200);

      w0.animate(
        [{ transform: startTf }, { transform: 'none' }],
        {
          duration: 1600,
          delay: 1600,
          easing: 'cubic-bezier(.65,0,.35,1)',
          fill: 'both',
        }
      );

      const chromeEls = document.querySelectorAll('#stage > .logo, #stage > .menu-btn');
      chromeEls.forEach((el) => {
        el.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 300, delay: 1600, easing: 'linear', fill: 'backwards' }
        );
      });

      const dropOrder = [
        ['L1', 2000],
        ['L2', 2200],
        ['L4', 2400],
        ['L3', 2600],
      ];
      dropOrder.forEach(([id, delay]) => {
        const el = document.getElementById(id);
        const rect = el.getBoundingClientRect();
        el.animate(
          [
            { transform: `translateY(${-(rect.bottom + 40)}px)` },
            { transform: 'none' },
          ],
          {
            duration: 850,
            delay,
            easing: 'cubic-bezier(.33,1,.68,1)',
            fill: 'backwards',
          }
        );
      });

      ['hero-meta', 'hero-scroll'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.animate(
          [
            { opacity: 0, transform: `translateY(${10 * curS}px)` },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 400,
            delay: 2200,
            easing: 'cubic-bezier(.2,.7,.3,1)',
            fill: 'backwards',
          }
        );
      });

      // Animate hero counters from 0 on load
      const counterTargets = [
        { id: 'cnt-1', to: 6, suffix: '+' },
        { id: 'cnt-2', to: 40, suffix: '+' },
        { id: 'cnt-3', to: 12, suffix: '' },
      ];
      counterTargets.forEach(({ id, suffix }) => {
        const el = document.getElementById(id);
        if (el) el.textContent = `0${suffix}`;
      });
      const cntStart = performance.now() + 2200;
      function stepHeroCounters(now) {
        if (now < cntStart) {
          requestAnimationFrame(stepHeroCounters);
          return;
        }
        const t = Math.min(1, (now - cntStart) / 1200);
        const eased = 1 - Math.pow(1 - t, 3);
        counterTargets.forEach(({ id, to, suffix }) => {
          const el = document.getElementById(id);
          if (el) el.textContent = `${Math.round(to * eased)}${suffix}`;
        });
        if (t < 1) requestAnimationFrame(stepHeroCounters);
      }
      requestAnimationFrame(stepHeroCounters);

      setTimeout(() => {
        inputEnabled = true;
      }, 3300);
    }

    const failsafeTimer = setTimeout(() => {
      document.documentElement.classList.add('ready');
      inputEnabled = true;
    }, 6000);

    let cancelled = false;
    Promise.all([
      document.fonts.load('800 100px "Inter Tight"'),
      document.fonts.load('400 16px Inter'),
      document.fonts.load('700 16px Inter'),
    ])
      .catch(() => {})
      .then(() => {
        if (cancelled) return;
        layout();
        runIntro();
      });

    return () => {
      cancelled = true;
      clearTimeout(failsafeTimer);
      clearTimeout(resizeTimer);
      clearTimeout(pendingTimer);
      if (tweenRaf) cancelAnimationFrame(tweenRaf);
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleSelectSection = (targetIdx) => {
    setMenuOpen(false);
    if (goToRef.current) goToRef.current(targetIdx);
  };

  return (
    <div id="stage" ref={stageRef} className={activeIdx === 9 ? 'is-dark-chrome' : ''}>
      <div id="track" ref={trackRef}>
        {/* Section 1: Hero */}
        <section id="s0" className="sec">
          <div id="L1" className="lamp intro-hide" />
          <div id="L4" className="lamp intro-hide" />
          <div id="w0" className="giant" data-word="havora" />
          <div id="L2" className="lamp intro-hide" />
          <div id="L3" className="lamp intro-hide" />
          <div id="hero-meta" className="hero-meta intro-hide">
            <p className="hero-sub">Havora Bespoke Furniture</p>
            <p className="hero-desc">
              Havora Studio is an interior design app crafted around furniture—helping you curate pieces, compose balanced rooms, and preview warm, sculptural spaces before anything is built.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="hero-pill is-primary"
                onClick={() => handleSelectSection(3)}
              >
                <span>Explore Collection</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="hero-divider" />
            <div className="hero-counters">
              <div className="hero-counter">
                <span id="cnt-1" className="hero-cnt-val">6+</span>
                <span className="hero-cnt-lbl">Collections</span>
              </div>
              <div className="hero-counter">
                <span id="cnt-2" className="hero-cnt-val">40+</span>
                <span className="hero-cnt-lbl">Furniture Pieces</span>
              </div>
              <div className="hero-counter">
                <span id="cnt-3" className="hero-cnt-val">12</span>
                <span className="hero-cnt-lbl">Bespoke Finishes</span>
              </div>
            </div>
          </div>
          <button
            id="hero-scroll"
            type="button"
            className="hero-scroll intro-hide"
            onClick={() => handleSelectSection(1)}
            aria-label="Scroll to Concept section"
          >
            <span className="hero-scroll-meta">01 / 10 — INTERIOR &amp; FURNITURE</span>
            <span className="hero-scroll-row">
              <span>Scroll to explore</span>
              <span className="hero-scroll-arrow" aria-hidden="true">↓</span>
            </span>
          </button>
        </section>

        {/* Section 2: Concept */}
        <section id="s1" className="sec">
          <div id="B1" className="lamp" />
          <div id="B2" className="lamp" />
          <div id="C" className="lamp" />
          <div id="copy1" className="copy sp-wrap">
            <div className="sp-head">
              <span className="sp-eyebrow">Client &amp; Architect Recognition</span>
              <h2 className="sp-heading">Crafted for spaces that endure.</h2>
            </div>

            <div className="sp-bento">
              <div className="sp-quote-card">
                <span className="sp-qmark" aria-hidden="true">&ldquo;</span>
                <p className="sp-quote">
                  Every custom piece arrived proportioned to the millimetre—quiet, tactile, and built to anchor the entire room.
                </p>
                <div className="sp-quote-meta">
                  <span className="sp-author">Aarav Mehta · Principal Architect</span>
                  <span className="sp-proj-tag">The Walnut Pavilion</span>
                </div>
              </div>

              <div className="sp-metrics-row">
                <div className="sp-metric-cell">
                  <strong>4.9<small>/5</small></strong>
                  <span>Client Rating</span>
                </div>
                <div className="sp-metric-cell">
                  <strong>120+</strong>
                  <span>Spaces Furnished</span>
                </div>
                <div className="sp-metric-cell">
                  <strong>98%</strong>
                  <span>On-Time Delivery</span>
                </div>
              </div>

              <div className="sp-press-row">
                <span className="sp-press-lbl">Collaborations &amp; Press</span>
                <div className="sp-press-logos">
                  <span>AD India</span>
                  <span>Elle Decor</span>
                  <span>Studio Mehta</span>
                  <span>Atelier K</span>
                </div>
              </div>
            </div>

            <div className="sp-actions">
              <button
                type="button"
                className="sp-btn is-primary"
                onClick={() => handleSelectSection(5)}
              >
                <span>View Client Projects</span>
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="sp-btn"
                onClick={() => setEnquiryOpen(true)}
              >
                <span>Book Consultation</span>
              </button>
            </div>
          </div>
          <div id="w1" className="giant" data-word="concept" />
        </section>

        {/* Section 3: Problem Statements */}
        <ProblemStatementsSection
          onExploreCollections={() => handleSelectSection(3)}
          onEnquire={() => setEnquiryOpen(true)}
        />

        {/* Section 4: Featured Collections */}
        <FeaturedCollections
          isActive={activeIdx === 3}
          onSelectCollection={(col) => {
            if (col.id === 'accent-furniture') {
              setEnquiryOpen(true);
            } else {
              handleSelectSection(4);
            }
          }}
          onViewAll={() => handleSelectSection(4)}
        />

        {/* Section 5: Featured Furniture */}
        <FeaturedFurniture
          isActive={activeIdx === 4}
          onExploreAll={() => handleSelectSection(5)}
          onQuickViewOpenChange={(isOpen) => {
            quickViewOpenRef.current = isOpen;
          }}
          onRequestQuote={(ctx) => {
            setEnquiryContext(ctx || null);
            setEnquiryOpen(true);
          }}
        />

        {/* Section 6: Interior Projects */}
        <ProjectsSection onEnquire={() => setEnquiryOpen(true)} />

        {/* Section 7: Services */}
        <ServicesSection onEnquire={() => setEnquiryOpen(true)} />

        {/* Section 8: Craft & Exploded View */}
        <section id="s7" className="sec">
          <div id="copy2" className="copy">
            Havora Studio is built for lasting, everyday use, with an efficient LED light engine, a high-transmission opal diffuser, and a simple, serviceable design that comes apart with ease.
          </div>
          <PreorderButton id="btn2" onClick={() => setEnquiryOpen(true)} />
          <div id="specsL" className="specs-label">Specs</div>
          <div id="b1" className="bullet">24W integrated<br />LED (2300 lm)</div>
          <div id="b2" className="bullet">2700K warm white<br />(CRI 90)</div>
          <div id="b3" className="bullet">Dimmable<br />(triac / 0–10V)</div>
          <div id="b4" className="bullet">12&quot; (300 mm)<br />diameter</div>
          <div id="b5" className="bullet">Matte ceramic<br />shade</div>
          <div id="b6" className="bullet">10 ft (3 m)<br />fabric cord</div>
          <div id="X" className="lamp" />
        </section>

        {/* Section 9: Preorder */}
        <section id="s8" className="sec">
          <div id="head" className="preorder-head">
            Preorder now for $<span id="tick">249</span>
          </div>
          <PreorderButton id="btn3" onClick={() => setEnquiryOpen(true)} />
          <LineArtLamp id="LA" />
          <LineArtLamp id="LB" />
          <div id="w3" className="giant" data-word="preorder" />
        </section>

        {/* Section 9: Footer & Contact */}
        <Footer
          onNavigate={handleSelectSection}
          onEnquire={(interest) => {
            setEnquiryContext(interest ? { interest } : null);
            setEnquiryOpen(true);
          }}
        />
      </div>

      <Chrome introHide onOpenMenu={() => setMenuOpen(true)} onNavigate={handleSelectSection} />

      <NavOverlay
        open={menuOpen}
        activeIdx={activeIdx}
        onClose={() => setMenuOpen(false)}
        onSelect={handleSelectSection}
      />

      <EnquiryModal
        open={enquiryOpen}
        initialContext={enquiryContext}
        onClose={() => {
          setEnquiryOpen(false);
          setEnquiryContext(null);
        }}
      />
    </div>
  );
}
