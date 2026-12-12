(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flyer = $('#flyer'), nav = $('.nav');
  const clouds = [...document.querySelectorAll('.sky .cloud')];

  /* ============================================================
     PROJECTS  (edit this list to change the Work section + pop-ups)
     Screenshots: drop files in assets/projects/<id>/1.png (or .jpg), 2.png ...
     ============================================================ */
  const ART = {
    'print-match': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gpm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#4f8cff"/></linearGradient></defs><rect width="320" height="200" fill="url(#gpm)"/>
      <g transform="rotate(-6 85 100)"><rect x="40" y="35" width="90" height="125" rx="6" fill="#fff"/><rect x="50" y="46" width="34" height="9" rx="2" fill="#cbd5e1"/><rect x="50" y="66" width="70" height="42" rx="3" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><path d="M58 100l14-16 10 10 8-8 14 14z" fill="#cbd5e1"/><rect x="50" y="120" width="70" height="5" rx="2" fill="#e2e8f0"/><rect x="50" y="132" width="52" height="5" rx="2" fill="#e2e8f0"/></g>
      <path d="M142 104h34m-10-10l10 10-10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M160 62l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#f4b400"/>
      <g transform="rotate(5 235 100)"><rect x="190" y="30" width="95" height="135" rx="6" fill="#fff"/><rect x="198" y="40" width="79" height="16" rx="3" fill="#1e3a8a"/><rect x="198" y="64" width="79" height="5" rx="2" fill="#cbd5e1"/><rect x="198" y="76" width="79" height="5" rx="2" fill="#e2e8f0"/><rect x="198" y="88" width="79" height="5" rx="2" fill="#cbd5e1"/><rect x="198" y="100" width="79" height="5" rx="2" fill="#e2e8f0"/><rect x="226" y="136" width="51" height="14" rx="3" fill="#f4b400"/></g></svg>`,
    'dailydev-tracker': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gdd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#334155"/></linearGradient></defs><rect width="320" height="200" fill="url(#gdd)"/>
      <rect x="42" y="26" width="236" height="148" rx="10" fill="#111827" stroke="#475569"/><circle cx="58" cy="40" r="4" fill="#f87171"/><circle cx="72" cy="40" r="4" fill="#fbbf24"/><circle cx="86" cy="40" r="4" fill="#34d399"/>
      <text x="160" y="92" text-anchor="middle" font-family="monospace" font-weight="700" font-size="30" fill="#fff">02:14:36</text>
      <text x="160" y="110" text-anchor="middle" font-family="monospace" font-size="10" fill="#94a3b8">PRINT MATCH · RUNNING</text>
      <rect x="62" y="124" width="120" height="7" rx="3" fill="#3b82f6"/><rect x="62" y="138" width="84" height="7" rx="3" fill="#34d399"/><rect x="62" y="152" width="48" height="7" rx="3" fill="#f4b400"/>
      <rect x="42" y="156" width="236" height="18" rx="0" fill="#2563eb"/><text x="54" y="169" font-family="monospace" font-size="10" fill="#fff">⏱ 02:14:36</text></svg>`,
    'alaas': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b21b6"/><stop offset="1" stop-color="#0ea5a4"/></linearGradient></defs><rect width="320" height="200" fill="url(#gal)"/>
      <text x="262" y="150" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="150" fill="#fff" opacity=".14">§</text>
      <rect x="34" y="34" width="170" height="46" rx="14" fill="#fff"/><rect x="48" y="48" width="110" height="6" rx="3" fill="#cbd5e1"/><rect x="48" y="62" width="74" height="6" rx="3" fill="#e2e8f0"/>
      <rect x="110" y="94" width="176" height="52" rx="14" fill="#f4b400"/><rect x="124" y="108" width="120" height="6" rx="3" fill="#7c5a00" opacity=".6"/><rect x="124" y="122" width="88" height="6" rx="3" fill="#7c5a00" opacity=".4"/>
      <rect x="34" y="158" width="130" height="22" rx="11" fill="#fff" opacity=".85"/><text x="99" y="173" text-anchor="middle" font-family="monospace" font-size="10" fill="#4c1d95">BNS §303 matched</text></svg>`,
    'voltride': `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gvr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b45309"/><stop offset="1" stop-color="#fbbf24"/></linearGradient></defs><rect width="320" height="200" fill="url(#gvr)"/>
      <rect x="0" y="168" width="320" height="32" fill="#000" opacity=".12"/>
      <circle cx="100" cy="158" r="20" fill="#fff" stroke="#111" stroke-width="5"/><circle cx="222" cy="158" r="20" fill="#fff" stroke="#111" stroke-width="5"/>
      <path d="M100 158h58l32-0" stroke="#111" stroke-width="0"/><rect x="104" y="138" width="106" height="10" rx="5" fill="#111"/>
      <path d="M214 142L198 66" stroke="#111" stroke-width="7" stroke-linecap="round"/><path d="M184 64h30" stroke="#111" stroke-width="7" stroke-linecap="round"/>
      <path d="M52 52l-14 24h14l-8 22 26-30H56l10-16z" fill="#fff"/><rect x="236" y="36" width="52" height="22" rx="6" fill="#fff"/><rect x="241" y="41" width="30" height="12" rx="3" fill="#22c55e"/></svg>`,
  };

  const PROJECTS = [
    {
      id: 'print-match', featured: true, rot: -1.5, bg: 'linear-gradient(135deg,#1e3a8a,#4f8cff)',
      title: 'Print Match', kicker: 'Frappe / ERPNext app · AI',
      blurb: 'Upload a picture of your invoice. Get a ready-to-use ERPNext Print Format.',
      desc: 'A Frappe / ERPNext app that generates Print Formats from a reference image, with no developer needed. A client picks any DocType, uploads an image, PDF or DOCX of their existing paperwork, and a vision AI model writes the matching Jinja, HTML and CSS using only that DocType\'s real fields. They preview it, give feedback in plain words ("make the logo smaller"), regenerate, and approve. The real Print Format record is then created automatically.',
      features: [
        'Works with any DocType, not a fixed list',
        'Accepts image, PDF or DOCX references',
        'Feedback loop with a full audit trail of every attempt',
        'Plug in OpenAI, Claude or free OpenRouter models from one settings page',
      ],
      stack: ['Python', 'Frappe', 'ERPNext', 'Jinja', 'HTML / CSS', 'JavaScript', 'Vision AI API'],
      link: null, note: 'Private repository, happy to walk through it on a call.',
    },
    {
      id: 'dailydev-tracker', featured: true, rot: 1.5, bg: 'linear-gradient(135deg,#0f172a,#334155)',
      title: 'DailyDev Tracker', kicker: 'VS Code extension',
      blurb: 'Track tasks and project time without leaving the editor, then export a timesheet.',
      desc: 'A VS Code extension for tracking daily tasks and project-wise working time. Start, pause and switch tasks from the status bar, review a live dashboard of any day\'s work, and copy or export a ready-to-send timesheet. It is built for real client data: everything stays local, encrypted at rest, and the extension makes no network calls.',
      features: [
        'Start / pause / resume / switch timer with a status-bar menu',
        'Dashboard with project totals, inline edits and past-day review',
        'Copy summary or export CSV as a timesheet',
        'Daily reminder and crash recovery',
        'AES-256-GCM encryption, key in the OS credential store, lint rule that bans network imports',
      ],
      stack: ['TypeScript', 'VS Code Extension API', 'SQLite', 'esbuild', 'ESLint', 'AES-256-GCM'],
      link: 'https://github.com/akhilcj22/dailydev-tracker',
    },
    {
      id: 'alaas', featured: false, rot: -2, bg: 'linear-gradient(135deg,#5b21b6,#0ea5a4)',
      title: 'Legal Assistance System', kicker: 'AI · Flask · Final-year project',
      blurb: 'Turns legal complaints into summarised, section-matched cases.',
      desc: 'ALAAS takes legal complaints from email or a mobile app, filters spam, summarises them with NLP, matches the relevant Bharatiya Nyaya Sanhita sections through semantic search, and forwards verified complaints to authorities. It also includes a virtual legal assistant, evidence upload and status tracking. Built with a team as a final-year project at Vimal Jyothi Engineering College.',
      features: [
        'Complaint intake from email (Gmail API) and a Flutter app',
        'Semantic search over BNS sections with embeddings and FAISS',
        'Role-based logins for users, authorities and admins',
        'Chatbot for instant legal guidance',
      ],
      stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Sentence Transformers', 'FAISS', 'LangChain', 'Groq LLaMA 3', 'Flutter', 'Gmail API'],
      link: 'https://github.com/akhilcj22/automated-legal-assistance-and-advisory-system',
    },
    {
      id: 'voltride', featured: false, rot: 2, bg: 'linear-gradient(135deg,#b45309,#fbbf24)',
      title: 'VoltRide', kicker: 'Django · Full stack',
      blurb: 'An electric scooter rental platform in the style of Lime or Bird.',
      desc: 'A full-stack Django web app that simulates real-world scooter sharing. Riders browse available scooters with battery levels, start and end rides, and see their cost and history. Admins manage the fleet, upload scooter images and watch system stats on a dashboard.',
      features: [
        'User registration, login and ride history',
        'Live availability, battery tracking and one active ride per user',
        'Automatic pricing at ₹30 per minute',
        'Admin dashboard for fleet and user management',
      ],
      stack: ['Python', 'Django 5', 'Bootstrap 5', 'SQLite', 'HTML / CSS', 'Pillow'],
      link: 'https://github.com/akhilcj22/VoltRide---Electric-Scooter-Rental-System',
    },
  ];

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- project cards ---------- */
  function renderCards() {
    PROJECTS.forEach((p) => {
      const host = $(p.featured ? '#cards-featured' : '#cards-rest');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'card' + (p.featured ? ' featured' : '');
      b.style.setProperty('--r', p.rot + 'deg');
      b.dataset.id = p.id;
      b.setAttribute('aria-haspopup', 'dialog');
      b.innerHTML = `<div class="shot">${ART[p.id]}${p.featured ? '<span class="badge mono">★ Featured</span>' : ''}</div>
        <div class="meta"><small class="mono">${esc(p.kicker)}</small><strong>${esc(p.title)}</strong><em>${esc(p.blurb)}</em></div>
        <b class="go" aria-hidden="true">+</b>`;
      b.addEventListener('click', () => openProject(p.id, b));
      host.appendChild(b);
    });
  }

  /* ---------- project pop-up ---------- */
  const modal = $('#modal');
  const imgCache = {};
  let lastFocus = null, slides = [], slideIdx = 0, current = null;

  const probe = (url) => new Promise((res) => { const i = new Image(); i.onload = () => res(url); i.onerror = () => res(null); i.src = url; });
  async function findImages(id) {
    if (imgCache[id]) return imgCache[id];
    const tries = [];
    for (let n = 1; n <= 5; n++) tries.push(probe(`assets/projects/${id}/${n}.png`).then((u) => u || probe(`assets/projects/${id}/${n}.jpg`)));
    return (imgCache[id] = (await Promise.all(tries)).filter(Boolean));
  }

  function showSlide(i) {
    slideIdx = (i + slides.length) % slides.length;
    const s = slides[slideIdx];
    const stage = $('#m-stage');
    stage.style.background = s.type === 'img' ? '#0b1220' : current.bg;
    stage.innerHTML = s.type === 'img'
      ? `<img src="${esc(s.src)}" alt="${esc(current.title)} screenshot ${slideIdx + 1}">`
      : ART[current.id].replace('xMidYMid slice', 'xMidYMid meet');
    const nav = $('#m-nav');
    nav.innerHTML = slides.length > 1
      ? `<button type="button" data-dir="-1" aria-label="Previous image">‹</button>` +
        slides.map((_, n) => `<i class="${n === slideIdx ? 'on' : ''}"></i>`).join('') +
        `<button type="button" data-dir="1" aria-label="Next image">›</button>`
      : '';
  }

  async function openProject(id, trigger) {
    current = PROJECTS.find((p) => p.id === id);
    lastFocus = trigger;
    $('#m-kicker').textContent = current.kicker + (current.featured ? ' · Featured' : '');
    $('#m-title').textContent = current.title;
    $('#m-desc').textContent = current.desc;
    $('#m-feat').innerHTML = current.features.map((f) => `<li>${esc(f)}</li>`).join('');
    $('#m-stack').innerHTML = current.stack.map((t) => `<li>${esc(t)}</li>`).join('');
    $('#m-link').innerHTML = current.link
      ? `<a class="m-btn" href="${esc(current.link)}" target="_blank" rel="noopener">View code on GitHub ↗</a>`
      : `<p class="m-note mono">${esc(current.note || '')}</p>`;
    slides = [{ type: 'art' }]; showSlide(0);
    modal.hidden = false;
    root.classList.add('modal-open');
    requestAnimationFrame(() => modal.classList.add('open'));
    $('.m-close', modal).focus();
    $('.modal-card', modal).scrollTop = 0;
    const imgs = await findImages(id);
    if (imgs.length && current.id === id && !modal.hidden) { slides = imgs.map((src) => ({ type: 'img', src })); showSlide(0); }
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('open');
    root.classList.remove('modal-open');
    setTimeout(() => { modal.hidden = true; }, reduce ? 0 : 220);
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) return closeModal();
    const d = e.target.closest('[data-dir]');
    if (d) showSlide(slideIdx + Number(d.dataset.dir));
  });
  addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    else if (slides.length > 1 && e.key === 'ArrowRight') showSlide(slideIdx + 1);
    else if (slides.length > 1 && e.key === 'ArrowLeft') showSlide(slideIdx - 1);
    else if (e.key === 'Tab') { // keep focus inside the dialog
      const f = [...modal.querySelectorAll('button,a[href]')].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ============================================================
     CHARACTER IMAGES: if assets/character/*.png exist they replace the drawn SVG
     ============================================================ */
  const seatedEls = [$('#seated')];
  document.querySelectorAll('img[data-src]').forEach((img) => {
    const probeImg = new Image();
    probeImg.onload = () => {
      img.src = img.dataset.src; img.hidden = false;
      const svgTwin = [...img.parentNode.querySelectorAll('svg')].find((s) => s.classList.contains(img.classList.contains('chair-img') ? 'chair' : img.classList.contains('seated-img') ? 'seated' : img.classList.contains('pose-float') ? 'pose-float' : 'pose-skate'));
      if (svgTwin) svgTwin.style.display = 'none';
      if (img.classList.contains('seated-img')) seatedEls.push(img);
    };
    probeImg.src = img.dataset.src;
  });

  /* Standing-pose mode: used when only assets/character/stand.png exists */
  let standMode = false;
  Promise.all([probe('assets/character/seated.png'), probe('assets/character/stand.png')]).then(([seatedUrl, standUrl]) => {
    if (seatedUrl || !standUrl) return;
    standMode = true;
    root.classList.add('stand-mode');
    const hero = $('.stand-hero'), fly = $('.pose-stand');
    hero.src = fly.src = standUrl; hero.hidden = fly.hidden = false;
    seatedEls.push(hero);
    Object.assign(stops[0], { s: 1.7 });                       // hero figure is bigger than the flyer
    Object.assign(stops[stops.length - 1], { y: 66, s: 1.1, k: 1, r: 0 });
    measure(); frame();
  });

  /* ============================================================
     SCROLL: the character leaves the chair and follows the page
     ============================================================ */
  const stops = [
    { id: 'top',        x: 50, y: 64, r: 0,    s: 1.35, k: 0 },
    { id: 'about',      x: 80, y: 34, r: 24,   s: 1,    k: 0 },
    { id: 'work',       x: 92, y: 14, r: -22,  s: .9,   k: 0 },
    { id: 'experience', x: 64, y: 44, r: 150,  s: 1,    k: 0 },
    { id: 'contact',    x: 70, y: 56, r: 0,    s: 1.25, k: 1 },
  ];
  let tops = [];
  const measure = () => { tops = stops.map((s) => document.getElementById(s.id).offsetTop); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);

  function frame() {
    const y = scrollY, vw = innerWidth / 100, vh = innerHeight / 100;
    let i = tops.length - 2;
    for (let n = 0; n < tops.length - 1; n++) if (y < tops[n + 1]) { i = n; break; }
    const t = Math.min(1, Math.max(0, (y - tops[i]) / ((tops[i + 1] - tops[i]) || 1))), e = ease(t);
    const a = stops[i], b = stops[i + 1];
    const x = lerp(a.x, b.x, e) * vw, py = lerp(a.y, b.y, e) * vh;
    const bob = reduce ? 0 : Math.sin(y / 140) * 6;
    flyer.style.transform = `translate(${x}px,${py + bob}px) translate(-50%,-50%) rotate(${lerp(a.r, b.r, e)}deg) scale(${lerp(a.s, b.s, e)})`;
    flyer.classList.toggle('skate', lerp(a.k, b.k, e) > .5);

    const left = Math.min(1, y / (innerHeight * .18));
    flyer.style.opacity = left;
    seatedEls.forEach((el) => { el.style.opacity = 1 - left; });

    clouds.forEach((c, n) => c.style.setProperty('--py', `${-y * (.05 + n * .035)}px`));
    nav.classList.toggle('dark', y + 60 > tops[tops.length - 1] + innerHeight * .15);
  }
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measure(); frame(); });

  /* ============================================================
     LOADING SCREEN
     ============================================================ */
  const loader = $('#loader'), lnum = $('#lnum'), lbar = $('#lbar'), lstatus = $('#lstatus');
  const STATUS = [[0, 'Initialising bench…'], [28, 'Loading DocTypes…'], [55, 'Compiling the UI…'], [82, 'Almost there…'], [100, 'Ready.']];
  const minTime = reduce ? 200 : 1700;
  const t0 = performance.now();
  let pageLoaded = document.readyState === 'complete', pct = 0, finished = false;
  addEventListener('load', () => { pageLoaded = true; measure(); frame(); });

  function startTyping() {
    const typed = $('#typed'), msg = standMode ? "Scroll down, I'll tag along" : 'Wait till I leave the chair';
    if (reduce) { typed.textContent = msg; return; }
    let n = 0;
    const tick = () => { typed.textContent = msg.slice(0, ++n); if (n < msg.length) setTimeout(tick, 70); };
    setTimeout(tick, 350);
  }
  function finishLoader() {
    if (finished) return; finished = true;
    loader.classList.add('done');
    root.classList.remove('loading');
    root.classList.add('intro');
    measure(); frame();
    startTyping();
    setTimeout(() => loader.remove(), 1400);
    setTimeout(() => root.classList.remove('intro'), 2500);
  }
  function loaderStep() {
    const el = performance.now() - t0;
    const target = pageLoaded && el > minTime ? 100 : Math.min(92, (el / minTime) * 92);
    pct = Math.min(target, pct + 1.6);
    lnum.textContent = Math.round(pct);
    lbar.style.transform = `scaleX(${pct / 100})`;
    loader.style.setProperty('--p', pct + '%');
    lstatus.textContent = [...STATUS].reverse().find(([at]) => pct >= at)[1];
    if (pct >= 100) return setTimeout(finishLoader, 250);
    requestAnimationFrame(loaderStep);
  }

  /* ---------- init ---------- */
  renderCards();
  measure(); frame();
  loaderStep();
  setTimeout(finishLoader, 8000); // safety net

  const clock = $('#clock');
  const tickClock = () => { clock.textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST'; };
  tickClock(); setInterval(tickClock, 30000);
})();
