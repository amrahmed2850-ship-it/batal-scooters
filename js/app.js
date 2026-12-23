import { stockOf, monthly, num, motor, rangeOf, searchText, matches, FUEL, priceWord, NOPRICE, byPrice } from './data.js';
import { PHOTOS, pic } from './photos.js';
const $ = id => document.getElementById(id), S = window.SHOP, root = document.body.dataset.root, own = document.body.dataset.id, list = stockOf(S).map(s => ({ ...s, colors: PHOTOS[s.id] }));
const egp = n => n ? `${num(n)} <small>جنيه</small>` : NOPRICE, big = v => `${root}photos/h/${v}.webp`, tiny = v => `${root}photos/r/${v}.webp`, small = v => `${root}photos/t/${v}.webp`, href = s => `${root}scooters/${s.slug}/`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ASK = 'اسأل المعرض';
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const press = (box, on) => [...box.children].forEach(b => b.setAttribute('aria-pressed', b === on));

// ---------- واتساب ----------
const send = text => { if (S.whatsapp) return open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); $('msg').textContent = text; $('dlg').showModal(); };
const link = s => S.demo ? '' : `\n${new URL(href(s), location.href)}`;
$('hello').onclick = () => send(`السلام عليكم، شفت موقع ${S.name} وعايز أستفسر.`);
// في صفحة السكوتر، واتساب الشريط السفلي بيبعت اسم الموديل واللون
$('hello2').onclick = () => $(own ? 'ask' : 'hello').click();
// على الموبايل خانة البحث مستخبية ورا زرار العدسة
const look = on => { document.querySelector('header').classList.toggle('open', on); $('look').setAttribute('aria-expanded', on); if (on) $('q').focus(); };
$('look').onclick = () => look(!document.querySelector('header').classList.contains('open'));
$('seek').onclick = () => { scrollTo({ top: 0, behavior: 'instant' }); look(true); };

// ---------- الانتقال بين الصفحات: مشهد كرتون بيفتح من مكان الضغطة، وبيقفل على السكوتر لما الصفحة الجديدة تجهز (::view-transition في style.css) ----------
const strip = (cls, id) => `<g class="${cls}">${[-800, -600, -400, -200, 0, 200, 400, 600, 800, 1000].map(x => `<use href="#${id}" x="${x}"/>`).join('')}</g>`;
const toon = () => `<svg viewBox="0 0 400 300" aria-hidden="true"><defs>
<g id="far"><path d="M0 214q50-70 100 0zM90 214q56-104 116 0z" fill="#7ed3a2"/><g fill="#fff"><circle cx="40" cy="58" r="15"/><circle cx="60" cy="48" r="20"/><circle cx="82" cy="58" r="15"/><rect x="38" y="56" width="46" height="17" rx="8"/></g></g>
<g id="town" class="ink"><path d="M10 214v-54h48v54z" fill="#ffd45e"/><path d="M2 162l32-32 32 32z" fill="#ff6b5e"/><path d="M26 214v-26h16v26z" fill="#6b4a9c"/><path d="M92 214v-24" /><circle cx="92" cy="172" r="21" fill="#4fbf63"/><path d="M126 214v-78h40v78z" fill="#ff9ec4"/><path d="M136 150h20v16h-20zM136 178h20v16h-20z" fill="#fff"/><path d="M186 214v-14"/><circle cx="186" cy="192" r="13" fill="#7fd257"/></g>
<g id="lane"><path d="M20 268h60M120 268h60" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g></defs>
<g class="sun"><path d="M330 8v104M278 60h104M293 23l74 74M367 23l-74 74" stroke="#ffc83d" stroke-width="11" stroke-linecap="round"/><circle cx="330" cy="60" r="31" fill="#ffe066"/></g><g class="face"><circle cx="321" cy="56" r="4"/><circle cx="339" cy="56" r="4"/><path d="M319 67q11 11 22 0"/></g>
${strip('far', 'far')}${strip('town', 'town')}<path d="M-800 214h2000v90h-2000z" fill="#8bd450"/><path d="M-800 234h2000v52h-2000z" fill="#5a4f78"/>${strip('lane', 'lane')}
<g class="puff"><circle cx="300" cy="232" r="9"/><circle cx="300" cy="232" r="9"/><circle cx="300" cy="232" r="9"/></g>
<g class="toy ink"><path class="scarf" d="M250 122q26-12 48 2q-12 4-14 12q-18-6-34 0z" fill="#ff5a5a"/>
<path d="M212 176q-6-50 26-52q34 2 32 52z" fill="#3f8cff"/><circle cx="234" cy="94" r="27" fill="#ffd9b8"/><path d="M203 90a31 31 0 0 1 62 6l-20 2q-6-10-42-8z" fill="#ff5a5a"/><path class="thin" d="M212 106q7 8 15 2"/><circle class="dot" cx="214" cy="97" r="3.6"/><circle class="dot" cx="227" cy="97" r="3.6"/>
<path d="M168 134l-8-30 22-6"/><path d="M160 228C148 190 154 152 162 132l20-2c4 32 4 58 14 72h22c4-26 18-34 44-32c24 2 30 26 24 52l-8 6h-56l-46 2z" fill="#ff9d2e"/>
<path class="limb" d="M232 172l-24 14-6 18"/><path d="M212 172q30-14 68-2q8 10-4 14h-58q-10-2-6-12z" fill="#6b4a9c"/><path class="limb arm" d="M236 138L184 108"/><circle cx="156" cy="140" r="11" fill="#ffe066"/>
<g class="spin"><circle cx="142" cy="234" r="25" fill="#3a2e56"/><circle cx="142" cy="234" r="13" fill="#fff"/><path class="thin" d="M142 222v24M130 234h24"/></g><g class="spin"><circle cx="254" cy="234" r="25" fill="#3a2e56"/><circle cx="254" cy="234" r="13" fill="#fff"/><path class="thin" d="M254 222v24M242 234h24"/></g>
<path d="M112 222q6-26 32-26q22 0 28 20z" fill="#ff5a5a"/></g></svg><p>بيب بيب! جايين حالًا</p>`;
const ride = (x = innerWidth / 2, y = innerHeight / 2) => {
  if (!$('ride')) document.body.append(el('div', { id: 'ride', role: 'status', innerHTML: toon() }));
  $('ride').style.setProperty('--x', `${x}px`); $('ride').style.setProperty('--y', `${y}px`);
  $('ride').hidden = false; clearTimeout(ride.off); ride.off = setTimeout(() => { $('ride').hidden = true; }, 12000);
};
// الصفحة بتبدأ تتحمّل فورًا، والمشهد بيبان 650 مللي على الأقل عشان الدايرة تفتح بالكامل. ومع توفير البطارية بيظهر ثابت من غير حركة
const leave = (url, x, y) => { ride(x, y); fetch(url, { priority: 'high' }).catch(() => {}); setTimeout(() => { location.href = url; }, 650); };
addEventListener('pageshow', () => { if ($('ride')) $('ride').hidden = true; });
document.addEventListener('click', e => { const a = e.target.closest?.('a'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin || a.pathname === location.pathname) return; e.preventDefault(); leave(a.href, e.clientX || undefined, e.clientY || undefined); });

if ($('say')) $('say').onclick = () => send(`السلام عليكم، اشتريت من ${S.name} وده رأيي:\nالاسم:\nالسكوتر:\nرأيي:\nموافق إن الرأي يتنشر على الموقع: نعم / لا`);

// ---------- البحث: اقتراحات في كل الصفحات، وفلترة المعرض في الصفحات اللي فيها معرض ----------
const cards = $('grid') && [...$('grid').children]; const by = {}; let fuel = '', limit = matchMedia('(max-width: 860px)').matches ? 10 : 24;
const fits = (c, w = by) => (!fuel || c.dataset.fuel === fuel) && (!w.kind || c.dataset.kind === w.kind) && (!w.brand || c.dataset.brand === w.brand) && (!w.budget || (c.dataset.price && +c.dataset.price <= +w.budget)) && matches(c.dataset.s, $('q').value);
const filter = () => {
  const dir = +by.sort, key = c => ({ c, price: +c.dataset.price }), order = dir ? cards.map(key).sort((a, b) => byPrice(dir)(a, b)).map(x => x.c) : cards; let n = 0;
  for (const c of order) c.hidden = !fits(c) || ++n > limit;
  $('grid').append(...order); $('rest').hidden = n <= limit; $('rest').textContent = `اعرض كمان (باقي ${n - limit})`;
  $('count').textContent = `${n} سكوتر`; $('none').hidden = n > 0;
};
const hits = () => {
  const q = $('q').value.trim(), found = q ? list.filter(s => matches(searchText(s), q)).slice(0, 5) : [];
  $('hits').hidden = !q; $('hits').replaceChildren(...found.map(s => el('a', { href: href(s) }, el('img', { src: small(pic(s.id)), alt: '', width: 70, height: 50 }), el('span', { textContent: s.ar }), el('b', { textContent: s.price ? `${num(s.price)} جنيه` : NOPRICE }))), ...(found.length ? [] : [el('p', { textContent: 'مفيش موديل بالاسم ده' })]));
};
$('q').oninput = () => { hits(); if (cards) filter(); };
$('q').onfocus = hits;
document.addEventListener('click', e => { if (!$('find').contains(e.target)) $('hits').hidden = true; });
$('find').onfocusout = e => { if (e.relatedTarget && !$('find').contains(e.relatedTarget)) $('hits').hidden = true; };
$('find').onkeydown = e => { if (e.key === 'Escape') $('hits').hidden = true; };
$('find').onsubmit = e => { if (!cards) return ride(); e.preventDefault(); $('hits').hidden = true; $('q').blur(); $('list').scrollIntoView(); };
if (cards) {
  $('rest').onclick = () => { const first = [...$('grid').children].filter(c => !c.hidden).length; limit += 20; filter(); [...$('grid').children].filter(c => !c.hidden)[first]?.querySelector('a').focus({ preventScroll: true }); };
  // كل دايرة بتفتح اختياراتها، وأول ما تختار بتقفل ويتكتب عليها اختيارك
  const tabs = [...$('tabs').children], panel = t => $(`by-${t.dataset.g}`), open = on => tabs.forEach(t => { panel(t).hidden = t !== on; t.setAttribute('aria-expanded', t === on); });
  const choose = (t, b) => { const g = t.dataset.g, first = b === panel(t).children[0]; by[g] = b.dataset.v; press(panel(t), b); t.classList.toggle('set', !first); t.lastChild.textContent = first ? t.dataset.t : b.lastChild.textContent; };
  for (const t of tabs) { choose(t, panel(t).children[0]); t.onclick = () => { for (const b of panel(t).children) b.hidden = b.dataset.v && !cards.some(c => fits(c, { ...by, [t.dataset.g]: b.dataset.v })); open(panel(t).hidden && t); }; panel(t).onclick = e => { const b = e.target.closest('button'); if (!b) return; choose(t, b); open(); t.focus({ preventScroll: true }); filter(); }; }
  $('clear').onclick = () => { $('q').value = ''; tabs.forEach(t => choose(t, panel(t).children[0])); open(); $('fuel')?.children[0].click(); filter(); };
  if ($('fuel')) $('fuel').onclick = e => { const b = e.target.closest('button'); if (!b) return; fuel = b.dataset.f; press($('fuel'), b); filter(); };
  $('q').value = new URLSearchParams(location.search).get('q') ?? ''; filter();
}

// ---------- اختيار اتنين للمقارنة من الكروت ----------
let picks = [];
const tray = () => {
  document.querySelectorAll('.pick').forEach(b => { const on = picks.includes(b.parentNode.dataset.id); b.setAttribute('aria-pressed', on); b.textContent = on ? 'اخترته' : 'قارن'; });
  $('tray').hidden = !picks.length; $('vs').hidden = picks.length < 2; $('picked').textContent = picks.map(i => list.find(s => s.id === i).ar).join(' و') + (picks.length < 2 ? '، اختار واحد كمان' : '');
};
document.querySelectorAll('.pick').forEach(b => { b.onclick = () => { const i = b.parentNode.dataset.id; picks = picks.includes(i) ? picks.filter(x => x !== i) : [...picks, i].slice(-2); tray(); }; });
$('drop').onclick = () => { picks = []; tray(); };
$('vs').onclick = () => { const [a, b] = picks; picks = []; tray(); if (!$('table')) return void (location.href = `${root || './'}?a=${a}&b=${b}#compare`); $('a').value = a; $('b').value = b; $('a').onchange(); $('compare').scrollIntoView(); };

// ---------- المسرح ----------
const NAMES = { s: 'الجنب اليمين', q: 'من قدام يمين', f: 'الوش', ql: 'من قدام شمال', l: 'الجنب الشمال', bl: 'من ورا شمال', r: 'من ورا', b: 'من ورا يمين' }, RING = Object.keys(NAMES);
let cur, color = 0, ring = [], pos = 0, goal = 0, vel = 0, held = false, raf = 0;
const move = (e, from, ms) => calm || e.animate([from, {}], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });

// كل صورة ليها كادر واحد بيفضل في الذاكرة: الصغيرة بتظهر الأول، والكبيرة بتحل محلها لما تبقى جاهزة
const pool = new Map();
const wait = ms => new Promise(r => setTimeout(r, ms));
// decode لوحده بيستنى رسم الشاشة وممكن يتأخر على الأجهزة البطيئة، فآخره 80 مللي
const load = (src, priority = 'auto', props = {}) => { const i = el('img', { alt: '', draggable: false, fetchPriority: priority, ...props }); const ok = new Promise((y, n) => { i.onload = y; i.onerror = n; }); i.src = src; return ok.then(() => Promise.race([i.decode(), wait(80)])).then(() => i); };
// حدود السكوتر جوه الصورة (الوسط والعرض والطول)، عشان وهو بيلف العرض يتغير تدريجي من زاوية للتانية
const pen = el('canvas', { width: 63, height: 45 }).getContext('2d', { willReadFrequently: true });
const outline = img => {
  pen.clearRect(0, 0, 63, 45); pen.drawImage(img, 0, 0, 63, 45); const a = pen.getImageData(0, 0, 63, 45).data; let l = 63, r = 0, top = 45;
  for (let i = 0; i < 63 * 45; i++) if (a[i * 4 + 3] > 90) { const x = i % 63; l = Math.min(l, x); r = Math.max(r, x + 1); top = Math.min(top, i / 63 | 0); }
  return r > l ? { c: (l + r) / 126, w: (r - l) / 63, h: (45 - top) / 45 } : { c: .5, w: 1, h: 1 };
};
const frame = (v, priority) => {
  if (pool.has(v)) return pool.get(v);
  const box = el('div', { className: 'frame' }), f = { box, sharp: null, fit: null };
  // الواضحة بتتحط فوق المصغّرة بعد ما تتفك بالكامل، ومفيش src بيتغير، فالسكوتر مبيختفيش
  f.ready = load(tiny(v), priority).then(i => box.append(el('img', { src: i.src, className: 'mirror', alt: '', draggable: false }), i)).then(() => { f.fit = outline(box.lastChild); });
  f.up = p => f.sharp ??= f.ready.then(() => load(big(v), p)).then(async i => { while (raf || held) await wait(60); box.append(i); setTimeout(() => box.children[1].remove(), 120); }).catch(() => { f.sharp = null; });
  f.ready.catch(() => pool.delete(v)); pool.set(v, f); return f;
};
const mod = i => (i % ring.length + ring.length) % ring.length, ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
// pos رقم مستمر: 2.4 يعني بين الزاوية 2 و3. الاتنين بياخدوا نفس العرض والطول في نفس اللحظة، والتبديل بينهم في النص
const draw = () => {
  // الوش والضهر متصورين أقرب من الجنب، فبيتصغّروا لطول الجنب عشان السكوتر مايكبرش وهو بيلف
  const side = ring.find(r => r[0] === 's' || r[0] === 'l'), tall = side && frame(side[1]).fit?.h * 1.05 || 1;
  const lo = Math.floor(pos), near = Math.round(pos), ok = i => { const f = frame(ring[mod(i)][1]).fit, k = f && Math.min(1, tall / f.h); return f && { c: f.c, w: f.w * k, h: f.h * k, raw: f }; }; let t = pos - lo; t = t * t * (3 - 2 * t); let A = ok(lo), B = ok(lo + 1);
  if (!A && !B) return; if (!A) { t = 1; A = B; } if (!B) { t = 0; B = A; }
  const mix = k => A[k] ** (1 - t) * B[k] ** t, look = new Map();
  const put = (i, f, turn, opacity) => { const s = mix('w') / f.raw.w; look.set(mod(i), { opacity, transform: `translateX(${((mix('c') - .5 - (f.c - .5) * s) * 100).toFixed(2)}%) scale(${s.toFixed(4)},${(mix('h') / f.raw.h).toFixed(4)}) rotateY(${turn.toFixed(2)}deg)` }); };
  if (t < .66) put(lo, A, -t * 24, 1 - ramp(t, .5, .66)); if (t > .34) put(lo + 1, B, (1 - t) * 24, ramp(t, .34, .5));
  const mine = ring.map(r => frame(r[1]).box);
  mine.forEach((b, i) => { b.classList.remove('out'); b.classList.toggle('on', i === mod(t === 1 ? lo + 1 : t === 0 ? lo : near)); Object.assign(b.style, look.get(i) ?? { opacity: 0, transform: 'none' }); if (b.parentNode !== $('frames')) $('frames').append(b); });
  // صور اللون أو الموديل القديم بتفضل لحد ما الجديدة تظهر، وبعدها بتختفي بهدوء
  for (const b of $('frames').children) if (!mine.includes(b) && !b.classList.contains('out')) { b.classList.remove('on'); b.classList.add('out'); b.style.opacity = 0; setTimeout(() => b.classList.contains('out') && b.remove(), 260); }
};
let last = 0;
const tick = now => {
  const dt = Math.min(.032, (now - last) / 1000); last = now;
  if (!held) { vel += ((goal - pos) * 110 - vel * 20) * dt; pos += vel * dt; if (calm || Math.abs(goal - pos) < .002 && Math.abs(vel) < .02) { pos = goal; vel = 0; } }
  draw(); raf = held || pos !== goal ? requestAnimationFrame(tick) : 0;
};
const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
const mark = () => { const i = mod(Math.round(goal)), box = document.querySelector('.tools'); press(box, box.children[i]); $('frames').ariaLabel = `سكوتر ${cur.ar}، ${NAMES[ring[i][0]]}`; };
const spin = to => { goal = to; mark(); go(); }, step = d => spin(Math.round(goal) + d);
const paint = (i, dir) => {
  const k = cur.colors[i], box = document.querySelector('.tools'), stay = dir === undefined && ring[mod(Math.round(goal))]?.[0], first = stay in k.views ? stay : Object.keys(k.views)[0];
  color = i; press($('colors'), $('colors').children[i]); $('cname').textContent = k.n;
  const mine = ring = Object.entries(k.views).sort((a, b) => RING.indexOf(a[0]) - RING.indexOf(b[0]));
  box.hidden = $('hint').hidden = ring.length < 2; $('prev').classList.toggle('still', ring.length < 2); $('next').classList.toggle('still', ring.length < 2);
  box.replaceChildren(...ring.map(([n, v], j) => el('button', { type: 'button', ariaLabel: NAMES[n], title: NAMES[n], onclick: () => { const n = ring.length, d = mod(j - Math.round(goal)); step(d > n / 2 ? d - n : d); } }, el('img', { src: tiny(v), alt: '', width: 56, height: 40, draggable: false }))));
  pos = goal = ring.findIndex(r => r[0] === first); vel = 0; mark();
  // كل الزوايا المصغّرة الأول عشان اللفّ يشتغل فورًا، وبعدها الواضحة
  const all = ring.map(r => frame(r[1], 'high').ready.then(() => { if (ring === mine) draw(); })), start = ring[goal]; if (dir) all[goal].then(() => move($('frames'), { transform: `rotateY(${dir * 16}deg)` }, 300), () => {});
  Promise.allSettled(all).then(async () => { for (const r of [start, ...ring]) { if (ring !== mine) return; await frame(r[1], 'high').up('high'); } });
};
const show = (id, dir = 0) => {
  cur = list.find(s => s.id === id) ?? list.find(s => s.id === S.front?.[0]) ?? list[0];
  $('ghost').textContent = cur.name; $('ghost').style.setProperty('--n', Math.max(cur.name.length, 6));
  $('kind').textContent = `${cur.brand} · ${FUEL[cur.fuel]}`; $('name').textContent = cur.ar; $('line').textContent = cur.line;
  $('specs').replaceChildren(...[['الموتور', motor(cur)], ['القوة', cur.hp && `${cur.hp} حصان`], ['السرعة', cur.watt && cur.speed && `${cur.speed} كم/س`], ['المدى', cur.range && `${cur.range[1]} كم`], ['الوزن', cur.kg && `${cur.kg} كيلو`], ['البنزين', cur.tank && `${cur.tank} لتر`]].filter(r => r[1]).map(([t, v]) => el('div', {}, el('dt', { textContent: t }), el('dd', { innerHTML: v.replace(/ (.+)/, ' <small>$1</small>') }))));
  $('plabel').textContent = priceWord(cur); $('price').innerHTML = egp(cur.price); $('note').textContent = cur.tag ?? ''; $('note').hidden = !cur.tag;
  $('colors').replaceChildren(...cur.colors.map((k, i) => { const b = el('button', { type: 'button', ariaLabel: k.n, title: k.n, onclick: () => paint(i) }); b.style.setProperty('--p', k.paint); return b; }));
  if ($('more')) $('more').href = href(cur);
  if ($('rail')) { const btn = [...$('rail').children].find(b => b.dataset.id === cur.id); press($('rail'), btn); if (btn) $('rail').scrollTo({ left: btn.offsetLeft - ($('rail').clientWidth - btn.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
  paint(0, dir); if (dir) move($('ghost'), { transform: `translateX(${dir * 6}%)`, opacity: 0 }, 420);
  if ($('pm')) { if (cur.price) $('pm').value = cur.id; pay(true); }
};
if ($('frames')) {
  // السحب: السكوتر ماشي مع صباعك بالظبط، ولما تسيبه بيكمل بهدوء لأقرب زاوية
  let x = 0, at = 0; const v = $('frames');
  v.onpointerdown = e => { if (ring.length < 2) return; x = e.clientX; at = e.timeStamp; vel = 0; held = true; v.setPointerCapture(e.pointerId); v.classList.add('drag'); go(); };
  v.onpointermove = e => { if (!held) return; const d = (x - e.clientX) / 80, dt = Math.max(1, e.timeStamp - at) / 1000; x = e.clientX; at = e.timeStamp; pos += d; vel = vel * .6 + d / dt * .4; goal = pos; };
  v.onpointerup = v.onpointercancel = e => { if (!held) return; held = false; v.classList.remove('drag'); if (e.timeStamp - at > 80) vel = 0; vel = Math.max(-9, Math.min(9, vel)); spin(Math.round(pos + vel * .12)); };
  // في هيرو الرئيسية على الموبايل السهمين بينقلوا بين السكوترات، وفي صفحة السكوتر وعلى الكمبيوتر بيلفّوه
  const small = matchMedia('(max-width: 860px)'), phone = () => !own && small.matches, hop = d => pickBike(front[(front.findIndex(x => x.id === cur.id) + d + front.length) % front.length], d);
  $('prev').onclick = () => phone() ? hop(-1) : step(-1); $('next').onclick = () => phone() ? hop(1) : step(1);
  const label = () => { $('prev').ariaLabel = phone() ? 'السكوتر اللي قبله' : 'لفّ السكوتر يمين'; $('next').ariaLabel = phone() ? 'السكوتر اللي بعده' : 'لفّ السكوتر شمال'; }; small.onchange = label; label();
  document.querySelector('.view').onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d && ring.length > 1) { e.preventDefault(); step(d); } };
  $('ask').onclick = () => send(`السلام عليكم، عايز أعاين ${[cur.ar, motor(cur)].filter(Boolean).join(' ')} لون ${cur.colors[color].n}.\nموجود؟ وسعره كام النهارده؟${link(cur)}`);
}
// العمق: الأوضة بتتحرك مع الماوس أبطأ من السكوتر
if ($('frames') && !calm && matchMedia('(hover: hover)').matches) { const st = document.querySelector('.stage'); st.onpointermove = e => { const r = st.getBoundingClientRect(); st.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); st.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); }; st.onpointerleave = () => { st.style.setProperty('--mx', 0); st.style.setProperty('--my', 0); }; }
const front = S.front?.map(i => list.find(s => s.id === i)).filter(Boolean) ?? list.slice(0, 14), pickBike = (s, dir) => { history.replaceState(null, '', `#${s.id}`); show(s.id, dir); };
$('rail')?.append(...front.map((s, n) => { const b = el('button', { type: 'button', onclick: () => pickBike(s, n > front.indexOf(front.find(x => x.id === cur.id)) ? -1 : 1) }, el('img', { fetchPriority: 'low', src: tiny(pic(s.id)), alt: '', width: 112, height: 80 }), s.ar); b.dataset.id = s.id; return b; }));

// ---------- المقارنة ----------
const opts = all => ['petrol', 'electric'].map(f => el('optgroup', { label: FUEL[f] }, ...all.filter(s => s.fuel === f).map(s => el('option', { value: s.id, textContent: s.ar })))).filter(g => g.children.length);
for (const i of ['a', 'b', 'pm']) $(i)?.append(...opts(i === 'pm' ? list.filter(s => s.price) : list));
if ($('table')) {
  // [العنوان، النص، الرقم للمقارنة، الأفضل: 1 الأكبر، -1 الأقل، 0 مفيش]
  const rows = [['السعر', s => s.price && `${num(s.price)} جنيه`, s => s.price, -1], ['بيشتغل بـ', s => FUEL[s.fuel], null, 0], ['الموتور', motor, null, 0], ['القوة', s => s.hp && `${s.hp} حصان`, s => s.hp, 1, 'petrol'], ['السرعة القصوى', s => s.speed && `${s.speed} كم/س`, s => s.speed, 1], ['المدى بالشحنة', rangeOf, s => s.range?.[1], 1, 'electric'], ['تانك البنزين', s => s.tank && `${s.tank} لتر`, s => s.tank, 1, 'petrol'], ['الوزن', s => s.kg && `${s.kg} كيلو`, s => s.kg, -1], ['ارتفاع الكرسي', s => s.seat && `${s.seat} مم`, null, 0]];
  const compare = () => {
    const [a, b] = ['a', 'b'].map(i => list.find(s => s.id === $(i).value)); for (const [i, s] of [['ia', a], ['ib', b]]) { $(i).src = small(pic(s.id, true)); $(i).alt = s.ar; }
    $('table').innerHTML = `<thead><tr><th scope="col">${a.ar}</th><th></th><th scope="col">${b.ar}</th></tr></thead><tbody>${rows.filter(r => !r[4] || [a, b].some(s => s.fuel === r[4])).map(([t, text, n, w, only]) => { const cell = (x, y) => `<td${w && n(x) && n(y) && (n(x) - n(y)) * w > 0 ? ' class="win"' : ''}>${only && x.fuel !== only ? '—' : text(x) || ASK}</td>`; return `<tr>${cell(a, b)}<th scope="row">${t}</th>${cell(b, a)}</tr>`; }).join('')}</tbody>`;
  };
  $('a').value = front[0].id; $('b').value = (front[1] ?? front[0]).id; for (const i of ['a', 'b']) { const v = new URLSearchParams(location.search).get(i); if (list.some(s => s.id === v)) $(i).value = v; } $('a').onchange = $('b').onchange = compare; compare();
}

// ---------- القسط ----------
const I = S.installment; let months = I?.months[Math.min(3, I.months.length - 1)];
function pay(reset) {
  const s = list.find(x => x.id === $('pm').value), d = $('down');
  d.min = Math.ceil(s.price * I.minDown / 500) * 500; d.max = Math.floor(s.price * 0.8 / 500) * 500; if (reset) d.value = Math.round(s.price * 0.35 / 500) * 500;
  const down = +d.value, r = monthly(s.price, down, months, I.yearly); $('dout').textContent = `${num(down)} جنيه`; $('mout').innerHTML = egp(r.month);
  $('bill').innerHTML = [['سعر السكوتر', s.price], ['المتبقي بعد المقدم', r.left], ['الإجمالي بعد التقسيط', r.total]].map(([t, v]) => `<dt>${t}</dt><dd>${num(v)} جنيه</dd>`).join('');
  $('askpay').onclick = () => send(`السلام عليكم، عايز أقسّط ${s.ar}.\nالمقدم ${num(down)} جنيه على ${months} شهر، والموقع حسبها ${num(r.month)} جنيه في الشهر.\nإيه الورق المطلوب؟${link(s)}`);
}
if ($('pay')) {
  $('paylead').textContent = `الحسبة على فايدة ثابتة ${num(I.yearly * 100)}% في السنة${S.demo ? '، ودي نسبة مثال وكل معرض بيحط نظامه' : ''}. الرقم النهائي بيتأكد في المعرض.`;
  $('months').append(...I.months.map(m => el('button', { type: 'button', textContent: m, onclick: e => { months = m; press($('months'), e.target); pay(); } }))); press($('months'), $('months').children[I.months.indexOf(months)]);
  $('pm').onchange = () => pay(true); $('down').oninput = () => pay();
}

if ($('frames')) {
  show(own ?? location.hash.slice(1));
  if (!own) addEventListener('hashchange', () => list.some(s => s.id === location.hash.slice(1)) && show(location.hash.slice(1)));
}
// المحتوى بيكمل بعد التحميل، فبننزل للقسم اللي في اللينك (#list أو #compare) بعد ما الطول يثبت
const jump = () => { const t = location.hash && $(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); };
jump(); if (document.readyState !== 'complete') addEventListener('load', jump, { once: true });


// بعد ما الصفحة تهدى: جهّز باقي موديلات الواجهة في الخلفية، واحدة واحدة عشان متزحمش النت
const save = () => { if ('serviceWorker' in navigator && (location.protocol === 'https:' || new URLSearchParams(location.search).has('sw'))) navigator.serviceWorker.register(`${root || './'}sw.js`); };
if ($('rail') && !navigator.connection?.saveData) addEventListener('load', () => setTimeout(async () => {
  for (const v of front.flatMap(s => Object.values(s.colors[0].views))) await frame(v, 'low').ready.catch(() => {});
  save();
}, 1200), { once: true });
else addEventListener('load', () => setTimeout(save, 3000), { once: true });
