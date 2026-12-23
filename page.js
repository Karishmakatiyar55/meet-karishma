{
const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), canHover = matchMedia('(hover: hover)');
const img = (n, x = '') => `<img src="${src(n)}" onerror="this.onerror=null;this.src='w/${n}.webp'" ${x}>`;
const pic = ink($('ink'), 'karishma.webp');

// Letters that smear and sharpen.
const smear = [[1, .8, .45, .1, 0, 0, 0, 0], [0, 0, 0, .1, .4, .75, 1]], h1 = $('hero').querySelector('h1');
h1.innerHTML = ['KARISHMA', 'KATIYAR'].map((w, r) => `<span aria-hidden="true">${[...w].map((c, i) => `<i data-s="${smear[r][i]}" style="--s:${smear[r][i]}">${c}</i>`).join('')}</span>`).join('');
const letters = all('i', h1);
$('hero').addEventListener('pointermove', e => letters.forEach(l => { const r = l.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / (r.height * 1.6); l.style.setProperty('--s', d < 1 ? l.dataset.s * d : l.dataset.s); }));
const sharpen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { rootMargin: '0px 0px -12% 0px' });
all('.big').forEach(h => { const w = h.textContent, n = w.length; h.setAttribute('aria-label', w); h.innerHTML = [...w].map((c, i) => `<i aria-hidden="true" style="--r:${Math.max(0, (i - n + 2.4) * .42).toFixed(2)};transition-delay:${i * 60}ms">${c}</i>`).join(''); sharpen.observe(h); });

// Brands: the portrait gives way to the logo.
const logo = (b, alt) => b[1] ? `<img src="logos/${b[1]}" alt="${alt}">` : '', row = $('brands'), show = $('show'); let held = null;
row.innerHTML = BRANDS.map((b, i) => `<button type="button" data-i="${i}" aria-label="${b[0]}">${logo(b, '') || b[0]}</button>`).join('');
function pick(b) {
  row.classList.toggle('busy', !!b); all('button', row).forEach(x => x.classList.toggle('on', x === b)); show.classList.toggle('on', !!b); pic.show = b ? 0 : 1;
  if (b) { const d = BRANDS[b.dataset.i]; show.innerHTML = (logo(d, d[0]) || `<b>${d[0]}</b>`) + `<p>${d[2]}<br><em>${d[3]}</em></p>`; }
}
row.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse') pick(b); });
row.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') pick(held); });
row.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) pick(e.target); });
row.addEventListener('focusout', () => { held = null; pick(null); });
row.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { held = held === b ? null : b; pick(held); } });

// A glimpse of every stop.
$('strips').innerHTML = [['flam', 'Flam', 'Now', 'journey-flam', 'AI you can see, speak to and reach for.'], ['amazon', 'Amazon', '2024', 'journey-amazon', 'Smart Basket: one search becomes the whole outfit.'], ['tyroo', 'Tyroo', '2021', 'journey-lens', 'The face as a canvas. AR lenses for Google Pixel, SBI, Myntra and more.'], ['wins', 'Snapchat wins', '2022', 'journey-wins', 'From third place to first in a year.'], ['craft', 'Craft', '2016', 'journey-craft', 'Geometry first, then the brush. 3D, painting and film.']]
  .map(([id, t, y, s, d], i) => `<li class="${i ? '' : 'on'}"><a href="#${id}">${img(s, 'alt=""')}<span class="n">${y}</span><div class="t"><h3>${t}</h3><p><span>${d}</span></p></div></a></li>`).join('');
const openStrip = e => { const li = e.target.closest('li'); if (li) all('li', $('strips')).forEach(l => l.classList.toggle('on', l === li)); };
$('strips').addEventListener('pointerover', e => { if (e.pointerType === 'mouse') openStrip(e); }); $('strips').addEventListener('focusin', openStrip);

// Career map.
const stops = all('#map a'), rooms = all('.chapter'); let due = 0;
function place() { due = 0; const a = rooms[0].offsetTop, z = rooms.at(-1), end = z.offsetTop + z.offsetHeight - innerHeight, y = scrollY + 80; let k = -1; rooms.forEach((r, i) => { if (y >= r.offsetTop - innerHeight * .3) k = i; });
  $('fill').style.scale = `${k < 0 ? 0 : Math.min(1, (k + Math.min(1, Math.max(0, (y - rooms[k].offsetTop) / rooms[k].offsetHeight))) / rooms.length + .02)} 1`;
  stops.forEach((s, i) => { s.classList.toggle('on', i === k); i === k ? s.setAttribute('aria-current', 'true') : s.removeAttribute('aria-current'); }); }
addEventListener('scroll', () => { due ||= requestAnimationFrame(place); }, { passive: true }); addEventListener('resize', place); place();

// Tabs of cards.
const SETS = { FLAM, TYROO, CRAFT };
const verb = v => !v.length || !v[0][1] ? 'Take a closer look' : v[0][0] === 'still' ? 'See every picture' : /Video|Film/.test(v[0][1]) || /embed/.test(v[0][2]) ? 'Play it here' : ['deck', 'wide'].includes(v[0][0]) ? 'Open it here' : 'Try it here';
const isTube = c => /youtube/.test(c[6] || '');
const built = c => c[4].length > 1 && c[4][0][0] === 'still' ? c[4].slice(1).map(v => `<img class="cut" src="${v[2]}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`).join('') + `<span class="cuts">${c[4].map((v, k) => `<span class="${k ? '' : 'on'}" data-k="${k}"><i></i>${v[1]}</span>`).join('')}</span>` : '';
const card = (c, i) => { const held = c[4].length && c[4][0][0] === 'phone' && !ORIGINAL[c[1]] && !FILMS[c[1]] ? c[4][0][0] : '', at = `alt="" loading="lazy" style="--at:${c[5]}"`;
  return `<button type="button" class="card ${held && 'held'} ${c[4].length ? 'plays' : ''} ${isTube(c) ? 'film' : ''} ${c[7] || ''}" data-i="${i}" aria-label="${c[0]}, ${c[2]}. ${verb(c[4])}">${held ? `<span class="glow">${img(c[1], at)}</span><span class="mini ${held}">${img(c[1], at)}</span>` : img(c[1], at)}${built(c)}<i class="plus"></i><div class="cap"><b>${c[0]}</b><em>${c[2]}</em><span><small>${c[3][0]}<u>${verb(c[4])}</u></small></span></div></button>`; };
const halves = h => h.length > 8 && h.length < 13 ? [h.slice(0, h.length / 2), h.slice(h.length / 2)].map(x => `<div class="line">${x.join('')}</div>`).join('') : h.join('');
all('.tabs').forEach(box => {
  const key = box.dataset.set, set = SETS[key], names = Object.keys(set);
  box.innerHTML = `<div role="tablist" aria-label="Kinds of work">${names.map((n, i) => `<button type="button" role="tab" id="${key}${i}" aria-controls="${key}p" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${n}</button>`).join('')}</div><div role="tabpanel" id="${key}p"></div>`;
  const tabs = all('[role=tab]', box), panel = box.lastElementChild;
  function choose(i) { const list = set[names[i]]; tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; }); panel.setAttribute('aria-labelledby', key + i);
    panel.innerHTML = `<div class="row ${list.length === 1 ? 'solo' : list.some(c => c[4][0]?.[0] === 'still') ? 'duo' : list.length > 8 ? 'wall' : list[0][4][0]?.[0] === 'wide' ? 'land' : ''}">${halves(list.map(card))}</div>${list.filter(c => c[6]).map(c => `<a class="live" href="${c[6].replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${isTube(c) ? `${c[0]} on YouTube` : `Talk to ${c[0].split(',')[0].replace(/^The/, 'the')}`}</a>`).join('')}`;
    if (!calm.matches) panel.animate([{ opacity: 0, filter: 'blur(16px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 450, easing: 'ease-out' });
    panel.onclick = e => { const b = e.target.closest('.card'), k = e.target.closest('.cuts > span'); if (k) cut(b, +k.dataset.k); else if (b) reveal(list, +b.dataset.i); }; }
  tabs.forEach((t, i) => { t.onclick = () => choose(i); t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const j = (i + d + tabs.length) % tabs.length; choose(j); tabs[j].focus(); } }; });
  choose(0);
});

// Breakups: hovering a 3D piece plays through its stages, and each stage has its own label to choose.
const cut = (b, k) => { all('.cuts > span', b).forEach((x, i) => x.classList.toggle('on', i === k)); all('.cut', b).forEach((x, i) => x.classList.toggle('on', i === k - 1)); };
all('.tabs').forEach(box => { let timer = 0, live = null;
  const stop = () => { clearInterval(timer); if (live) { live.classList.remove('playing'); cut(live, 0); } live = null; };
  box.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('.card'), k = e.target.closest('.cuts > span');
    if (b !== live) { stop(); if (b?.querySelector('.cuts')) { live = b; let i = 0; const n = all('.cut', b).length + 1; all('.cut', b).forEach(x => { x.loading = 'eager'; });
      if (!calm.matches) { b.classList.add('playing'); timer = setInterval(() => { if (!b.isConnected || $('open').open) return; i = all('.cuts > span', b).findIndex(x => x.classList.contains('on')); cut(b, (i + 1) % n); }, 1700); } } }
    if (k && live) { clearInterval(timer); live.classList.remove('playing'); cut(live, +k.dataset.k); } });
  box.addEventListener('pointerleave', stop); });

// The technology: a carousel that moves by itself, and waits when someone is exploring it.
{
  const ring = $('tech'), told = $('told'), nav = $('labnav'), hold = $('hold'), n = TECH.length, TURN = 5500;
  ring.innerHTML = TECH.map(([t, f, s], i) => `<li data-i="${i}">${img(s, 'alt="" draggable="false"')}<div><span>${f}</span><h4>${t}</h4></div></li>`).join('');
  told.innerHTML = TECH.map(([, , , d, mine, go], i) => `<li><p>${d}</p><p>${mine}</p>${go ? `<button type="button" data-i="${i}">${go[0]}</button>` : ''}</li>`).join('');
  nav.innerHTML = TECH.map(([, f]) => `<button type="button" aria-label="${f}"><i></i>${f.split(',')[0]}</button>`).join('');
  const cards = all('li', ring), notes = all('li', told), dots = all('button', nav), wrap = d => ((d + n / 2) % n + n) % n - n / 2;
  let goal = 0, pos = 0, on = -1, spent = 0, last = 0, frame = 0, seen = false, over = false, keyed = false, paused = calm.matches, grab = null;
  function lay() { const w = cards[0].offsetWidth; cards.forEach((c, i) => { const d = wrap(i - pos), a = Math.abs(d), s = Math.sign(d), near = Math.min(a, 1);
      c.style.transform = `translateX(${s * w * (near * .8 + Math.max(0, a - 1) * .52)}px) translateZ(${-near * 170 - Math.max(0, a - 1) * 150}px) rotateY(${-s * near * 38}deg)`;
      c.style.zIndex = 10 - Math.round(a * 2); c.style.opacity = Math.max(0, Math.min(1, 2.9 - a)); c.style.filter = a < .02 ? 'none' : `blur(${Math.min(5, a * 2.4)}px) brightness(${1 - near * .42}) grayscale(${near})`; c.style.setProperty('--o', Math.max(0, 1 - a * 1.6)); }); }
  function mark() { const k = ((Math.round(goal) % n) + n) % n; if (k === on) return; on = k; spent = 0; [cards, notes, dots].forEach(set => set.forEach((x, i) => x.classList.toggle('on', i === k))); dots.forEach((b, i) => { b.setAttribute('aria-current', i === k); b.firstChild.style.scale = '0 1'; }); }
  function tick(t) { frame = 0; const dt = Math.min(60, t - last); last = t;
    if (!grab && pos !== goal) { pos += (goal - pos) * (calm.matches ? 1 : 1 - Math.exp(-dt / 150)); if (Math.abs(goal - pos) < .001) pos = goal; lay(); }
    const running = seen && !paused && !over && !keyed && !grab && !$('open').open;
    if (running) { spent += dt; dots[on].firstChild.style.scale = `${Math.min(1, spent / TURN)} 1`; if (spent >= TURN) { goal++; mark(); } }
    if (seen || pos !== goal) wake(); }
  function wake() { frame ||= requestAnimationFrame(tick); }
  const turn = i => { goal += wrap(i - goal); mark(); spent = 0; wake(); };
  const say = () => { hold.textContent = paused ? 'Play' : 'Pause'; told.setAttribute('aria-live', paused ? 'polite' : 'off'); };
  hold.onclick = () => { paused = !paused; say(); wake(); };
  dots.forEach((b, i) => { b.onclick = () => turn(i); b.onpointerenter = e => { if (e.pointerType === 'mouse') turn(i); }; });
  const lab = $('lab'); all('#tech,#told,#labnav').forEach(z => { z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; }); z.addEventListener('pointerleave', () => { over = false; }); });
  lab.addEventListener('focusin', e => { keyed = e.target !== hold && e.target.matches(':focus-visible'); }); lab.addEventListener('focusout', () => { keyed = false; });
  lab.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && nav.contains(e.target)) { turn(on + d); dots[on].focus(); } });
  const open = i => { const go = TECH[i][5]; if (go) reveal(Object.values(FLAM)[go[1]], go[2]); };
  told.onclick = e => { const b = e.target.closest('button'); if (b) open(+b.dataset.i); };
  ring.addEventListener('pointerdown', e => { if (e.button) return; grab = { x: e.clientX, from: pos, far: 0 }; ring.setPointerCapture(e.pointerId); });
  ring.addEventListener('pointermove', e => { if (grab) { const d = e.clientX - grab.x; grab.far = Math.max(grab.far, Math.abs(d)); pos = grab.from - d / (cards[0].offsetWidth * .8); ring.classList.toggle('drag', grab.far > 6); lay(); }
    else if (e.pointerType === 'mouse' && !calm.matches) { const r = ring.getBoundingClientRect(); ring.style.setProperty('--px', `${((e.clientX - r.left) / r.width - .5) * -22}px`); ring.style.setProperty('--py', `${((e.clientY - r.top) / r.height - .5) * -12}px`); } });
  ring.addEventListener('pointerup', e => { if (!grab) return; const g = grab, d = e.clientX - g.x; grab = null; ring.classList.remove('drag');
    if (g.far > 6) { const jump = Math.round(pos - g.from); goal = Math.round(g.from) + (jump || (Math.abs(d) > 40 ? -Math.sign(d) : 0)); mark(); spent = 0; }
    else { const c = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest('#tech li')).find(Boolean); if (c) { +c.dataset.i === on ? open(on) : turn(+c.dataset.i); } }
    wake(); });
  ring.addEventListener('pointercancel', () => { grab = null; ring.classList.remove('drag'); wake(); });
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) wake(); }, { threshold: .25 }).observe(ring); new ResizeObserver(lay).observe(ring);
  cards.forEach((c, i) => c.classList.toggle('opens', !!TECH[i][5])); mark(); lay(); say();
}

// The viewer: every piece runs inside a frame of its own shape.
const box = $('open'), stage = $('stage'), dev = $('dev'), screen = $('screen'), SIZE = { phone: [390, 844, 13], desk: [1440, 900, 22], deck: [1600, 900, 18], wide: [1440, 900, 18], post: [504, 860, 0], still: [0, 0, 0] };
let now = [], at = 0, view = 0, kind = 'still', slow = 0;
function fit() { if (kind === 'still') { dev.style.cssText = ''; return; } const [w, h, b] = SIZE[kind], W = w + b * 2, H = h + b * 2, base = kind === 'desk' ? 40 : 0, full = document.fullscreenElement === stage, pad = full ? 0 : Math.min(90, stage.clientWidth * .09), k = Math.min((stage.clientWidth - pad) / W, (stage.clientHeight - pad) / (H + base), kind === 'post' ? 1 : 1.25);
  dev.style.cssText = `width:${W}px;height:${H}px;border-width:${b}px;transform:translate(-50%,-50%) translateY(${-base * k / 2}px) scale(${k})`; }
new ResizeObserver(fit).observe(stage);
function mount() { clearTimeout(slow); const c = now[at], v = c[4][view]; kind = v ? v[0] : 'still'; dev.className = kind; stage.classList.remove('ready', 'slow'); $('backdrop').innerHTML = img(c[1], 'alt=""'); screen.innerHTML = '';
  const url = v && v[2], done = () => { clearTimeout(slow); stage.classList.add('ready'); };
  if (!url) { screen.innerHTML = img(c[1], `alt="${c[0]}, ${c[2]}"`); done(); }
  else if (/\.(webp|png|jpe?g)$/.test(url)) { screen.innerHTML = `<img src="${url}" alt="${c[0]}, ${c[2]}">`; done(); }
  else if (/\.mp4$/.test(url)) { screen.innerHTML = `<video src="${url}" controls autoplay muted playsinline aria-label="${c[0]}"></video>`; done(); }
  else { const f = document.createElement('iframe'); f.title = `${c[0]}, ${c[2]}`; f.allow = 'autoplay; accelerometer; gyroscope; fullscreen; microphone; camera; encrypted-media; picture-in-picture; clipboard-write'; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-modals allow-presentation allow-popups allow-popups-to-escape-sandbox'); f.onload = () => setTimeout(() => f.isConnected && done(), 350); f.src = url; screen.append(f); $('away').href = url; slow = setTimeout(() => stage.classList.add('slow'), 12000); }
  all('button', $('views')).forEach((b, i) => b.setAttribute('aria-pressed', i === view)); $('grow').hidden = !stage.requestFullscreen || !url; $('ox').hidden = !(v && !v[1]); $('live').hidden = !c[6]; if (c[6]) { $('live').href = c[6]; $('live').textContent = isTube(c) ? 'Watch on YouTube' : 'Open it live in a new tab'; } fit(); }
function paint() { const [t, , y, pts, views] = now[at]; view = 0; $('od').scrollTop = 0; $('ot').textContent = t; $('oy').textContent = y; $('ob').innerHTML = pts.map(p => `<li>${p}</li>`).join('');
  $('views').innerHTML = views.length > 1 ? views.map(([, l], i) => `<button type="button" data-i="${i}">${l}</button>`).join('') : ''; $('open').querySelector('.pn').hidden = now.length < 2; mount(); }
function reveal(list, i) { now = list; at = i; box.showModal(); paint(); }
const step = d => { at = (at + d + now.length) % now.length; paint(); };
$('views').onclick = e => { const b = e.target.closest('button'); if (b) { view = +b.dataset.i; mount(); } };
$('grow').onclick = () => stage.requestFullscreen().catch(() => {}); document.addEventListener('fullscreenchange', fit);
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('shut').onclick = () => box.close();
box.addEventListener('close', () => { if (box.open) return; clearTimeout(slow); screen.innerHTML = ''; });
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => { if (now.length < 2 || e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

// Smart Basket in three moments.
const STEPS = [['ask', 'The shopper', 'Zoya searches for black jeggings and adds a pair.'], ['style', 'The styling', 'The assistant builds looks around them, from creator videos or generated ones.'], ['buy', 'The basket', 'Every piece is ticked and priced. One tap buys the lot.']], clip = $('clip'); let on = -1, near = false;
$('steps').innerHTML = STEPS.map(([, t, d]) => `<button type="button"><i></i><b>${t}</b><span><small>${d}</small></span></button>`).join('');
const sb = all('#steps button');
function run(i) { if (i === on) return; on = i; sb.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-pressed', i === j); b.firstChild.style.scale = '0 1'; }); clip.src = `clips/${STEPS[i][0]}.mp4`; if (near && !calm.matches) clip.play().catch(() => {}); }
sb.forEach((b, i) => { b.onclick = () => { run(i); clip.play().catch(() => {}); }; b.onpointerenter = e => { if (e.pointerType === 'mouse') run(i); }; });
clip.ontimeupdate = () => { if (clip.duration) sb[on].firstChild.style.scale = `${clip.currentTime / clip.duration} 1`; };
clip.onended = () => { if (!calm.matches) run((on + 1) % 3); };
if (calm.matches) clip.controls = true;
new IntersectionObserver(e => { near = e.at(-1).isIntersecting; if (near && !calm.matches) clip.play().catch(() => {}); else clip.pause(); }, { threshold: .3 }).observe(clip);
run(0);
$('whole').onclick = () => { clip.pause(); reveal([['Smart Basket', 'basket', 'Amazon, Art Director', ['The full walkthrough, from the first search to the last tap', 'What the shopper does, what the AI suggests, what lands in the basket'], [['deck', 'Film', 'clips/full.mp4']]]], 0); };

// Wins: the list drives the picture.
const list = $('list'), peek = $('peek'), winCards = WINS.map(([t, s, org, y, pts, views]) => [`${t}: ${org}`, s, y, pts, views]);
list.innerHTML = WINS.map(([t, s, org, y], i) => `<li><button type="button" data-i="${i}">${img(s, 'alt="" loading="lazy"')}<span>${y}</span><b>${t}</b><em>${org}</em></button></li>`).join('');
let shown = -1, wait = 0;
function look(i) { if (i === shown) return; shown = i; all('button', list).forEach((b, j) => b.classList.toggle('on', i === j)); peek.classList.add('go'); clearTimeout(wait); wait = setTimeout(() => { const im = peek.firstElementChild; const n = WINS[i][1]; im.onerror = () => { im.onerror = null; im.src = `w/${n}.webp`; }; im.src = src(n); im.alt = WINS[i][2]; im.decode().catch(() => {}).then(() => peek.classList.remove('go')); }, calm.matches ? 0 : 160); }
for (const ev of ['pointerover', 'focusin']) list.addEventListener(ev, e => { const b = e.target.closest('button'); if (b) look(+b.dataset.i); });
list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) reveal(winCards, +b.dataset.i); });
look(0); peek.onclick = () => reveal(winCards, shown);
}
