/* ============================================================
   RM AMBIENTAL — Interações principais
   ============================================================ */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- WhatsApp / contato links ---------- */
  const waLink = (extra) =>
    `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(extra || CONTACT.whatsappMsg)}`;
  const mailLink = `mailto:${CONTACT.email}`;

  ["waFloat", "ciWhats", "ftWhats", "ovWhats"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waLink();
  });
  ["ciMail", "ftMail", "ovMail"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = mailLink;
  });
  const mailV = $("#mailV"); if (mailV) mailV.textContent = CONTACT.email;
  const ovMail = $("#ovMail"); if (ovMail) ovMail.textContent = CONTACT.email;
  const inst = $('.socials a[aria-label="Instagram"]'); if (inst) inst.href = CONTACT.instagram;
  const link = $('.socials a[aria-label="LinkedIn"]'); if (link) link.href = CONTACT.linkedin;
  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Render services grid ---------- */
  const grid = $("#servicesGrid");
  if (grid) {
    grid.innerHTML = SERVICES.map((s, i) => `
      <article class="svc-card reveal" data-svc="${s.id}" data-delay="${i % 4}" data-cursor>
        <span class="svc-num">${String(i + 1).padStart(2, "0")}</span>
        <div class="svc-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
        <span class="svc-more">Ver detalhes
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </article>`).join("");
  }

  /* ---------- Footer service links ---------- */
  const footS = $("#footServices");
  if (footS) footS.innerHTML = SERVICES.slice(0, 6).map(s =>
    `<li><a href="#servicos" data-svc="${s.id}" data-cursor>${s.title}</a></li>`).join("");

  /* ---------- Wizard service chips ---------- */
  const wzServices = $("#wzServices");
  if (wzServices) wzServices.innerHTML = SERVICES.map(s =>
    `<button class="chip" data-svc-chip="${s.id}">${s.title}</button>`).join("");

  /* ---------- Service drawer ---------- */
  const drawer = $("#drawer"), drawerPanel = $("#drawerPanel");
  function openService(id) {
    const s = SERVICES.find(x => x.id === id);
    if (!s) return;
    drawerPanel.innerHTML = `
      <button class="icon-btn drawer-close" data-close-drawer aria-label="Fechar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <div class="d-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p class="d-lead">${s.lead}</p>
      <h4>O que entregamos</h4>
      <ul class="d-list">${s.items.map(it => `
        <li><span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg></span>${it}</li>`).join("")}</ul>
      <h4>Áreas relacionadas</h4>
      <div class="d-tags">${s.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <a href="${waLink("Olá! Tenho interesse no serviço de " + s.title + ".")}" class="btn btn-primary" style="margin-top:30px;width:100%;justify-content:center" data-cursor>
        Falar sobre ${s.title}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z"/></svg>
      </a>`;
    drawer.classList.add("open");
    document.body.classList.add("no-scroll");
    bindCursor(drawerPanel);
  }
  function closeDrawer() { drawer.classList.remove("open"); document.body.classList.remove("no-scroll"); }
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-svc]");
    if (card) { e.preventDefault(); openService(card.getAttribute("data-svc")); return; }
    if (e.target.closest("[data-close-drawer]")) closeDrawer();
  });

  /* ---------- Navbar scroll state ---------- */
  const nav = $("#nav"), progress = $("#scrollProgress");
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 30);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Section dots + active nav ---------- */
  const sections = ["hero", "sobre", "servicos", "metodo", "calculadora", "projetos", "contato"];
  const labels = { hero: "Início", sobre: "Sobre", servicos: "Serviços", metodo: "Método", calculadora: "Calculadora", projetos: "Projetos", contato: "Contato" };
  const dotsNav = $("#dotsNav");
  if (dotsNav) dotsNav.innerHTML = sections.map(id =>
    `<button data-go="${id}" data-label="${labels[id]}" aria-label="${labels[id]}"></button>`).join("");
  const dots = $$("#dotsNav button");
  const navLinks = $$("#navLinks a");

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        dots.forEach(d => d.classList.toggle("active", d.dataset.go === id));
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) { document.getElementById(go.dataset.go)?.scrollIntoView({ behavior: "smooth" }); }
  });

  /* ---------- Theme toggle ---------- */
  const themeToggle = $("#themeToggle"), themeIcon = $("#themeIcon");
  const moon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    document.body.setAttribute("data-theme", t);
    themeIcon.innerHTML = t === "dark" ? sun : moon;
    try { localStorage.setItem("rm-theme", t); } catch (e) {}
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = t === "dark" ? "#06140f" : "#f4f8f5";
  }
  let saved = "dark";
  try { saved = localStorage.getItem("rm-theme") || "dark"; } catch (e) {}
  applyTheme(saved);
  themeToggle?.addEventListener("click", () =>
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));

  /* ---------- Overlay menu ---------- */
  const overlay = $("#overlayMenu"), burger = $("#burger"), closeOverlay = $("#closeOverlay");
  const toggleOverlay = (open) => {
    overlay.classList.toggle("open", open);
    document.body.classList.toggle("no-scroll", open);
  };
  burger?.addEventListener("click", () => toggleOverlay(true));
  closeOverlay?.addEventListener("click", () => toggleOverlay(false));
  $$("#overlayLinks a").forEach(a => a.addEventListener("click", () => toggleOverlay(false)));

  /* ---------- Command palette ---------- */
  const cmdk = $("#cmdk"), cmdInput = $("#cmdInput"), cmdList = $("#cmdList");
  const commands = [
    ...sections.filter(s => s !== "hero").map(id => ({
      group: "Seções", title: labels[id], sub: "Ir para a seção", icon: "section",
      action: () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    })),
    ...SERVICES.map(s => ({
      group: "Serviços", title: s.title, sub: s.short.slice(0, 48) + "…", icon: "svc",
      action: () => { document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" }); setTimeout(() => openService(s.id), 500); }
    })),
    { group: "Ações", title: "Falar no WhatsApp", sub: "Atendimento direto", icon: "wa", action: () => window.open(waLink(), "_blank") },
    { group: "Ações", title: "Enviar e-mail", sub: CONTACT.email, icon: "mail", action: () => location.href = mailLink },
    { group: "Ações", title: "Alternar tema claro/escuro", sub: "Aparência", icon: "theme", action: () => themeToggle.click() },
    { group: "Ações", title: "Solicitar diagnóstico", sub: "Formulário de contato", icon: "doc", action: () => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }) },
  ];
  const cmdIcons = {
    section: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h18M9 21V9"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>',
    svc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    theme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/></svg>',
  };
  let cmdFiltered = [], cmdSel = 0;
  function renderCmd(q = "") {
    const ql = q.trim().toLowerCase();
    cmdFiltered = commands.filter(c => !ql || (c.title + c.sub + c.group).toLowerCase().includes(ql));
    cmdSel = 0;
    let html = "", lastGroup = "";
    cmdFiltered.forEach((c, i) => {
      if (c.group !== lastGroup) { html += `<div class="cmdk-group-label">${c.group}</div>`; lastGroup = c.group; }
      html += `<div class="cmdk-item${i === 0 ? " sel" : ""}" data-idx="${i}">
        <span class="ci-ic">${cmdIcons[c.icon] || cmdIcons.doc}</span>
        <span class="ci-tx"><b>${c.title}</b><span>${c.sub}</span></span>
        <span class="ci-go">↵</span></div>`;
    });
    if (!cmdFiltered.length) html = `<div class="cmdk-group-label">Nada encontrado para "${q}"</div>`;
    cmdList.innerHTML = html;
  }
  function openCmd() { cmdk.classList.add("open"); document.body.classList.add("no-scroll"); cmdInput.value = ""; renderCmd(); setTimeout(() => cmdInput.focus(), 50); }
  function closeCmd() { cmdk.classList.remove("open"); document.body.classList.remove("no-scroll"); }
  function runCmd(i) { const c = cmdFiltered[i]; if (!c) return; closeCmd(); setTimeout(c.action, 120); }
  function updateSel(d) {
    const items = $$(".cmdk-item", cmdList); if (!items.length) return;
    cmdSel = (cmdSel + d + items.length) % items.length;
    items.forEach((it, i) => it.classList.toggle("sel", i === cmdSel));
    items[cmdSel].scrollIntoView({ block: "nearest" });
  }
  $("#openCmd")?.addEventListener("click", openCmd);
  $("#openCmd2")?.addEventListener("click", openCmd);
  $$("[data-close-cmd]").forEach(e => e.addEventListener("click", closeCmd));
  cmdInput?.addEventListener("input", () => renderCmd(cmdInput.value));
  cmdList?.addEventListener("click", (e) => { const it = e.target.closest(".cmdk-item"); if (it) runCmd(+it.dataset.idx); });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmdk.classList.contains("open") ? closeCmd() : openCmd(); return; }
    if (e.key === "Escape") { closeCmd(); toggleOverlay(false); closeDrawer(); }
    if (!cmdk.classList.contains("open")) return;
    if (e.key === "ArrowDown") { e.preventDefault(); updateSel(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); updateSel(-1); }
    if (e.key === "Enter") { e.preventDefault(); runCmd(cmdSel); }
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach(item => {
    const q = $(".faq-q", item), a = $(".faq-a", item);
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".faq-item").forEach(o => { o.classList.remove("open"); $(".faq-a", o).style.maxHeight = null; });
      if (!open) { item.classList.add("open"); a.style.maxHeight = a.scrollHeight + "px"; }
    });
  });

  /* ---------- Wizard ---------- */
  (function wizard() {
    const wz = $("#wizard"); if (!wz) return;
    const panels = $$(".wz-panel", wz), steps = $$("#wzSteps .ws");
    let cur = 0; const chosen = new Set();
    function show(i) {
      cur = i;
      panels.forEach((p, idx) => p.classList.toggle("active", idx === i));
      steps.forEach((s, idx) => { s.classList.toggle("active", idx === i); s.classList.toggle("done", idx < i); });
    }
    wz.addEventListener("click", (e) => {
      if (e.target.closest("[data-next]")) show(Math.min(cur + 1, panels.length - 1));
      if (e.target.closest("[data-prev]")) show(Math.max(cur - 1, 0));
      const chip = e.target.closest("[data-svc-chip]");
      if (chip) { const id = chip.dataset.svcChip; chip.classList.toggle("active"); chip.classList.contains("active") ? chosen.add(id) : chosen.delete(id); }
    });
    // preselect from external links (footer / service cards routing to contact)
    window.__rmPreselect = (id) => {
      const chip = $(`[data-svc-chip="${id}"]`, wz);
      if (chip && !chip.classList.contains("active")) { chip.classList.add("active"); chosen.add(id); }
    };
    $("#wzSubmit")?.addEventListener("click", () => {
      const names = [...chosen].map(id => SERVICES.find(s => s.id === id)?.title).filter(Boolean);
      const porte = $("#wzPorte").value, uf = $("#wzUf").value.trim();
      const msg = $("#wzMsg").value.trim(), name = $("#wzName").value.trim(), contact = $("#wzContact").value.trim();
      const text =
`Olá, RM Ambiental! Gostaria de um diagnóstico.
• Nome: ${name || "-"}
• Contato: ${contact || "-"}
• Serviços: ${names.length ? names.join(", ") : "A definir"}
• Porte: ${porte}
• Estado: ${uf || "-"}
${msg ? "• Detalhes: " + msg : ""}`;
      window.open(waLink(text), "_blank");
      show(3);
    });
  })();

  /* ---------- Custom cursor + magnetic ---------- */
  const dot = $("#cursorDot"), ring = $("#cursorRing");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine && dot && ring) {
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    (function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
  }
  window.bindCursor = function (root = document) {
    if (!fine) return;
    $$("[data-cursor], a, button", root).forEach(el => {
      if (el.__cur) return; el.__cur = 1;
      el.addEventListener("mouseenter", () => ring.classList.add("hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
    });
  };
  bindCursor();

  /* ---------- Footer/service chip → contact preselect ---------- */
  document.addEventListener("click", (e) => {
    const f = e.target.closest("#footServices [data-svc]");
    if (f) { const id = f.getAttribute("data-svc"); setTimeout(() => window.__rmPreselect && window.__rmPreselect(id), 400); }
  });

  /* ---------- Smooth in-page anchor offset for nav height ---------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const t = document.querySelector(id);
      if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 64, behavior: "smooth" }); }
    });
  });
})();
