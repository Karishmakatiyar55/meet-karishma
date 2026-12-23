{
const $ = id => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), canHover = matchMedia('(hover: hover)');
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
$('strips').innerHTML = [['flam', 'Flam', 'Now', 'jiohotstar', 'Prototypes clients can use, agents that talk, decks that run.', '68% 50%'], ['amazon', 'Amazon', '2024', 'basket', 'Smart Basket: one search becomes the whole outfit.', '50% 50%'], ['tyroo', 'Tyroo', '2021', 'l-sbi', 'AR lenses for Zepto, Google Pixel, SBI, Myntra and more.', '35% 60%'], ['wins', 'Snapchat wins', '2022', 'neon', 'From third place to first in a year.', '50% 30%'], ['craft', 'Craft', '2016', 'car', '3D, painting and film. Where the eye was trained.', '60% 50%']]
  .map(([id, t, y, src, d, at], i) => `<li class="${i ? '' : 'on'}"><a href="#${id}"><img src="w/${src}.webp" alt="" style="--at:${at}"><span class="n">${y}</span><div class="t"><h3>${t}</h3><p><span>${d}</span></p></div></a></li>`).join('');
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
const card = (c, i) => `<button type="button" class="card" data-i="${i}" aria-label="${c[0]}, ${c[2]}. Open"><img src="w/${c[1]}.webp" alt="" loading="lazy" style="--at:${c[5]}"><i class="plus"></i><div class="cap"><b>${c[0]}</b><em>${c[2]}</em><span><small>${c[3][0]}</small></span></div></button>`;
all('.tabs').forEach(box => {
  const key = box.dataset.set, set = SETS[key], names = Object.keys(set);
  box.innerHTML = `<div role="tablist" aria-label="Kinds of work">${names.map((n, i) => `<button type="button" role="tab" id="${key}${i}" aria-controls="${key}p" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${n}</button>`).join('')}</div><div role="tabpanel" id="${key}p"></div>`;
  const tabs = all('[role=tab]', box), panel = box.lastElementChild;
  function choose(i) { const list = set[names[i]]; tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; }); panel.setAttribute('aria-labelledby', key + i);
    panel.innerHTML = list[0].length === 2 ? `<div class="says">${list.map(([a, b]) => `<div><b>${a}</b><p>${b}</p></div>`).join('')}</div>` : `<div class="row ${list.length > 8 ? 'wall' : ''}">${list.map(card).join('')}</div>`;
    if (!calm.matches) panel.animate([{ opacity: 0, filter: 'blur(16px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 450, easing: 'ease-out' });
    panel.onclick = e => { const b = e.target.closest('.card'); if (b) reveal(list, +b.dataset.i); }; }
  tabs.forEach((t, i) => { t.onclick = () => choose(i); t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const j = (i + d + tabs.length) % tabs.length; choose(j); tabs[j].focus(); } }; });
  choose(0);
});

// One piece, large.
const box = $('open'), KEYED = ['kiosk', 'riya']; let now = [], at = 0;
function paint() { const [t, src, y, pts, href] = now[at]; $('ot').textContent = t; $('oy').textContent = y; const im = $('oi').firstChild; im.src = `w/${src}.webp`; im.alt = `${t}, ${y}`; $('ob').innerHTML = pts.map(p => `<li>${p}</li>`).join('');
  $('ol').hidden = !href; if (href) { $('ol').href = href; $('ol').textContent = /linkedin/.test(href) ? 'See the post' : /youtube/.test(href) ? 'Watch the film' : 'Open it live'; } $('ox').hidden = !KEYED.includes(src);
  if (!calm.matches) im.animate([{ filter: 'blur(20px)', opacity: .3 }, { filter: 'blur(0)', opacity: 1 }], { duration: 420, easing: 'ease-out' }); }
function reveal(list, i) { now = list; at = i; paint(); box.showModal(); }
const step = d => { at = (at + d + now.length) % now.length; paint(); };
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('shut').onclick = () => box.close();
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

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

// Wins: the list drives the picture.
const list = $('list'), peek = $('peek'), winCards = WINS.map(([t, src, org, y, pts, href]) => [`${t}: ${org}`, src, y, pts, href]);
list.innerHTML = WINS.map(([t, src, org, y], i) => `<li><button type="button" data-i="${i}"><img src="w/${src}.webp" alt="" loading="lazy"><span>${y}</span><b>${t}</b><em>${org}</em></button></li>`).join('');
let shown = -1, wait = 0;
function look(i) { if (i === shown) return; shown = i; all('button', list).forEach((b, j) => b.classList.toggle('on', i === j)); peek.classList.add('go'); clearTimeout(wait); wait = setTimeout(() => { const im = peek.firstElementChild; im.src = `w/${WINS[i][1]}.webp`; im.alt = WINS[i][2]; im.decode().catch(() => {}).then(() => peek.classList.remove('go')); }, calm.matches ? 0 : 160); }
for (const ev of ['pointerover', 'focusin']) list.addEventListener(ev, e => { const b = e.target.closest('button'); if (b) look(+b.dataset.i); });
list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) reveal(winCards, +b.dataset.i); });
look(0);
}
