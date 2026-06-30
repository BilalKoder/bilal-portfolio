/* ============================================================
   Syed Bilal Ali — Portfolio engine. Vanilla JS, no deps.
   ============================================================ */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- DEV CONSOLE EASTER EGG ---------- */
  const css = "color:#a855f7;font-size:13px;font-family:monospace";
  console.log("%c👋 Welcome fellow developer.", "color:#22d3ee;font-size:20px;font-weight:bold;font-family:monospace");
  console.log("%cIf you're hiring... let's talk 😄  →  bilalaly1122@gmail.com", css);
  console.log("%cYes, this whole thing is hand-written vanilla JS. Works on my machine™.", "color:#6b7280;font-family:monospace");
  console.log("%cTry the Konami code on the page. ↑↑↓↓←→←→BA", "color:#f0883e;font-family:monospace");

  /* ===================================================================
     1. LOADING SCREEN
  =================================================================== */
  const bootSteps = [
    { t: "$ booting developer environment…", d: 120 },
    { t: "✓ Laravel", ok: true, d: 90 },
    { t: "✓ PHP / JavaScript / TypeScript", ok: true, d: 90 },
    { t: "✓ AI · Agentic AI · RAG", ok: true, d: 90 },
    { t: "✓ Azure AD / OpenID Connect", ok: true, d: 90 },
    { t: "✓ Enterprise Systems · BIM/FM", ok: true, d: 90 },
    { t: "$ compiling confidence… debugging reality…", d: 140 },
    { t: "✓ Welcome.", ok: true, d: 120 },
  ];
  const bootLog = $("#bootLog"), fill = $("#loaderFill"), pct = $("#loaderPct");
  let pi = 0;

  function runBoot(i = 0) {
    if (i >= bootSteps.length) { setTimeout(endLoader, 350); return; }
    const s = bootSteps[i];
    const p = document.createElement("p");
    p.className = "boot-line";
    p.innerHTML = s.ok ? `<span class="ok">${s.t}</span>` : s.t;
    bootLog.appendChild(p);
    bootLog.scrollTop = bootLog.scrollHeight;
    runBoot.target = Math.round(((i + 1) / bootSteps.length) * 100);
    setTimeout(() => runBoot(i + 1), reduce ? 40 : s.d + 90);
  }
  function tickBar() {
    const target = runBoot.target || 0;
    if (pi < target) pi += 1;
    fill.style.width = pi + "%"; pct.textContent = pi;
    if (pi < 100) requestAnimationFrame(tickBar);
  }
  function endLoader() {
    pi = 100; fill.style.width = "100%"; pct.textContent = 100;
    const l = $("#loader"); l.classList.add("is-done");
    setTimeout(() => l.remove(), 800);
    startTyping();
  }

  /* ===================================================================
     2. CUSTOM CURSOR + MAGNETIC
  =================================================================== */
  const dot = $("#cursorDot"), ring = $("#cursorRing");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  if (!matchMedia("(pointer:coarse)").matches) {
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    const hov = "a,button,.pill,.project,.magnetic,input,.palette__list li";
    document.addEventListener("mouseover", e => { if (e.target.closest(hov)) ring.classList.add("is-hover"); });
    document.addEventListener("mouseout", e => { if (e.target.closest(hov)) ring.classList.remove("is-hover"); });
  }
  // magnetic effect
  $$(".magnetic").forEach(el => attachMagnet(el));
  function attachMagnet(el, strength = 0.35) {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      el.style.transform = `translate(${x}px,${y}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  }

  /* ===================================================================
     3. PARTICLES
  =================================================================== */
  const canvas = $("#particles"), ctx = canvas.getContext("2d");
  let parts = [], W, H, dpr = Math.min(devicePixelRatio || 1, 2);
  function resize() { W = canvas.width = innerWidth * dpr; H = canvas.height = innerHeight * dpr; canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px"; }
  function initParts() {
    const n = Math.min(90, Math.floor(innerWidth / 16));
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25 * dpr, vy: (Math.random() - 0.5) * 0.25 * dpr,
      r: (Math.random() * 1.6 + 0.4) * dpr,
      c: ["168,85,247", "59,130,246", "34,211,238"][Math.floor(Math.random() * 3)],
    }));
  }
  function drawParts() {
    ctx.clearRect(0, 0, W, H);
    const mxx = mx * dpr, myy = my * dpr;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      // link to cursor
      const dxm = p.x - mxx, dym = p.y - myy, dm = Math.hypot(dxm, dym);
      if (dm < 150 * dpr) {
        ctx.strokeStyle = `rgba(${p.c},${0.18 * (1 - dm / (150 * dpr))})`;
        ctx.lineWidth = dpr; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mxx, myy); ctx.stroke();
      }
      for (let j = i + 1; j < parts.length; j++) {
        const q = parts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 110 * dpr) {
          ctx.strokeStyle = `rgba(${p.c},${0.1 * (1 - d / (110 * dpr))})`;
          ctx.lineWidth = dpr; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${p.c},.9)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(drawParts);
  }
  resize(); initParts();
  if (!reduce) drawParts();
  addEventListener("resize", () => { resize(); initParts(); });

  /* ===================================================================
     4. HERO — typing + code window
  =================================================================== */
  const phrases = [
    "Laravel architect & PHP veteran.",
    "Agentic AI builder — RAG, tools, LangGraph.",
    "Azure AD / SSO integrator.",
    "Enterprise & BIM/FM systems engineer.",
    "I turn impossible deadlines into production code.",
  ];
  function startTyping() {
    if (reduce) { $("#typed").textContent = phrases[0]; return; }
    const el = $("#typed"); let p = 0, c = 0, del = false;
    (function type() {
      const cur = phrases[p];
      c += del ? -1 : 1;
      el.textContent = cur.slice(0, c);
      let delay = del ? 32 : 62;
      if (!del && c === cur.length) { delay = 1500; del = true; }
      else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; delay = 320; }
      setTimeout(type, delay);
    })();
  }
  // code window content (typed-in)
  const code = [
    ['c', "// developer.ts — single source of truth"],
    ['', ""],
    ['k', "const ", 'p', "bilal", '', " = ", 'k', "new ", 'f', "Engineer", '', "({"],
    ['', "  title:    ", 's', '"Senior Full Stack Engineer"', '', ","],
    ['', "  location: ", 's', '"Dubai 🇦🇪 · open to KSA 🇸🇦"', '', ","],
    ['', "  stack:    [", 's', '"Laravel"', '', ", ", 's', '"NestJS"', '', ", ", 's', '"Vue"', '', ", ", 's', '"AI"', '', "],"],
    ['', "  loves:    [", 's', '"clean APIs"', '', ", ", 's', '"AI agents"', '', ", ", 's', '"☕"', '', "],"],
    ['', "  fears:    [", 's', '"merge conflicts at 5pm"', '', "],"],
    ['', "});"],
    ['', ""],
    ['k', "while ", '', "(", 'p', "coffee", '', " > ", 'n', "0", '', ") {"],
    ['', "  bilal.", 'f', "ship", '', "(", 's', '"enterprise software"', '', ");"],
    ['', "  bilal.", 'f', "train", '', "(", 's', '"the next AI agent"', '', ");"],
    ['', "}"],
  ];
  function paintCode() {
    const el = $("#codeBlock");
    let html = "";
    code.forEach(line => {
      for (let i = 0; i < line.length; i += 2) {
        const cls = line[i], txt = (line[i + 1] || "").replace(/</g, "&lt;");
        html += cls ? `<span class="${cls}">${txt}</span>` : txt;
      }
      html += "\n";
    });
    el.innerHTML = html;
  }
  paintCode();
  // subtle 3D tilt on the code window
  const win = $("#codeWindow");
  if (win && !matchMedia("(pointer:coarse)").matches) {
    win.addEventListener("mousemove", e => {
      const r = win.getBoundingClientRect();
      const rxv = ((e.clientY - r.top) / r.height - .5) * -8;
      const ryv = ((e.clientX - r.left) / r.width - .5) * 8;
      win.style.transform = `perspective(900px) rotateX(${rxv}deg) rotateY(${ryv}deg)`;
    });
    win.addEventListener("mouseleave", () => win.style.transform = "");
  }

  /* ===================================================================
     5. DATA-DRIVEN SECTIONS
  =================================================================== */
  // ---- skills pills ----
  const skills = [
    ["Laravel", "backend"], ["PHP", "backend"], ["Livewire", "backend"], ["Filament", "backend"],
    ["Node.js", "backend"], ["NestJS", "backend"], ["FastAPI", "backend"],
    ["JavaScript", "frontend"], ["TypeScript", "frontend"], ["Vue", "frontend"], ["React", "frontend"],
    ["MySQL", "data"], ["SQL Server", "data"], ["Redis", "data"], ["Vector DBs", "data"], ["Qdrant", "data"],
    ["Azure", "infra"], ["Docker", "infra"], ["CI/CD", "infra"], ["Git", "infra"], ["REST APIs", "infra"],
    ["Python", "ai"], ["OpenAI", "ai"], ["LangGraph", "ai"], ["RAG", "ai"], ["AI Agents", "ai"],
    ["MCP", "ai"], ["Prompt Engineering", "ai"], ["Function Calling", "ai"],
    ["Computer Vision", "ai"], ["Face Recognition", "ai"], ["OpenCV", "ai"], ["MediaPipe", "ai"],
    ["OAuth2 / SSO", "integration"], ["Webhooks", "integration"], ["Stripe", "integration"], ["DocuSign", "integration"],
    ["WhatsApp API", "integration"], ["SMS / Twilio", "integration"], ["Google Sheets API", "integration"], ["WordPress", "integration"],
  ];
  $("#pills").innerHTML = skills.map(([n, c]) =>
    `<span class="pill" data-cat="${c}"><i class="pdot"></i>${n}</span>`).join("");
  // magnetic-ish repel on pills
  $$(".pill").forEach(p => {
    p.addEventListener("mousemove", e => {
      const r = p.getBoundingClientRect();
      p.style.setProperty("--x", (e.clientX - r.left - r.width / 2) * .25 + "px");
      p.style.setProperty("--y", (e.clientY - r.top - r.height / 2) * .25 + "px");
    });
    p.addEventListener("mouseleave", () => { p.style.setProperty("--x", "0px"); p.style.setProperty("--y", "0px"); });
  });

  // ---- projects ----
  const projects = [
    {
      cat: "Enterprise · Facility Management", emoji: "🏢", title: "Enterprise Facility Management Suite",
      img: "assets/projects/facility.svg",
      desc: "A unified FM platform centralizing 1,000+ rental units, assets, and operations into one source of truth.",
      metrics: [["1000+", "units"], ["500+", "users"], ["~30%", "fewer tickets"]],
      stack: ["Laravel", "Vue", "SQL Server", "Azure AD", "REST"],
      challenge: "Fragmented spreadsheets and siloed tools across departments with no single view of operations.",
      lesson: "Domain modelling beats features — get the entities right and the workflows write themselves.",
    },
    {
      cat: "Security · Operations", emoji: "🪪", title: "Visitor Management System",
      img: "assets/projects/visitor.svg",
      desc: "Pre-registration, QR check-in, host approvals and audit trails for secured enterprise premises.",
      metrics: [["QR", "check-in"], ["Multi-site", "ready"], ["Audit", "trails"]],
      stack: ["Laravel", "Livewire", "MySQL", "Filament"],
      challenge: "Manual logbooks couldn't enforce approvals or produce a credible security audit trail.",
      lesson: "The boring compliance feature is often the one that closes the enterprise deal.",
    },
    {
      cat: "Workplace · Scheduling", emoji: "📅", title: "Meeting Room Booking",
      img: "assets/projects/meeting.svg",
      desc: "Conflict-free room reservations with live availability, approvals, and calendar sync across teams.",
      metrics: [["Real-time", "availability"], ["0", "double-bookings"], ["Calendar", "sync"]],
      stack: ["Laravel", "Vue", "MySQL", "WebSockets"],
      challenge: "Concurrent bookings created race conditions and very awkward 9am standups.",
      lesson: "Optimistic UI is lovely until two people book the same room — lock at the source of truth.",
    },
    {
      cat: "IoT · Logistics", emoji: "🚚", title: "Vehicle Tracking",
      img: "assets/projects/vehicle.svg",
      desc: "Live fleet positions, geofencing and trip history feeding operational dashboards.",
      metrics: [["Live", "GPS"], ["Geofence", "alerts"], ["Trip", "history"]],
      stack: ["NestJS", "Redis", "PostgreSQL", "WebSockets"],
      challenge: "High-frequency location pings overwhelmed naive request/response polling.",
      lesson: "Stream, don't poll. Redis + sockets turned a firehose into a calm dashboard.",
    },
    {
      cat: "BIM · Digital Twin", emoji: "🏗️", title: "BIM / FM Integration",
      img: "assets/projects/bim.svg",
      desc: "Bridging Building Information Models with live facility data for spatially-aware operations.",
      metrics: [["BIM↔FM", "sync"], ["3D", "context"], ["Asset", "mapping"]],
      stack: ["Laravel", "REST", "SQL Server", "Azure"],
      challenge: "BIM models and FM databases spoke completely different languages about the same building.",
      lesson: "An integration is a translation layer with opinions — design the canonical model first.",
    },
    {
      cat: "AI · Agents", emoji: "🤖", title: "Agentic AI Assistant",
      img: "assets/projects/ai-agent.svg",
      desc: "A retrieval-augmented, tool-calling assistant that answers operational questions and takes actions.",
      metrics: [["RAG", "grounded"], ["Tool", "calling"], ["LangGraph", "orchestrated"]],
      stack: ["Python", "FastAPI", "LangGraph", "Qdrant", "OpenAI", "MCP"],
      challenge: "LLMs hallucinate confidently — unacceptable for enterprise operational data.",
      lesson: "Ground every answer in retrieval, gate every action behind a tool, log everything.",
    },
    {
      cat: "AI · Health Tech", emoji: "🩺", title: "Vitalsy AI — Health Intelligence",
      img: "assets/projects/vitalsy.svg",
      desc: "An AI-driven health & fitness platform turning wearable, nutrition and sleep data into personalized, explainable insights.",
      metrics: [["AI", "insights"], ["Wearable", "sync"], ["Building", "now"]],
      stack: ["Python", "FastAPI", "OpenAI", "RAG", "Vue", "Redis"],
      challenge: "Health advice has to be personal, explainable and safe — generic chatbot answers won't cut it.",
      lesson: "Trust comes from grounding every recommendation in the user's own data, with the 'why' attached.",
    },
    {
      cat: "Computer Vision · AI", emoji: "👁️", title: "Computer Vision Suite",
      img: "assets/projects/vision.svg",
      desc: "Real-time face recognition and hand sign-language detection — from camera frame to confident prediction in milliseconds.",
      metrics: [["98%+", "accuracy"], ["21", "hand keypoints"], ["Real-time", "inference"]],
      stack: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "FastAPI"],
      challenge: "Live video means tight latency budgets and graceful handling of bad lighting and partial frames.",
      lesson: "Keypoint models beat raw pixels — track landmarks and the classifier gets dramatically simpler.",
    },
    {
      cat: "FinTech · Billing", emoji: "💳", title: "Payments & Subscriptions Engine",
      img: "assets/projects/payments.svg",
      desc: "Multi-gateway billing with plans, recurring subscriptions, dunning, webhooks, DocuSign e-signatures and Abacus accounting sync.",
      metrics: [["5+", "gateways"], ["~60%", "less manual invoicing"], ["Webhook", "driven"]],
      stack: ["Laravel", "Stripe", "Hyperpay", "DocuSign", "Webhooks", "Abacus"],
      challenge: "Recurring billing is unforgiving — a missed webhook or retry can silently break revenue.",
      lesson: "Treat webhooks as the source of truth: idempotent handlers, signed payloads, full event logs.",
    },
    {
      cat: "HR · Workforce", emoji: "📍", title: "Attendance + Geofencing",
      img: "assets/projects/attendance.svg",
      desc: "Location-validated check-in/out — staff can only clock in inside the office geofence, with live presence dashboards.",
      metrics: [["GPS", "validated"], ["Geofence", "enforced"], ["Live", "dashboard"]],
      stack: ["Laravel", "Vue", "MySQL", "Geolocation API"],
      challenge: "GPS spoofing and fuzzy accuracy let people 'check in' from the parking lot — or their bed.",
      lesson: "Validate accuracy radius server-side; never trust a coordinate the client hands you.",
    },
    {
      cat: "Operations · Supply Chain", emoji: "📦", title: "Inventory + Procurement",
      img: "assets/projects/inventory.svg",
      desc: "Stock control with reorder thresholds that auto-generate purchase orders, vendor workflows and approval routing.",
      metrics: [["Auto", "reorder"], ["PO", "integration"], ["Real-time", "stock value"]],
      stack: ["Laravel", "Vue", "SQL Server", "REST"],
      challenge: "Stockouts and over-ordering both cost money; manual PO creation was slow and error-prone.",
      lesson: "Let thresholds do the watching — automate the PO draft, keep the human on approval.",
    },
  ];
  const FIRST_SHOWN = 4;
  const projectCard = (p, i) => `
    <article class="project glass reveal${i >= FIRST_SHOWN ? " project--extra" : ""}" data-i="${i}">
      <div class="project__shot">
        <span class="project__emoji">${p.emoji}</span>
        <img class="project__img" src="${p.img}" alt="${p.title} preview" loading="lazy" />
      </div>
      <div class="project__body">
        <span class="project__cat">${p.cat}</span>
        <h3 class="project__title">${p.title}</h3>
        <p class="project__desc">${p.desc}</p>
        <div class="project__metrics">${p.metrics.map(m => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join("")}</div>
        <div class="project__stack">${p.stack.map(s => `<span class="chip">${s}</span>`).join("")}</div>
        <div class="project__more">
          <p><b>The challenge:</b> ${p.challenge}</p>
          <p><b>Lesson learned:</b> ${p.lesson}</p>
        </div>
        <div class="project__btns">
          <button class="mini-btn js-case">Case Study ↕</button>
          <a class="mini-btn" href="#contact">View Demo ↗</a>
          <a class="mini-btn mini-btn--accent" href="https://github.com/BilalKoder" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </article>`;

  const extraCount = projects.length - FIRST_SHOWN;
  const grid = $("#projects-grid");
  grid.innerHTML =
    projects.slice(0, FIRST_SHOWN).map((p, i) => projectCard(p, i)).join("") +
    `<div class="projects-gate reveal" id="projectsGate">
       <p class="projects-gate__q">Okay, that's 4 products… and honestly there are <b>${extraCount} more</b> already loaded below. 😅</p>
       <p class="projects-gate__sub">Getting bored, or do you want the full tour?</p>
       <div class="projects-gate__btns">
         <button class="mini-btn mini-btn--accent" id="showMoreProjects">🤓 No no, show me everything</button>
         <a class="mini-btn" href="#integrations">😴 I'm good, skip ahead →</a>
       </div>
     </div>` +
    projects.slice(FIRST_SHOWN).map((p, i) => projectCard(p, i + FIRST_SHOWN)).join("");

  $("#showMoreProjects")?.addEventListener("click", () => {
    grid.classList.add("show-all");
    grid.querySelectorAll(".project--extra").forEach(el => el.classList.add("is-in"));
  });

  $$(".project .js-case").forEach(b => b.addEventListener("click", e => {
    e.preventDefault(); b.closest(".project").classList.toggle("open");
  }));

  // ---- interstitial dev jokes ----
  const jokes = [
    `QA and I aren't enemies… we're two professionals who deeply disagree about whether that's a "bug." 🐛`,
    `Still waiting for my manager to say <em>"I love you, king — without you this whole company would collapse."</em> So far it's been a solid "ok, good." 🫡`,
    `It works on my machine. ™ Shipping it straight to prod. 🚀`,
    `I don't always test my code — but when I do, I do it in production. 😎`,
    `git commit -m "final" → "final-FINAL" → "final-for-real-this-time-v3". 🗂️`,
    `My code doesn't have bugs. It ships with spontaneous, undocumented features. 📚`,
    `Estimated: 2 hours. Actual: 2 hours + 3 days + one quiet existential crisis. ⏳`,
    `Daily standup: yesterday I fought CSS, today I fight CSS, blockers — CSS. 🧱`,
    `It's not a bug, it's a feature flag I forgot to turn off. 🚩`,
    `Asked the AI to fix one bug. It fixed four and now I technically report to it. 🤖`,
    `"Quick five-minute change." — famous last words, every release since 1843. ⏰`,
    `99 little bugs in the code… patch one down… 127 little bugs in the code. 🎵`,
  ];
  $$("[data-joke]").forEach(box => {
    const textEl = box.querySelector(".joke__text");
    const btn = box.querySelector(".joke__btn");
    let idx = (parseInt(box.dataset.joke, 10) || 0) % jokes.length;
    textEl.innerHTML = jokes[idx];
    btn && btn.addEventListener("click", () => {
      idx = (idx + 1) % jokes.length;
      textEl.innerHTML = jokes[idx];
      textEl.classList.remove("swap"); void textEl.offsetWidth; textEl.classList.add("swap");
    });
  });

  // ---- integrations & capabilities ----
  const caps = [
    ["💳", "Payment Gateways", "Stripe, Hyperpay, PayPal, PayFast & Walle — plans, subscriptions & webhooks"],
    ["✍️", "DocuSign", "E-signature envelopes with signed-document audit trails"],
    ["📒", "Abacus Accounting", "Two-way invoice & ledger sync with accounting software"],
    ["📊", "KPI Matrix Modules", "Scorecards, SLA monitoring & matrix-based reporting"],
    ["👁️", "Computer Vision", "Face recognition & hand sign-language detection in real time"],
    ["🔐", "Salto Smart Locks", "Keyless entry & remote access management APIs"],
    ["🏨", "Hotel Spider", "Channel-manager / PMS integration for hospitality"],
    ["🏢", "CAFM Systems", "Computer-aided facility management workflows"],
    ["💬", "SMS & WhatsApp", "Twilio & WhatsApp Business notifications, OTP & alerts"],
    ["🔌", "WordPress Plugins", "Custom plugins & headless WordPress integrations"],
    ["🏃", "Health & Fitness Apps", "Wearable data, activity tracking & insights"],
    ["🤖", "Vitalsy AI", "AI health-intelligence platform — building now"],
    ["📑", "Google Sheets API", "Live spreadsheet sync as a lightweight backend"],
    ["🔑", "OAuth2 / SSO", "Azure AD, OpenID Connect & third-party OAuth flows"],
    ["📍", "Attendance + Geofencing", "Location-validated, spoof-resistant check-in/out"],
    ["📦", "Inventory + PO", "Stock control with auto purchase-order generation"],
  ];
  $("#caps-grid").innerHTML = caps.map(c => `
    <article class="cap glass reveal">
      <span class="cap__ico">${c[0]}</span>
      <div><h3 class="cap__title">${c[1]}</h3><p class="cap__desc">${c[2]}</p></div>
    </article>`).join("");

  // ---- experience timeline ----
  const exp = [
    { when: "2025 — Present", role: "Senior Full Stack Engineer", co: "HITEK AI", loc: "Dubai, UAE",
      pts: ["Architected a multi-vendor <b>Property Management System</b>, centralizing <b>1,000+ rental units</b>.",
            "Rolled out <b>Azure AD / OpenID Connect SSO</b> for 500+ users — login tickets down <b>~30%</b>.",
            "Built <b>OAuth2-secured REST integrations</b> to payments & access control; authored team API standards.",
            "Shipped dynamic <b>approval-workflow engines</b> with multi-level escalations & delegation."] },
    { when: "2023 — 2025", role: "Full Stack Engineer", co: "Farnek Services LLC", loc: "Dubai, UAE",
      pts: ["Implemented the <b>Walle payment gateway</b> with subscriptions — manual invoicing down <b>~60%</b>.",
            "Integrated <b>Salto keyless smart-lock</b> APIs for remote access management.",
            "Automated technical-debt workflows, cutting recurring maintenance effort <b>~25%</b>."] },
    { when: "2023", role: "Senior Software Engineer", co: "Oreezo Digital", loc: "Dubai, UAE",
      pts: ["Led full-stack delivery across <b>PHP, Laravel & Node.js</b> in a fast agency environment.",
            "Integrated multiple <b>third-party SaaS APIs</b> into scalable, interoperable solutions.",
            "Mentored juniors via code reviews — faster onboarding, higher release quality."] },
    { when: "2020 — 2023", role: "Software Engineer (Node.js / PHP)", co: "Koderlabs LLC", loc: "Karachi, PK",
      pts: ["Delivered <b>10+ web & mobile apps</b> (events, grocery, fintech, taxi, media) for global clients.",
            "Built <b>The Wedding App</b> on NestJS; deployed async REST services on <b>AWS EC2</b>.",
            "Served as <b>Associate Team Lead</b> — scoping, timelines & architectural decisions."] },
    { when: "2018 — 2020", role: "PHP Full Stack Developer", co: "Aekpani · Hotel IT Solution", loc: "Karachi, PK",
      pts: ["Built database-driven apps in <b>Laravel & CodeIgniter</b> with strong OOP foundations.",
            "Customized <b>WordPress & Magento</b> stores for hospitality clients."] },
  ];
  $("#timeline").innerHTML = exp.map(e => `
    <div class="tl-item reveal">
      <span class="tl-when">${e.when}</span>
      <h3 class="tl-role">${e.role}</h3>
      <p class="tl-co"><b>${e.co}</b> · ${e.loc}</p>
      <ul class="tl-points">${e.pts.map(p => `<li>${p}</li>`).join("")}</ul>
    </div>`).join("");

  // ---- AI lab ----
  const lab = [
    ["🧩", "RAG Pipelines", "Chunking, embeddings & re-ranking over Qdrant for grounded, source-cited answers.", "Production"],
    ["🕹️", "Tool-Calling Agents", "LLMs that call real functions — query DBs, hit APIs, take guarded actions.", "Production"],
    ["🔀", "LangGraph Orchestration", "Stateful multi-step agent graphs with branching, retries & human-in-the-loop.", "Active"],
    ["🔌", "MCP Servers", "Model Context Protocol servers exposing enterprise tools to any LLM client.", "Active"],
    ["🎯", "Prompt Engineering", "Systematic prompt evals & guardrails — fewer hallucinations, predictable output.", "Ongoing"],
    ["🔮", "Future: Autonomous FM Agent", "An agent that triages maintenance tickets and schedules work end-to-end.", "R&D"],
  ];
  $("#ailab-grid").innerHTML = lab.map(l => `
    <article class="lab-card glass reveal">
      <span class="lab-ico">${l[0]}</span>
      <h3>${l[1]}</h3><p>${l[2]}</p>
      <span class="lab-tag">${l[3]}</span>
    </article>`).join("");

  // ---- fun stats ----
  const stats = [
    ["☕", 9421, "Cups of coffee consumed", "+"],
    ["🐞", 7800, "Bugs fixed (and a few created)", "+"],
    ["🔥", 642, "Production deployments survived", ""],
    ["💀", 388, '"But it worked locally" moments', ""],
    ["🤖", 120, "AI experiments run", "+"],
    ["📚", 47, "Tech books read (started)", ""],
  ];
  $("#stats-grid").innerHTML = stats.map((s, i) => `
    <div class="stat glass reveal">
      <div class="stat__ico">${s[0]}</div>
      <div class="stat__num" data-target="${s[1]}" data-suffix="${s[3]}">0</div>
      <div class="stat__label">${s[2]}</div>
    </div>`).join("");

  // ---- now ----
  const now = [
    ["📚 Learning", ["Advanced agentic patterns & multi-agent orchestration", "Deeper Azure AI Foundry & vector search", "Rust — slowly, painfully, joyfully"]],
    ["🛠️ Building", ["An autonomous FM assistant (RAG + tools)", "MCP servers for enterprise data", "This very portfolio, at 1am"]],
    ["📖 Reading", ["“Designing Data-Intensive Applications”", "Anthropic & OpenAI agent cookbooks", "Too many Hacker News tabs"]],
    ["📺 Watching", ["Conference talks on LLM evals", "System-design deep dives", "Anything that explains attention well"]],
    ["🎧 Listening", ["Lo-fi for deep work", "Syntax & Lex Fridman podcasts", "Mechanical keyboard ASMR (mine)"]],
    ["💭 Thinking about", ["How agents change software design", "Where PHP fits in an AI world (it does)", "Relocating to Saudi Arabia 🇸🇦"]],
  ];
  $("#now-grid").innerHTML = now.map(n => `
    <article class="now-card glass reveal">
      <h3>${n[0]}</h3>
      <ul>${n[1].map(x => `<li><span>▹</span>${x}</li>`).join("")}</ul>
    </article>`).join("");
  $("#nowDate").textContent = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  $("#year").textContent = new Date().getFullYear();

  // re-attach magnets/cursor for new dynamic .magnetic (none, but pills handled above)

  /* ===================================================================
     6. SCROLL: reveal, progress, nav active/stuck
  =================================================================== */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));

  const scrollBar = $("#scrollBar"), nav = $("#nav");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav__link");
  let ticking = false;
  function onScroll() {
    const st = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    scrollBar.style.width = (h > 0 ? (st / h) * 100 : 0) + "%";
    nav.classList.toggle("is-stuck", st > 30);
    // active section
    let cur = sections[0]?.id;
    sections.forEach(s => { if (st >= s.offsetTop - 140) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + cur));
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } });
  onScroll();

  /* ===================================================================
     7. COUNTERS
  =================================================================== */
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, suf = el.dataset.suffix || "";
      const dur = 1600, t0 = performance.now();
      (function step(t) {
        const k = Math.min((t - t0) / dur, 1);
        const val = Math.floor((1 - Math.pow(1 - k, 3)) * target);
        el.textContent = val.toLocaleString() + (k === 1 ? suf : "");
        if (k < 1) requestAnimationFrame(step);
      })(t0);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$(".stat__num").forEach(el => counterIO.observe(el));

  /* ===================================================================
     8. SOUND TOGGLE (subtle UI blips via WebAudio)
  =================================================================== */
  let soundOn = false, actx = null;
  const sIcon = $("#soundIcon");
  $("#soundToggle").addEventListener("click", () => {
    soundOn = !soundOn;
    sIcon.textContent = soundOn ? "🔊" : "🔇";
    if (soundOn && !actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    toast(soundOn ? "Sound on — click around 🎵" : "Sound off 🤫");
    if (soundOn) blip(660);
  });
  function blip(freq = 520, dur = 0.06) {
    if (!soundOn || !actx) return;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.08, actx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
  }
  document.addEventListener("click", e => { if (e.target.closest("a,button,.pill")) blip(480 + Math.random() * 180); });

  /* ===================================================================
     9. TOAST
  =================================================================== */
  let toastT;
  function toast(msg, ms = 2400) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms);
  }

  /* ===================================================================
     10. EASTER EGGS
  =================================================================== */
  $("#bugBtn").addEventListener("click", () => { toast("🐛 Bug successfully reproduced. (Now it's a feature.)"); blip(220); });
  let coffee = 0;
  $("#coffeeBtn").addEventListener("click", () => { coffee += 10; toast(`☕ Caffeine level restored +10  (total: +${coffee})`); blip(800); });

  // Konami
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kpos = 0;
  addEventListener("keydown", e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kpos = (k === konami[kpos]) ? kpos + 1 : (k === konami[0] ? 1 : 0);
    if (kpos === konami.length) {
      kpos = 0; document.body.classList.add("dev-mode");
      const b = document.createElement("div");
      b.className = "devmode-banner";
      b.textContent = "🎮 You unlocked Developer Mode. Confetti budget exceeded — enjoy the gradient instead.";
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 5000);
      confetti(); blip(990, .2);
    }
  });
  function confetti() {
    const cols = ["#a855f7", "#3b82f6", "#22d3ee", "#f0883e", "#7ee787"];
    for (let i = 0; i < 80; i++) {
      const d = document.createElement("div");
      d.style.cssText = `position:fixed;z-index:9999;top:-10px;left:${Math.random() * 100}vw;width:8px;height:8px;background:${cols[i % cols.length]};border-radius:2px;pointer-events:none`;
      document.body.appendChild(d);
      const fall = 1500 + Math.random() * 1500, drift = (Math.random() - .5) * 200;
      d.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${drift}px,${innerHeight + 40}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: fall, easing: "cubic-bezier(.3,.7,.4,1)" }).onfinish = () => d.remove();
    }
  }

  /* ===================================================================
     11. AI ASSISTANT (offline canned bot)
  =================================================================== */
  const aiPanel = $("#aiPanel"), aiLog = $("#aiLog");
  function aiOpen(state) {
    aiPanel.classList.toggle("open", state);
    if (state && !aiLog.children.length) aiSay("bot", "Hi! I'm BilalBot 🤖 — a tiny offline demo. Ask me about skills, experience, projects, AI, or whether Bilal is hiring-able. (He is.)");
  }
  $("#aiFab").addEventListener("click", () => aiOpen(!aiPanel.classList.contains("open")));
  $("#aiClose").addEventListener("click", () => aiOpen(false));
  function aiSay(who, txt) {
    const m = document.createElement("div");
    m.className = "ai-msg ai-msg--" + who; m.textContent = txt;
    aiLog.appendChild(m); aiLog.scrollTop = aiLog.scrollHeight;
  }
  const aiKB = [
    [/hir|recruit|avail|job|relocat/i, "Bilal is open to senior full-stack & AI roles — especially in Saudi Arabia 🇸🇦. Easiest path: bilalaly1122@gmail.com. He replies faster than CI."],
    [/skill|tech|stack|tool/i, "Core: Laravel, PHP, Node/NestJS, Vue/React, TypeScript. Data: MySQL, SQL Server, Redis, Qdrant. AI: OpenAI, RAG, LangGraph, MCP, agents. Cloud: Azure, Docker, CI/CD."],
    [/experien|work|year|company/i, "6+ years. Currently Senior FSE at HITEK AI (Dubai), before that Farnek, Oreezo & Koderlabs. He centralized 1,000+ units and shipped Azure AD SSO for 500+ users."],
    [/project|build|made/i, "Highlights: Enterprise Facility Management, Visitor Management, Meeting Room Booking, Vehicle Tracking, BIM/FM Integration, and an Agentic AI Assistant. Scroll to Projects 👆"],
    [/ai|agent|rag|llm|ml/i, "AI is his current obsession: RAG pipelines on Qdrant, tool-calling agents, LangGraph orchestration, and MCP servers. Check the 🧠 AI Playground section."],
    [/coffee|caffeine/i, "☕ Roughly 9,421 cups and counting. Click the coffee mug bottom-left to help refill."],
    [/who|you|bilal|about/i, "Syed Bilal Ali — Senior Full Stack Engineer based in Dubai, MSc in Data Science & AI. Turns coffee into enterprise software and AI agents."],
    [/hello|hi|hey|salam/i, "Hey! 👋 Ask me about skills, projects, experience, or AI."],
    [/contact|email|reach|linkedin/i, "📧 bilalaly1122@gmail.com — or use the Contact section / LinkedIn / GitHub links at the bottom."],
  ];
  $("#aiForm").addEventListener("submit", e => {
    e.preventDefault();
    const inp = $("#aiInput"), q = inp.value.trim(); if (!q) return;
    aiSay("user", q); inp.value = "";
    const hit = aiKB.find(([re]) => re.test(q));
    setTimeout(() => aiSay("bot", hit ? hit[1] : "Good question — I'm only a small offline demo, but the real Bilal would love to answer that. Drop a line: bilalaly1122@gmail.com 😄"), 380);
  });

  /* ===================================================================
     12. COMMAND PALETTE (Ctrl/⌘ + K)
  =================================================================== */
  const palette = $("#palette"), pInput = $("#paletteInput"), pList = $("#paletteList");
  const commands = [
    ["🏠", "Go to Home", () => go("#home"), "g h"],
    ["🧑‍💻", "Go to About", () => go("#about"), "g a"],
    ["🧰", "Go to Skills", () => go("#skills"), "g s"],
    ["📦", "Go to Projects", () => go("#projects"), "g p"],
    ["🗓️", "Go to Experience", () => go("#experience"), "g e"],
    ["🧠", "Go to AI Lab", () => go("#ailab"), "g l"],
    ["⏳", "Go to Now", () => go("#now"), "g n"],
    ["✉️", "Go to Contact", () => go("#contact"), "g c"],
    ["📄", "Download Resume", () => { location.href = "assets/Syed_Bilal_Ali_Resume.pdf"; }, ""],
    ["📧", "Email Bilal", () => { location.href = "mailto:bilalaly1122@gmail.com"; }, ""],
    ["🤖", "Open BilalBot", () => aiOpen(true), ""],
    ["🎮", "Activate Developer Mode", () => { document.body.classList.add("dev-mode"); confetti(); toast("Developer Mode on 🎮"); }, ""],
    ["🔊", "Toggle Sound", () => $("#soundToggle").click(), ""],
  ];
  let pFiltered = commands, pActive = 0;
  function renderPalette() {
    pList.innerHTML = pFiltered.map((c, i) =>
      `<li class="${i === pActive ? "active" : ""}" data-i="${i}"><span>${c[0]}</span>${c[1]}<span class="pk">${c[3] || ""}</span></li>`).join("")
      || `<li style="color:var(--faint)">No matches… try "projects" or "hire"</li>`;
  }
  function openPalette(open) {
    palette.classList.toggle("open", open);
    palette.setAttribute("aria-hidden", !open);
    if (open) { pInput.value = ""; pFiltered = commands; pActive = 0; renderPalette(); setTimeout(() => pInput.focus(), 50); }
  }
  function go(sel) { openPalette(false); $(sel)?.scrollIntoView({ behavior: "smooth" }); }
  $("#paletteBtn").addEventListener("click", () => openPalette(true));
  pInput.addEventListener("input", () => {
    const q = pInput.value.toLowerCase();
    pFiltered = commands.filter(c => c[1].toLowerCase().includes(q)); pActive = 0; renderPalette();
  });
  pList.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) pFiltered[+li.dataset.i][2](); });
  addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(!palette.classList.contains("open")); return; }
    if (!palette.classList.contains("open")) return;
    if (e.key === "Escape") openPalette(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); pActive = Math.min(pActive + 1, pFiltered.length - 1); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); pActive = Math.max(pActive - 1, 0); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); pFiltered[pActive]?.[2](); }
  });
  palette.addEventListener("click", e => { if (e.target === palette) openPalette(false); });

  /* ===================================================================
     13. NAV — mobile + smooth + close palette on Esc
  =================================================================== */
  $("#burger").addEventListener("click", () => nav.classList.toggle("mobile-open"));
  $$(".nav__links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("mobile-open")));
  addEventListener("keydown", e => { if (e.key === "Escape") { aiOpen(false); } });

  /* ===================================================================
     BOOT
  =================================================================== */
  runBoot(0); requestAnimationFrame(tickBar);
})();
