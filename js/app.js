import { stockOf, monthly, num, motor, rangeOf, searchText, matches, FUEL, priceWord, NOPRICE, byPrice } from './data.js';
import { PHOTOS, pic } from './photos.js';
import { perks, edges } from './extra.js';
const $ = id => document.getElementById(id), S = window.SHOP, root = document.body.dataset.root, own = document.body.dataset.id, list = stockOf(S).map(s => ({ ...s, colors: PHOTOS[s.id] }));
const egp = n => n ? `${num(n)} <small>جنيه</small>` : NOPRICE, big = v => `${root}photos/h/${v}.webp`, tiny = v => `${root}photos/r/${v}.webp`, small = v => `${root}photos/t/${v}.webp`, href = s => `${root}scooters/${s.slug}/`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ASK = 'اسأل المعرض';
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
// علامة الاختيار (::after) بتتزحلق من مكان الزرار القديم للجديد
const slide = (a, b) => {
  if (calm || !b || a === b) return;
  const o = a?.getBoundingClientRect(), n = b.getBoundingClientRect();
  b.animate([o?.width ? { transform: `translate(${(o.left + o.right - n.left - n.right) / 2}px,${o.top - n.top}px) scaleX(${o.width / n.width})` } : { opacity: 0, transform: 'scale(.7)' }, {}], { duration: 340, easing: 'cubic-bezier(.3,.9,.3,1)', pseudoElement: '::after' });
};
const press = (box, on) => { const old = [...box.children].find(b => b.getAttribute('aria-pressed') === 'true'); [...box.children].forEach(b => b.setAttribute('aria-pressed', b === on)); if (old) slide(old, on); };
// زرار القسم في الهيدر بينوّر أول ما يتداس، قبل ما الصفحة تفتح
const nav = document.querySelector('header nav'), here = nav.querySelector('[aria-current]');
const light = a => { const old = nav.querySelector('[aria-current]'); old?.removeAttribute('aria-current'); a?.setAttribute('aria-current', 'page'); if (a) slide(old, a); };
nav.addEventListener('click', e => { const a = e.target.closest('a'); if (a && /(electric|petrol)\/$/.test(a.pathname) && !(e.ctrlKey || e.metaKey || e.shiftKey)) light(a); });
addEventListener('pageshow', e => { if (e.persisted) light(here); });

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
$('find').onsubmit = e => { if (!cards) return; e.preventDefault(); $('hits').hidden = true; $('q').blur(); $('list').scrollIntoView(); };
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
  const year = S.year?.[cur.id]; $('perks').replaceChildren(...(year ? [el('li', { className: 'new', textContent: `إصدار ${year}` })] : []), ...perks(cur).map(p => el('li', { textContent: p })));
  $('plabel').textContent = priceWord(cur); $('price').innerHTML = egp(cur.price); $('note').textContent = cur.tag ?? ''; $('note').hidden = !cur.tag;
  $('colors').replaceChildren(...cur.colors.map((k, i) => { const b = el('button', { type: 'button', ariaLabel: k.n, title: k.n, onclick: () => paint(i) }); b.style.setProperty('--p', k.paint); return b; }));
  if ($('more')) $('more').href = href(cur);
  if ($('rail')) { const btn = [...$('rail').children].find(b => b.dataset.id === cur.id); press($('rail'), btn); if (btn) $('rail').scrollTo({ left: btn.offsetLeft - ($('rail').clientWidth - btn.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
  paint(0, dir); if (dir) { move($('ghost'), { transform: `translateX(${dir * 6}%)`, opacity: 0 }, 420); move($('perks'), { transform: 'translateY(-14px)', opacity: 0 }, 300); }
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
  // [العنوان، النص، الرقم للشريط والمقارنة، الأفضل: 1 الأكبر، -1 الأقل، 0 مفيش، لنوع وقود واحد]
  const rows = [['السعر', s => s.price && `${num(s.price)} جنيه${s.py ? ` (${s.py})` : ''}`, s => s.price, -1], ['بيشتغل بـ', s => FUEL[s.fuel], null, 0], ['الموتور', motor, null, 0], ['القوة', s => s.hp && `${s.hp} حصان`, s => s.hp, 1, 'petrol'], ['السرعة القصوى', s => s.speed && `${s.speed} كم/س`, s => s.speed, 1], ['المدى بالشحنة', rangeOf, s => s.range?.[1], 1, 'electric'], ['وقت الشحن', s => s.charge, null, 0, 'electric'], ['تانك البنزين', s => s.tank && `${s.tank} لتر`, s => s.tank, 1, 'petrol'], ['الوزن', s => s.kg && `${s.kg} كيلو`, s => s.kg, -1], ['ارتفاع الكرسي', s => s.seat && `${s.seat} مم`, null, 0]];
  const compare = () => {
    const both = ['a', 'b'].map(i => list.find(s => s.id === $(i).value)), [a, b] = both, wins = edges(a, b), only = $('only').checked;
    both.forEach((s, n) => {
      const i = 'ab'[n]; $(`i${i}`).src = small(pic(s.id, true)); $(`i${i}`).alt = s.ar; $(`p${i}`).innerHTML = egp(s.price);
      $(`w${i}`).replaceChildren(el('h3', { textContent: wins[n].length ? `ليه ${s.ar}؟` : s.ar }), wins[n].length ? el('ul', {}, ...wins[n].map(w => el('li', { textContent: w }))) : el('p', { textContent: 'مفيش رقم معلن يتفوّق فيه هنا.' }), el('p', { className: 'also', textContent: `ومن مميزاته: ${perks(s).join('، ')}.` }), el('a', { className: 'more', href: href(s), textContent: `تفاصيل ${s.ar}` }));
    });
    $('table').innerHTML = `<caption class="sr">مقارنة ${a.ar} و${b.ar}</caption><thead><tr><th scope="col">${a.ar}</th><td></td><th scope="col">${b.ar}</th></tr></thead><tbody>${rows.filter(r => (!r[4] || both.some(s => s.fuel === r[4])) && both.some(s => r[1](s)) && !(only && r[1](a) === r[1](b))).map(([t, text, n, w, fuel]) => { const cell = (x, y) => { const v = n?.(x), o = n?.(y), win = w && v && o && (v - o) * w > 0; return `<td${win ? ' class="win"' : ''}>${fuel && x.fuel !== fuel ? '—' : text(x) || ASK}${win ? '<span class="sr"> (الأفضل)</span>' : ''}${v && o ? `<i style="--w:${Math.round(v / Math.max(v, o) * 100)}%"></i>` : ''}</td>`; }; return `<tr>${cell(a, b)}<th scope="row">${t}</th>${cell(b, a)}</tr>`; }).join('')}</tbody>`;
    [...$('pairs').children].forEach(p => p.setAttribute('aria-pressed', p.dataset.v === `${a.id} ${b.id}`));
  };
  const set = (a, b) => { $('a').value = a; $('b').value = b; compare(); }, pairs = (S.versus ?? []).filter(p => p.every(i => list.some(s => s.id === i)));
  $('pairs').append(...pairs.map(p => { const b = el('button', { type: 'button', textContent: p.map(i => list.find(s => s.id === i).ar).join(' ولا '), onclick: () => set(...p) }); b.dataset.v = p.join(' '); return b; }));
  $('swap').onclick = () => set($('b').value, $('a').value); $('only').onchange = $('a').onchange = $('b').onchange = compare;
  const q = new URLSearchParams(location.search), first = pairs[0] ?? [list[0].id, (list[1] ?? list[0]).id];
  set(...['a', 'b'].map((i, n) => list.some(s => s.id === q.get(i)) ? q.get(i) : first[n]));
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
