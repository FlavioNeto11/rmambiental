/* ============================================================
   RM AMBIENTAL — Animações (reveal, contadores, hero canvas, tilt)
   ============================================================ */
(function () {
  "use strict";
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  const observeReveals = () => $$(".reveal:not(.in)").forEach(el => revealObs.observe(el));
  observeReveals();
  // re-scan after dynamic injection
  setTimeout(observeReveals, 60);
  setTimeout(observeReveals, 400);

  /* ---------- Animated counters ---------- */
  const counterObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, dur = 1500;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("pt-BR");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(el => counterObs.observe(el));

  /* ---------- Service card spotlight + tilt ---------- */
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".svc-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
    if (!reduce && matchMedia("(hover:hover)").matches) {
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-cy * 5}deg) rotateY(${cx * 5}deg) translateY(-4px)`;
    }
  });
  document.addEventListener("pointerleave", (e) => {
    const card = e.target.closest && e.target.closest(".svc-card");
    if (card) card.style.transform = "";
  }, true);
  document.addEventListener("mouseout", (e) => {
    if (e.target.classList && e.target.classList.contains("svc-card")) e.target.style.transform = "";
  });

  /* ---------- Project card gradient backgrounds (no external images) ---------- */
  const grads = [
    "linear-gradient(135deg,#0f766e,#065f46 60%,#022c22)",
    "linear-gradient(135deg,#0d9488,#0f766e 50%,#134e4a)",
    "linear-gradient(135deg,#15803d,#166534 55%,#052e16)",
    "linear-gradient(135deg,#0e7490,#155e75 55%,#083344)",
    "linear-gradient(135deg,#4d7c0f,#3f6212 50%,#1a2e05)",
  ];
  $$(".pc-bg").forEach(el => {
    const g = +el.dataset.grad || 0;
    el.style.backgroundImage = grads[g % grads.length];
    el.style.opacity = ".9";
    // subtle organic pattern overlay
    el.style.boxShadow = "inset 0 0 120px rgba(0,0,0,.5)";
  });

  /* ---------- Hero canvas — flowing particle network ---------- */
  const canvas = document.getElementById("hero-canvas");
  if (canvas && !reduce) {
    const ctx = canvas.getContext("2d");
    let w, h, dpr, particles = [];
    const COUNT = window.innerWidth < 700 ? 34 : 70;
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth = canvas.offsetParent ? canvas.parentElement.offsetWidth : innerWidth;
      h = canvas.clientHeight = canvas.parentElement.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function init() {
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6,
      }));
    }
    let mouse = { x: -999, y: -999 };
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.hypot(dxm, dym);
        if (dm < 120) { p.x += dxm / dm * 0.6; p.y += dym / dm * 0.6; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(52,211,153,.65)";
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(52,211,153,${0.16 * (1 - d / 130)})`;
            ctx.lineWidth = 1; ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    const ro = new ResizeObserver(() => { resize(); });
    ro.observe(canvas.parentElement);
    resize(); init(); frame();
    window.addEventListener("resize", () => { resize(); });
  }

  /* ---------- Hero title parallax on load ---------- */
  if (!reduce) {
    $$(".hero h1 .line > span").forEach((s, i) => {
      s.style.transform = "translateY(110%)";
      requestAnimationFrame(() => {
        s.style.transition = "transform .9s cubic-bezier(.22,1,.36,1)";
        s.style.transitionDelay = (0.15 + i * 0.12) + "s";
        s.style.transform = "translateY(0)";
      });
    });
  }
})();
