/* Self Selection Lab+ — scenes, contact links, pinned scroll journey. */
(() => {
  'use strict';

  /* ---------- Contact settings (edit here) ---------- */
  const PHONE = '919193783939';                       // country code + number, digits only
  const MAPS  = 'https://share.google/rms6odnLJlnPsk5NQ';
  const MESSAGE = 'Hello, I would like to know more about the SSB Self Selection Lab+ course.';
  const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text || MESSAGE)}`;

  document.querySelectorAll('[data-wa]').forEach(a => { if (a.id !== 'bkGo') a.href = waLink(); });
  document.querySelectorAll('[data-call]').forEach(a => { a.href = `tel:+${PHONE}`; });
  document.querySelectorAll('[data-map]').forEach(a => { a.href = MAPS; });
  document.querySelectorAll('.fl').forEach(s => { s.hidden = !window.matchMedia('(max-width:680px)').matches; });

  /* Booking bar -> WhatsApp message with the visitor's details */
  const bkName = document.getElementById('bkName'), bkMode = document.getElementById('bkMode'),
        bkStage = document.getElementById('bkStage'), bkGo = document.getElementById('bkGo');
  function updateBooking() {
    if (!bkGo) return;
    const name = (bkName.value || '').trim() || 'an SSB aspirant';
    bkGo.href = waLink(`Hello, my name is ${name}. I want the ${bkMode.value.toLowerCase()} batch (${bkStage.value.toLowerCase()}). Please share batch dates and fees.`);
  }
  [bkName, bkMode, bkStage].forEach(el => el && el.addEventListener('input', updateBooking));
  updateBooking();

  const copyBtn = document.getElementById('copyNum');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('+919193783939'); copyBtn.textContent = 'Copied'; }
    catch (e) {
      const r = document.createRange(); r.selectNodeContents(document.getElementById('numText'));
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); copyBtn.textContent = 'Press copy now';
    }
    setTimeout(() => { copyBtn.textContent = 'Copy number'; }, 2000);
  });

  const year = document.getElementById('year'); if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Farmland scenes (drawn SVG, so every slot has a picture) ---------- */
  const PRESETS = {
    golden:{sky:['#1d3a31','#86a074','#f4d98f'],sun:[.66,52,66,'#fff0c0'],hills:['#3b5d3d','#2b4a33'],rows:['#5a8a3e','#47752f'],track:'#ecd58f',hx:.24,dark:false},
    wheat: {sky:['#2d4a43','#c9a867','#f7dfa3'],sun:[.34,40,72,'#fff4cf'],hills:['#6d7f3f','#566a30'],rows:['#d2b55d','#bd9d44'],track:'#f3e1a4',hx:.7,dark:false},
    mist:  {sky:['#6f8f87','#b8c9bd','#e8ecd8'],sun:[.7,70,52,'#f6f2da'],hills:['#648668','#4d7157'],rows:['#6f9a52','#5e8845'],track:'#d8e0c4',hx:.3,dark:false},
    noon:  {sky:['#3f7a86','#8cbcbc','#dbe9d3'],sun:[.22,130,40,'#ffffff'],hills:['#4f7f50','#3b6a43'],rows:['#78a44b','#68923f'],track:'#e6e2b4',hx:.78,dark:false},
    dawn:  {sky:['#274a4a','#a7b88c','#f7e4b3'],sun:[.5,24,60,'#fff3cc'],hills:['#4b7352','#385e44'],rows:['#4f8040','#417036'],track:'#efdca0',hx:.18,dark:false},
    dusk:  {sky:['#0f241d','#3f5b44','#c99c58'],sun:[.58,16,54,'#ffd98a'],hills:['#1f3a28','#162d20'],rows:['#2f5d31','#25502a'],track:'#8f7a45',hx:.76,dark:true}
  };
  let uid = 0;
  const rng = (seed) => { let s = (seed || 7) * 9301 + 49297; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

  function scene(name, seed) {
    const P = PRESETS[name] || PRESETS.golden, W = 1200, H = 800, hy = 440, vx = W * (0.38 + ((seed || 1) % 5) * 0.06), r = rng(seed), id = 's' + (++uid);
    const hill = (base, amp, f, p, fill, op) => {
      let d = `M0 ${hy + 2}`;
      for (let x = 0; x <= W; x += 30) d += ` L${x} ${(base - amp * (Math.sin(x * f + p) * .6 + Math.sin(x * f * 2.3 + p * 1.7) * .4)).toFixed(1)}`;
      return `<path d="${d} L${W} ${hy + 2} Z" fill="${fill}" opacity="${op}"/>`;
    };
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[0]}"/><stop offset=".55" stop-color="${P.sky[1]}"/><stop offset="1" stop-color="${P.sky[2]}"/></linearGradient>
      <radialGradient id="${id}b"><stop offset="0" stop-color="${P.sun[3]}" stop-opacity=".95"/><stop offset=".4" stop-color="${P.sun[3]}" stop-opacity=".25"/><stop offset="1" stop-color="${P.sun[3]}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[2]}" stop-opacity=".8"/><stop offset=".5" stop-color="${P.sky[2]}" stop-opacity=".12"/><stop offset="1" stop-color="#06120b" stop-opacity=".35"/></linearGradient></defs>
      <rect width="${W}" height="${hy + 4}" fill="url(#${id}a)"/>`;
    const sx = W * P.sun[0], sy = hy - P.sun[1];
    s += `<circle cx="${sx}" cy="${sy}" r="${P.sun[2] * 3.4}" fill="url(#${id}b)"/><circle cx="${sx}" cy="${sy}" r="${P.sun[2] * .55}" fill="${P.sun[3]}"/>`;
    s += hill(hy - 40, 38, .006, seed, P.hills[1], .55) + hill(hy - 10, 18, .011, seed * 2, P.hills[0], 1);
    // farmhouse on the horizon ("ghar")
    const hx = W * P.hx, body = P.dark ? '#2a3d2c' : '#efe3c0';
    s += `<g transform="translate(${hx} ${hy - 4})"><rect x="0" y="-26" width="50" height="26" fill="${body}"/><polygon points="-6,-26 25,-48 56,-26" fill="${P.dark ? '#162d20' : '#7d6130'}"/><rect x="10" y="-18" width="9" height="10" fill="#e3c36b"/><rect x="32" y="-18" width="9" height="10" fill="#e3c36b" opacity=".8"/></g>`;
    for (let k = 0; k < 13; k++) {
      const x = r() * W; if (Math.abs(x - hx - 25) < 70) continue; const z = 9 + r() * 20;
      s += `<rect x="${x - 1.5}" y="${hy - z * .5}" width="3" height="${z * .5}" fill="${P.hills[1]}"/><ellipse cx="${x}" cy="${hy - z * .75}" rx="${z * .55}" ry="${z * .8}" fill="${P.hills[1]}"/>`;
    }
    // furrowed field
    s += `<rect y="${hy}" width="${W}" height="${H - hy}" fill="${P.rows[1]}"/>`;
    const N = 70, step = 105;
    for (let i = -N / 2; i < N / 2; i += 2) {
      const x1 = vx + i * step, x2 = vx + (i + 1) * step;
      s += `<polygon points="${vx},${hy} ${x1},${H} ${x2},${H}" fill="${P.rows[0]}"/>`;
    }
    s += `<polygon points="${vx - 2},${hy} ${vx + 2},${hy} ${vx + 330},${H} ${vx + 40},${H}" fill="${P.track}" opacity=".5"/>`;
    s += `<rect y="${hy}" width="${W}" height="${H - hy}" fill="url(#${id}c)"/></svg>`;
    return s;
  }

  const photosOn = window.__PHOTOS !== false;
  document.querySelectorAll('[data-scene]').forEach(el => {
    el.insertAdjacentHTML('afterbegin', scene(el.dataset.scene, +el.dataset.seed || 1));
    const url = el.dataset.photo;
    if (photosOn && url) {
      const img = new Image(); img.alt = ''; img.decoding = 'async';
      img.onload = () => el.insertBefore(img, el.children[1] || null);
      img.onerror = () => {};
      img.src = url;
    }
  });

  /* ---------- Menu + FAQ ---------- */
  const menu = document.getElementById('menuBtn'), nav = document.getElementById('navLinks');
  if (menu && nav) {
    menu.addEventListener('click', () => { const o = nav.classList.toggle('show'); menu.setAttribute('aria-expanded', String(o)); });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('show'); menu.setAttribute('aria-expanded', 'false'); }));
  }
  document.querySelectorAll('.faq-q').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.closest('.faq-i'), open = !item.classList.contains('open');
    document.querySelectorAll('.faq-i').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
  }));

})();

/* ---------- Programmes carousel ---------- */
(() => {
  'use strict';
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  /* Programmes carousel: arrows, drag, progress */
  const car = document.getElementById('carousel');
  if (car) {
    const cards = [...car.children], fill = document.getElementById('carFill'), cnt = document.getElementById('carCount');
    const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : car.clientWidth * .8);
    const upd = () => {
      const max = Math.max(1, car.scrollWidth - car.clientWidth), p = clamp(car.scrollLeft / max);
      const vis = Math.min(1, car.clientWidth / car.scrollWidth);
      if (fill) fill.style.transform = `scaleX(${(vis + (1 - vis) * p).toFixed(3)})`;
      const idx = Math.min(cards.length, Math.round(car.scrollLeft / step()) + 1);
      if (cnt) cnt.innerHTML = `${String(idx).padStart(2, '0')} <i>/ ${String(cards.length).padStart(2, '0')}</i>`;
    };
    car.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    document.getElementById('carPrev')?.addEventListener('click', () => car.scrollBy({ left: -step(), behavior: 'smooth' }));
    document.getElementById('carNext')?.addEventListener('click', () => car.scrollBy({ left: step(), behavior: 'smooth' }));
    car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') car.scrollBy({ left: step(), behavior: 'smooth' }); if (e.key === 'ArrowLeft') car.scrollBy({ left: -step(), behavior: 'smooth' }); });
    let down = false, sx = 0, sl = 0, moved = 0;
    car.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('a,button')) return; down = true; moved = 0; sx = e.clientX; sl = car.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; moved = Math.max(moved, Math.abs(d)); if (moved > 5) car.classList.add('drag'); car.scrollLeft = sl - d; });
    addEventListener('pointerup', () => { if (!down) return; down = false; car.classList.remove('drag'); });
    addEventListener('resize', upd, { passive: true }); upd();
  }

  })();
