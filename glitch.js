// Sayfa başlığında rastgele aralıklarla, rastgele yerlerden kırılan glitch.
// Başlığın iki kopyası (aria-hidden) üstüne bindirilir; her karede asıl başlıktan
// iki yatay dilim kesilir ve kopyalarda aynı dilimler yana kaymış gösterilir.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heads = [...document.querySelectorAll('.kit-sheet .kit-head h1')];
  if (!heads.length) return;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const GHOSTS = 7;

  const setup = (h) => {
    h._ghosts?.forEach((g) => g.remove());
    const parent = h.parentElement;
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    h._ghosts = Array.from({ length: GHOSTS }, () => {
      const g = h.cloneNode(true);
      g.removeAttribute('id');
      g.setAttribute('aria-hidden', 'true');
      g.classList.add('kit-ghost');
      h.after(g);
      return g;
    });
  };

  const place = (h) => h._ghosts.forEach((g) => {
    g.style.top = `${h.offsetTop}px`;
    g.style.left = `${h.offsetLeft}px`;
    g.style.width = `${h.offsetWidth}px`;
  });

  // Referans: ince, çok sayıda yatay dilim; her biri yana kayar ve kırmızı iz bırakır.
  const frame = (h) => {
    const count = Math.round(rnd(3, GHOSTS));
    const bands = [];
    let y = rnd(0, 12);
    while (bands.length < count && y < 94) {
      const b = Math.min(100, y + rnd(2, 8));
      bands.push([y, b]);
      y = b + rnd(2, 16);
    }
    const pts = ['0 0', '100% 0'];
    bands.forEach(([t, b]) => pts.push(`100% ${t}%`, `0 ${t}%`, `0 ${b}%`, `100% ${b}%`));
    pts.push('100% 100%', '0 100%');
    h.style.clipPath = `polygon(${pts.join(',')})`;
    h._ghosts.forEach((g, i) => {
      const band = bands[i];
      if (!band) { g.style.visibility = 'hidden'; return; }
      const [t, b] = band;
      const dir = Math.random() < .5 ? -1 : 1;
      const dx = dir * rnd(.02, .16);
      const s = rnd(.015, .035);
      // kayma yönünün tersine uzayan iz (smear)
      const trail = [1, 2, 3].map((k) => `${(-dir * s * k * 1.6).toFixed(3)}em 0 ${['#dc4742e6', '#dc474299', '#dc474240'][k - 1]}`);
      g.style.clipPath = `inset(${t}% 0 ${100 - b}% 0)`;
      g.style.transform = `translateX(${dx.toFixed(3)}em)`;
      g.style.textShadow = [`${(dir * s).toFixed(3)}em 0 #e2ddd6aa`, ...trail].join(',');
      g.style.visibility = 'visible';
    });
  };
  const clear = (h) => {
    h.style.clipPath = '';
    h._ghosts.forEach((g) => { g.style.visibility = 'hidden'; });
  };

  const burst = (h) => {
    place(h);
    const frames = Math.round(rnd(2, 5));
    let t = 0;
    for (let i = 0; i < frames; i++) {
      setTimeout(() => frame(h), t);
      t += rnd(40, 95);
    }
    setTimeout(() => clear(h), t);
    setTimeout(() => burst(h), t + rnd(1200, 3800));
  };

  heads.forEach((h) => setup(h));
  document.addEventListener('rebel:lang', () => heads.forEach((h) => { setup(h); clear(h); }));
  heads.forEach((h) => setTimeout(() => burst(h), rnd(800, 2000)));
  window.rebelGlitch = { frame: () => heads.forEach((h) => { place(h); frame(h); }) };
})();
