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
$('hello').onclick = $('hello2').onclick = () => send(`السلام عليكم، شفت موقع ${S.name} وعايز أستفسر.`);

if ($('say')) $('say').onclick = () => send(`السلام عليكم، اشتريت من ${S.name} وده رأيي:\nالاسم:\nالسكوتر:\nرأيي:\nموافق إن الرأي يتنشر على الموقع: نعم / لا`);

// ---------- البحث: اقتراحات في كل الصفحات، وفلترة المعرض في الصفحات اللي فيها معرض ----------
const cards = $('grid') && [...$('grid').children]; let fuel = '', kind = '', limit = 24;
const filter = () => {
  const q = $('q').value, dir = +$('sort').value, key = c => ({ c, price: +c.dataset.price }), order = dir ? cards.map(key).sort((a, b) => byPrice(dir)(a, b)).map(x => x.c) : cards; let n = 0;
  for (const c of order) c.hidden = !((!fuel || c.dataset.fuel === fuel) && (!kind || c.dataset.kind === kind) && (!$('brand').value || c.dataset.brand === $('brand').value) && (!$('budget').value || (c.dataset.price && +c.dataset.price <= +$('budget').value)) && matches(c.dataset.s, q)) || ++n > limit;
  $('grid').append(...order); $('rest').hidden = n <= limit; $('rest').textContent = `اعرض الباقي (${n - limit})`;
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
  $('rest').onclick = () => { const first = [...$('grid').children].filter(c => !c.hidden).length; limit = Infinity; filter(); [...$('grid').children].filter(c => !c.hidden)[first]?.querySelector('a').focus(); };
  $('sort').onchange = $('brand').onchange = $('budget').onchange = filter;
  $('kinds').onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.k; press($('kinds'), b); filter(); };
  $('clear').onclick = () => { $('q').value = $('brand').value = $('budget').value = ''; $('kinds').children[0].click(); $('fuel')?.children[0].click(); filter(); };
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
const NAMES = { s: 'الجنب اليمين', q: 'من قدام يمين', f: 'الوش', ql: 'من قدام شمال', l: 'الجنب الشمال', bl: 'من ورا شمال', b: 'من ورا يمين' }, RING = Object.keys(NAMES);
let cur, color = 0, at = 0, ring = [], wanted, turnable;
const move = (e, from, ms) => calm || e.animate([from, {}], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });

// كل صورة ليها كادر واحد بيفضل في الذاكرة: الصغيرة بتظهر الأول، والكبيرة بتحل محلها لما تبقى جاهزة
const pool = new Map();
const wait = ms => new Promise(r => setTimeout(r, ms));
// decode لوحده بيستنى رسم الشاشة وممكن يتأخر على الأجهزة البطيئة، فآخره 80 مللي
const load = (src, priority = 'auto', props = {}) => { const i = el('img', { alt: '', draggable: false, fetchPriority: priority, ...props }); const ok = new Promise((y, n) => { i.onload = y; i.onerror = n; }); i.src = src; return ok.then(() => Promise.race([i.decode(), wait(80)])).then(() => i); };
const frame = (v, priority) => {
  if (pool.has(v)) return pool.get(v);
  const box = el('div', { className: 'frame' }), f = { box, sharp: null };
  // الواضحة بتتحط فوق المصغّرة بعد ما تتفك بالكامل، ومفيش src بيتغير، فالسكوتر مبيختفيش
  f.ready = load(tiny(v), priority).then(i => box.append(el('img', { src: i.src, className: 'mirror', alt: '', draggable: false }), i));
  f.up = p => f.sharp ??= f.ready.then(() => load(big(v), p)).then(i => { box.append(i); setTimeout(() => box.children[1].remove(), 120); }).catch(() => { f.sharp = null; });
  f.ready.catch(() => pool.delete(v)); pool.set(v, f); return f;
};
const angle = (i, dir) => {
  at = (i + ring.length) % ring.length; const v = ring[at][1], f = frame(v, 'high'); wanted = v; press(document.querySelector('.tools'), document.querySelector('.tools').children[at]);
  // الصورة الحالية بتفضل مكانها لحد ما الجديدة تجهز، فمفيش لحظة فاضية
  f.ready.then(() => {
    if (wanted !== v) return; const old = $('frames').querySelector('.on'); $('frames').ariaLabel = `سكوتر ${cur.ar}، ${NAMES[ring[at][0]]}`;
    if (old !== f.box) { $('frames').append(f.box); f.box.getBoundingClientRect(); old?.classList.remove('on'); f.box.classList.add('on'); if (dir) move(f.box, { transform: `rotateY(${dir * 16}deg)` }, 300); setTimeout(() => $('frames').querySelectorAll('.frame:not(.on)').forEach(x => x.remove()), 260); }
    turnable.then(() => wanted === v && f.up('high'));
  }, () => {});
};
const paint = (i, dir) => {
  color = i; const k = cur.colors[i], first = Object.keys(k.views)[0], box = document.querySelector('.tools'); press($('colors'), $('colors').children[i]); $('cname').textContent = k.n;
  ring = Object.entries(k.views).sort((a, b) => RING.indexOf(a[0]) - RING.indexOf(b[0]));
  box.hidden = $('hint').hidden = $('prev').hidden = $('next').hidden = ring.length < 2;
  box.replaceChildren(...ring.map(([n, v], j) => el('button', { type: 'button', ariaLabel: NAMES[n], title: NAMES[n], onclick: () => angle(j, j > at ? 1 : -1) }, el('img', { src: tiny(v), alt: '', width: 56, height: 40, draggable: false }))));
  // كل الزوايا المصغّرة الأول عشان اللفّ يشتغل فورًا، وبعدها الواضحة
  turnable = Promise.allSettled(ring.map(r => frame(r[1], 'high').ready)); const mine = cur; angle(ring.findIndex(r => r[0] === first), dir); turnable.then(async () => { for (const r of ring) { if (cur !== mine) return; await frame(r[1]).up(); } });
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
  // السحب: السكوتر بيميل مع صباعك، وكل 42 بكسل زاوية
  let x0 = null; const v = $('frames'), lean = d => v.style.setProperty('--lean', `${d * .22}deg`);
  v.onpointerdown = e => { if (ring.length < 2) return; x0 = e.clientX; v.setPointerCapture(e.pointerId); v.classList.add('drag'); };
  v.onpointermove = e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 42) { angle(at + (d < 0 ? 1 : -1)); x0 = e.clientX; lean(0); } else lean(d); };
  v.onpointerup = v.onpointercancel = () => { x0 = null; v.classList.remove('drag'); lean(0); };
  $('prev').onclick = () => angle(at - 1, -1); $('next').onclick = () => angle(at + 1, 1);
  document.querySelector('.view').onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d && ring.length > 1) { e.preventDefault(); angle(at + d, d); } };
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
  $('b').selectedIndex = Math.min(2, list.length - 1); for (const i of ['a', 'b']) { const v = new URLSearchParams(location.search).get(i); if (list.some(s => s.id === v)) $(i).value = v; } $('a').onchange = $('b').onchange = compare; compare();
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
