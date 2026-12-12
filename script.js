(() => {
  const $ = (s) => document.querySelector(s);
  const flyer = $('#flyer'), seated = $('#seated'), nav = $('.nav');
  const clouds = [...document.querySelectorAll('.sky .cloud')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Typewriter caption */
  const typed = $('#typed'), msg = 'Wait till I leave the chair';
  if (reduce) typed.textContent = msg;
  else {
    let i = 0;
    const tick = () => { typed.textContent = msg.slice(0, ++i); if (i < msg.length) setTimeout(tick, 70); };
    setTimeout(tick, 500);
  }

  /* Where the character is (in vw / vh) when each section reaches the top of the screen.
     x, y = centre of the character, r = rotation in degrees, s = scale, k = skateboard pose (0/1) */
  const stops = [
    { id: 'top',        x: 50, y: 64, r: 0,    s: 1.35, k: 0 },
    { id: 'about',      x: 80, y: 34, r: 24,   s: 1,    k: 0 },
    { id: 'work',       x: 92, y: 14, r: -22,  s: .9,   k: 0 },
    { id: 'experience', x: 64, y: 44, r: 150,  s: 1,    k: 0 },
    { id: 'contact',    x: 70, y: 56, r: 0,    s: 1.25, k: 1 },
  ];
  let tops = [];
  const measure = () => { tops = stops.map(s => document.getElementById(s.id).offsetTop); };

  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);

  function frame() {
    const y = scrollY, vw = innerWidth / 100, vh = innerHeight / 100;

    // character: interpolate between the two surrounding stops
    let i = tops.length - 2;
    for (let n = 0; n < tops.length - 1; n++) if (y < tops[n + 1]) { i = n; break; }
    const t = Math.min(1, Math.max(0, (y - tops[i]) / ((tops[i + 1] - tops[i]) || 1))), e = ease(t);
    const a = stops[i], b = stops[i + 1];
    const x = lerp(a.x, b.x, e) * vw, py = lerp(a.y, b.y, e) * vh;
    // gentle bob so it feels like it is floating
    const bob = reduce ? 0 : Math.sin(y / 140) * 6;
    flyer.style.transform = `translate(${x}px,${py + bob}px) translate(-50%,-50%) rotate(${lerp(a.r, b.r, e)}deg) scale(${lerp(a.s, b.s, e)})`;
    flyer.classList.toggle('skate', lerp(a.k, b.k, e) > .5);

    // hero hand-off: the seated person leaves, the flyer takes over
    const left = Math.min(1, y / (innerHeight * .18));
    flyer.style.opacity = left;
    seated.style.opacity = 1 - left;

    // sky parallax
    clouds.forEach((c, n) => c.style.setProperty('--py', `${-y * (.05 + n * .035)}px`));

    // nav colour over the night section
    nav.classList.toggle('dark', y + 60 > tops[tops.length - 1] + innerHeight * .15);
  }

  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measure(); frame(); });
  addEventListener('load', () => { measure(); frame(); });
  measure(); frame();

  /* Local time in India for the footer */
  const clock = $('#clock');
  const tickClock = () => {
    clock.textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST';
  };
  tickClock(); setInterval(tickClock, 30000);
})();
