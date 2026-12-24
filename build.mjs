// node build.mjs → بيولّد كل صفحات الموقع من shop.js وjs/data.js. متعدّلش ملفات الـHTML بإيدك.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync } from 'node:fs'; import { createHash } from 'node:crypto'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
import { stockOf, num, motor, rangeOf, searchText, FUEL, CHECKED, priceWord, NOPRICE, byPrice } from './js/data.js'; import { PHOTOS, pic } from './js/photos.js'; import { content, ELECTRIC_LICENSE } from './content.mjs'; import { perks } from './js/extra.js';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const w = {}; vm.runInNewContext(readFileSync('shop.js', 'utf8'), { window: w }); const S = w.SHOP, list = stockOf(S);
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), abs = p => new URL(p, S.url).href;
const path = s => `scooters/${s.slug}/`, full = s => `${s.ar}${/كهرباء/.test(s.ar) || s.fuel === 'petrol' ? '' : ' كهرباء'}${s.ar.includes(s.cc) || !motor(s) ? '' : ` ${motor(s)}`}`;
const cheap = f => list.filter(s => s.fuel === f).sort(byPrice()), of = f => list.filter(s => s.fuel === f);
const kinds = ['electric', 'petrol'].filter(f => of(f).length);
const egp = n => n ? `${num(n)} <small>جنيه</small>` : NOPRICE, sub = s => [FUEL[s.fuel], motor(s)].filter(Boolean).join(' · ');

// ---------- أجزاء مشتركة ----------
const NAV = { electric: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.500 5 13.500h6L10 21.500l9-11.500h-6.500z"/></svg>', petrol: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20.500V5a1.500 1.500 0 0 1 1.500-1.500h6A1.500 1.500 0 0 1 13 5v15.500M2.800 20.500h11.500M4 10.500h9M13 12.500h2a1.500 1.500 0 0 1 1.500 1.500v3a1.700 1.700 0 0 0 3.400 0V8.500L17 5.500"/></svg>', vs: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16M3.500 7.500 7 4l3.500 3.500M17 20V4M13.500 16.500 17 20l3.500-3.500"/></svg>', pin: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"/></svg>', look: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.200 16.200 20.500 20.500"/></svg>' };
const page = ({ dir, title, desc, img, ld, body, id = '', extra = '', hero = '' }) => {
  const root = '../'.repeat(dir.split('/').length - 1), url = abs(dir), html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}"><meta name="robots" content="${S.demo ? 'noindex' : 'index,follow,max-image-preview:large'}">
<meta property="og:type" content="website"><meta property="og:locale" content="ar_EG"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${abs(`photos/og/${img}.jpg`)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='11' fill='none' stroke='%2314161a' stroke-width='7'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" crossorigin href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" media="print" onload="this.media='all'">${hero ? `\n${['app', 'data', 'more', 'photos', 'extra'].map(f => `<link rel="modulepreload" href="${root}js/${f}.js">`).join('')}${Object.values(PHOTOS[hero][0].views).map(v => `<link rel="preload" as="image" href="${root}photos/r/${v}.webp" fetchpriority="high">`).join('')}` : ''}
<link rel="stylesheet" href="${root}style.css">${S.theme ? `\n<link rel="stylesheet" href="${root}${S.theme}">` : ''}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>
</head>
<body data-root="${root}"${id && ` data-id="${id}"`}${extra}>
<a class="skip" href="#main">عدّي للمحتوى</a>
${S.notice ? `<p class="notice">${esc(S.notice)}</p>\n` : ''}<header><a class="logo" href="${root || './'}">${S.logo ? `<img src="${root}${S.logo}" alt="" width="52" height="52">` : ''}${esc(S.name)}</a>
<form class="find" id="find" role="search" action="${root || './'}#list"><label class="sr" for="q">ابحث باسم السكوتر</label><input id="q" name="q" type="search" placeholder="ابحث بالاسم: فيسبا، جيت، كهرباء" autocomplete="off"><button>بحث</button><div class="hits" id="hits" hidden></div></form>
<nav aria-label="أقسام الموقع">${kinds.map(f => `<a href="${root}${f}/"${dir === `${f}/` ? ' aria-current="page"' : ''}>${NAV[f]}${FUEL[f]}</a>`).join('')}<a class="wide" href="${root}#compare">${NAV.vs}قارن</a><a ${S.map ? `href="${esc(S.map)}" target="_blank" rel="noopener" aria-label="زورنا، المكان على جوجل ماب"` : 'href="#visit"'}>${NAV.pin}زورنا</a></nav><button type="button" class="look" id="look" aria-label="ابحث باسم السكوتر" aria-expanded="false" aria-controls="find">${NAV.look}</button></header>
<main id="main">
${body(root)}
</main>
<footer id="visit"><div class="foot">
<div class="shop"><h2>${esc(S.name)}</h2>${S.slogan ? `<p class="slogan">${esc(S.slogan)}</p>` : ''}${(S.branches ?? [`${S.city}، ${S.address}`]).map(b => `<p>${esc(b)}</p>`).join('')}<p>${esc(S.hours)}</p><button class="cta" id="hello">كلّمنا على واتساب</button>${contact && `<div class="links">${contact}</div>`}</div>
${kinds.map(f => `<nav class="${f}" aria-label="سكوترات ${FUEL[f]}"><h3><a href="${root}${f}/">سكوتر ${FUEL[f]}</a></h3>${of(f).slice(0, 8).map(s => `<a href="${root}${path(s)}">${s.ar}</a>`).join('')}${of(f).length > 8 ? `<a class="all" href="${root}${f}/">كل الـ${of(f).length} موديل</a>` : ''}</nav>`).join('\n')}
<nav aria-label="معلومات ومساعدة"><h3>معلومات تهمك</h3>${help.map(([d, t]) => `<a href="${root}${d}"${dir === d ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</div><p class="fine legal">${legal}</p><p class="fine">الأسعار استرشادية وآخر مراجعة ليها ${CHECKED}. الصور للعرض التجريبي وحقوقها لأصحابها، واللون والتفاصيل ممكن تختلف عن الموجود في المعرض. أسماء الماركات ملك أصحابها.</p></footer>
<div class="tray" id="tray" role="status" hidden><span id="picked"></span><button type="button" class="cta" id="vs">قارنهم</button><button type="button" id="drop">إلغاء</button></div>
<nav class="dock" aria-label="تواصل سريع"><a href="${root || './'}#list"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>السكوترات</a><button type="button" id="seek"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.2 16.2 20.5 20.5"/></svg>بحث</button>${S.phones[0] ? `<a href="tel:${S.phones[0]}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l1.6 4.4-2.3 1.7a12 12 0 0 0 5.6 5.6l1.7-2.3L20 15v4a1.5 1.5 0 0 1-1.6 1.5A15.500 15.500 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4z"/></svg>اتصل</a>` : ''}<button type="button" class="wa" id="hello2"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.300-4A8 8 0 1 1 8.200 18.800zM9 11h6M9 14h4"/></svg>واتساب</button></nav>
<dialog id="dlg"><h2>رسالة الواتساب</h2><p>ده موقع تجريبي. لما تحط رقم المعرض، الزرار هيفتح واتساب بالرسالة دي جاهزة:</p><blockquote id="msg"></blockquote><form method="dialog"><button class="cta">تمام</button></form></dialog>
<script src="${root}shop.js"></script><script type="module" src="${root}js/app.js"></script>
</body></html>
`;
  mkdirSync(dir || '.', { recursive: true }); writeFileSync(`${dir}index.html`, html);
};
const out = (t, href) => `<a class="out" href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const contact = `${S.phones.map(p => out(`اتصل <bdi>${p}</bdi>`, `tel:${p}`)).join('')}${S.map ? out('المكان على الخريطة', S.map) : ''}${Object.entries({ tiktok: 'تيك توك', facebook: 'فيسبوك', instagram: 'إنستجرام' }).filter(([k]) => S.social[k]).map(([k, t]) => out(t, S.social[k])).join('')}`;
const KINDS = { 'واقف بكرسي': 'واقف', 'عجل عريض': 'واقف', 'سايدكار': '3 عجلات' }, kindOf = s => KINDS[s.kind] ?? s.kind, CHIPS = { 'واقف': 'واقف وعجل عريض', '3 عجلات': '3 عجلات وسايدكار' };
const ORDER = ['مدينة', 'ماكسي', 'سبور', 'كلاسيك', 'مغامرة', 'واقف', '3 عجلات'];
const quick = s => [s.hp && `${s.hp} حصان`, s.range && `${s.range[1]} كم مدى`, s.speed && `${s.speed} كم/س`, s.kg && `${s.kg} كيلو`].filter(Boolean).slice(0, 2);
const card = (s, root) => `<li class="card" data-id="${s.id}" data-kind="${kindOf(s)}" data-brand="${s.brand}" data-fuel="${s.fuel}" data-price="${s.price ?? ''}" data-s="${esc(searchText(s))}"><a href="${root}${path(s)}"><span class="shot"><img src="${root}photos/t/${pic(s.id)}.webp" alt="${esc(`سكوتر ${full(s)}`)}" width="560" height="400" loading="lazy" fetchpriority="low"></span><strong>${s.ar}</strong><span class="sub">${sub(s)}</span><span class="facts">${quick(s).map(x => `<span>${x}</span>`).join('')}</span><span class="cost">${egp(s.price)}</span></a><button class="pick" type="button" aria-pressed="false" aria-label="${esc(`قارن ${s.ar}`)}">قارن</button></li>`;
// الفلاتر: دايرة لكل نوع، بتتفتح على اختياراتها ([القيمة، الاسم، اللي جوه الدايرة])
const ICO = { kind: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 18.500a2.500 2.500 0 1 0 0-.1M16.500 18.500a2.500 2.500 0 1 0 0-.1M10 18.500h6.500c0-4 1-5.500 1-5.500L15.500 5H13M3 14c1-2.500 4-3 7-2.500v7"/></svg>', brand: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.500l2.600 5.300 5.900.9-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.9z"/></svg>', budget: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18v10H3zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 12h.01M18 12h.01"/></svg>', sort: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v16M4.500 16.500 8 20l3.500-3.500M16 20V4M12.500 7.500 16 4l3.500 3.500"/></svg>' };
const grid = (items, root, fuels) => {
  const face = ok => `<img src="${root}photos/r/${pic(items.find(ok).id)}.webp" alt="" width="252" height="180" loading="lazy">`, uniq = (get, sort) => [...new Set(items.map(get))].sort(sort);
  const sets = [['kind', 'الشكل', [['', 'كل الأشكال', 'الكل'], ...uniq(kindOf, (a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map(k => [k, CHIPS[k] ?? k, face(s => kindOf(s) === k)])]], ['brand', 'الماركة', [['', 'كل الماركات', 'الكل'], ...uniq(s => s.brand).map(b => [b, b, face(s => s.brand === b)])]],
    ['budget', 'الميزانية', [['', 'أي ميزانية', 'الكل'], ...[30, 50, 80, 150].map(n => [`${n}000`, `لحد ${n} ألف`, n])]], ['sort', 'الترتيب', [...(fuels === false ? [] : [['', 'ترتيب المعرض', 'عادي']]), ['1', 'الأقل سعرًا', '↑'], ['-1', 'الأغلى سعرًا', '↓']]]];
  return `${fuels ? `<div class="seg" id="fuel" role="group" aria-label="نوع السكوتر"><button data-f="" aria-pressed="true">الكل</button><button data-f="electric" aria-pressed="false">كهرباء</button><button data-f="petrol" aria-pressed="false">بنزين</button></div>` : ''}
<div class="tabs" id="tabs" role="group" aria-label="فلترة السكوترات">${sets.map(([k, t]) => `<button type="button" data-g="${k}" data-t="${t}" aria-expanded="false" aria-controls="by-${k}"><i>${ICO[k]}</i><span>${t}</span></button>`).join('')}</div>
${sets.map(([k, t, os]) => `<div class="opts" id="by-${k}" role="group" aria-label="${t}" hidden>${os.map(([v, n, x], i) => `<button type="button" data-v="${v}" aria-pressed="${!i}"><i>${x}</i><span>${n}</span></button>`).join('')}</div>`).join('\n')}
<p class="count" id="count" role="status">${items.length} سكوتر</p>
<ul class="grid" id="grid">${items.map(s => card(s, root)).join('\n')}</ul>
<button class="cta" id="rest" hidden>اعرض الباقي</button>
<p class="none" id="none" hidden>مفيش سكوتر بالاختيارات دي. <button id="clear">اعرض الكل</button></p>`;
};
const banner = s => `${S.year?.[s.id] ? `<li class="new">إصدار ${S.year[s.id]}</li>` : ''}${perks(s).map(p => `<li>${esc(p)}</li>`).join('')}`;
const stage = (s, root, home) => `<section class="stage${home ? ' home' : ''}" aria-label="عرض السكوتر">
<div class="view"><div class="room" aria-hidden="true"></div>
<p class="ghost" id="ghost" dir="ltr" aria-hidden="true" style="--n:${Math.max(s.name.length, 6)}">${s.name}</p>
<div class="bike"><i class="shade"></i><div class="frames" id="frames" role="img" aria-label="${esc(`سكوتر ${full(s)}`)}"><div class="frame on"><img src="data:image/webp;base64,${readFileSync(`photos/r/${pic(s.id)}.webp`, 'base64')}" alt="${esc(`سكوتر ${full(s)}`)}" width="1000" height="714" draggable="false"></div></div></div>
<div class="turn"><p class="hint" id="hint">اسحب السكوتر عشان تلفّه</p><div class="tools" role="group" aria-label="زوايا العرض"></div></div><button class="go" id="prev" type="button" aria-label="لفّ السكوتر يمين">›</button><button class="go" id="next" type="button" aria-label="لفّ السكوتر شمال">‹</button></div>
<div class="title">${home ? `<h1 class="site">سكوترات كهرباء وبنزين في ${esc(S.city)}</h1>` : ''}${home ? '<p class="name" id="name">' : '<h1 class="name" id="name">'}${s.ar}${home ? '</p>' : '</h1>'}<p class="kind" id="kind">${s.brand} · ${FUEL[s.fuel]}</p><p class="line" id="line">${s.line}</p>
<fieldset class="colors"><legend>اللون: <span id="cname"></span></legend><div id="colors"></div></fieldset></div>
<ul class="perks" id="perks" aria-label="أهم المميزات">${banner(s)}</ul>
<div class="deck"><dl class="specs" id="specs"></dl><div class="plate"><span id="plabel">${priceWord(s)}</span><strong id="price">${egp(s.price)}</strong><p class="note" id="note" hidden></p></div>${home ? `<a class="more" id="more" href="${root}${path(s)}">كل التفاصيل</a>` : ''}<button class="cta" id="ask">احجز معاينة على واتساب</button></div>
${home ? '<div class="rail" id="rail" role="group" aria-label="اختار الموديل"></div>' : ''}
</section>`;
const pay = one => S.installment ? `<section class="wrap pay" id="pay"><div><h2>القسط كام في الشهر؟</h2><p class="lead" id="paylead"></p><div${one ? ' hidden' : ''}><label for="pm">الموديل</label><select id="pm"></select></div>
<label for="down">المقدم: <output id="dout" for="down"></output></label><input type="range" id="down" step="500"><fieldset><legend>المدة بالشهور</legend><div class="months" id="months"></div></fieldset></div>
<div class="bill" aria-live="polite"><span>القسط الشهري</span><strong id="mout"></strong><dl id="bill"></dl><button class="cta" id="askpay">ابعت الحسبة للمعرض</button></div></section>` : '';
const review = r => `<li><figure>${r.stars ? `<p class="stars" role="img" aria-label="${r.stars} من 5">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</p>` : ''}<blockquote>${esc(r.text)}</blockquote><figcaption><strong>${esc(r.name)}</strong>${r.bike ? `<span>اشترى ${list.find(s => s.id === r.bike)?.ar ?? esc(r.bike)}</span>` : ''}</figcaption></figure></li>`;
const slot = `<li class="slot"><figure><p class="stars" aria-hidden="true">☆☆☆☆☆</p><blockquote>هنا هيظهر رأي عميل اشترى من المعرض، بكلامه هو.</blockquote><figcaption><strong>اسم العميل</strong><span>السكوتر اللي اشتراه</span></figcaption></figure></li>`;
const reviews = S.reviews?.length || S.demo ? `<section class="wrap reviews" id="reviews"><h2>آراء عملاء المعرض</h2><p class="lead">${S.reviews?.length ? 'كلام ناس اشترت من المعرض، زي ما كتبوه.' : 'المكان جاهز، وهيتملي بآراء عملاء المعرض الحقيقيين.'}</p><ul>${S.reviews?.length ? S.reviews.map(review).join('') : slot.repeat(3)}</ul><button class="cta" id="say">اشتريت من عندنا؟ ابعت رأيك</button></section>` : '';
const faq = qs => `<section class="wrap faq"><h2>أسئلة بتتسأل كتير</h2>${qs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')}</section>`;
const faqLd = qs => ({ '@type': 'FAQPage', mainEntity: qs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbs = (...c) => ({ '@type': 'BreadcrumbList', itemListElement: [['الرئيسية', ''], ...c].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })) });
const itemList = (name, items) => ({ '@type': 'ItemList', name, numberOfItems: items.length, itemListElement: items.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: full(s), url: abs(path(s)) })) });
// بيانات المعرض بتتكتب لجوجل لما يبقى معرض حقيقي بس
const dealer = S.demo ? [] : [{ '@type': 'MotorcycleDealer', '@id': abs('#dealer'), name: S.name, url: S.url, image: abs(`photos/og/${pic(list[0].id)}.jpg`), telephone: S.phones.map(p => `+2${p}`), address: { '@type': 'PostalAddress', streetAddress: S.address, addressLocality: S.city, addressCountry: 'EG' }, ...(S.map && { hasMap: S.map }), sameAs: Object.values(S.social).filter(Boolean) }];
const site = { '@type': 'WebSite', '@id': abs('#site'), name: S.name, url: S.url, inLanguage: 'ar-EG' };
const LICENSE = { petrol: 'أيوه. سكوتر البنزين بيترخّص في المرور كموتوسيكل ومحتاج رخصة قيادة.', electric: ELECTRIC_LICENSE };

// ---------- الرئيسية ----------
const front = list.find(s => s.id === S.front?.[0]) ?? list[0];
const [e0, p0] = [cheap('electric')[0], cheap('petrol')[0]], far = of('electric').filter(s => s.range).sort((a, b) => b.range[1] - a.range[1])[0], says = s => `${full(s)} بسعر ${s.own ? '' : 'استرشادي '}${num(s.price)} جنيه${s.py ? ` (قايمة ${s.py})` : ''}`;
const homeQs = [
  ...(e0 ? [['أرخص سكوتر كهرباء بكام؟', `أرخص سكوتر كهرباء عندنا ${says(e0)}، حسب مراجعة ${CHECKED}.`]] : []),
  ...(p0 ? [['أرخص سكوتر بنزين بكام؟', `أرخص سكوتر بنزين عندنا ${says(p0)}، حسب مراجعة ${CHECKED}.`]] : []),
  ...(far ? [['أبعد سكوتر كهرباء بيمشي كام كيلو بالشحنة؟', `${full(far)} بيمشي ${rangeOf(far)} بالشحنة الواحدة حسب بيانات البائع. المدى الفعلي بيقل مع السرعة العالية والوزن الزيادة.`]] : []),
  ...(e0 && p0 ? [['أشتري سكوتر كهرباء ولا بنزين؟', 'الكهرباء أنسب لو مشاويرك جوه المدينة وعندك مكان تشحن فيه كل يوم. البنزين أنسب لو بتسافر أو بتمشي مسافات طويلة، لأن التموين بياخد دقايق والشحن بياخد ساعات.']] : []),
  ['السكوتر محتاج رخصة؟', `سكوتر البنزين بيترخّص كموتوسيكل ومحتاج رخصة قيادة. وفي الكهرباء: ${LICENSE.electric}`],
];
const { faq: more, posts, policies } = content({ S, says, num, e0, p0, far, rangeOf });
const help = [['faq/', 'أسئلة بتتسأل كتير'], ['blog/', 'المدونة'], ...policies.map(p => [p.dir, p.nav])];
const legal = [['سجل تجاري', S.commerce], ['تسجيل ضريبي', S.tax], ['إيميل', S.email]].filter(([k, v]) => v || (S.demo && k !== 'إيميل')).map(([k, v]) => `${k}: ${v ? `<bdi>${esc(v)}</bdi>` : 'هيتكتب هنا'}`).concat('جهاز حماية المستهلك: <a href="tel:19588"><bdi>19588</bdi></a>').join(' · ');
page({ dir: '', title: `سكوترات للبيع في ${S.city} كهرباء وبنزين | ${S.name}`, desc: `${list.length} سكوتر كهرباء وبنزين بالصور والأسعار والمواصفات في ${S.city}. ابحث بالاسم، رتّب بالسعر، قارن واحسب القسط.`, img: pic(list[0].id),
  ld: [site, ...dealer, itemList(`سكوترات للبيع في ${S.city}`, list)],
  hero: front.id, body: root => `${stage(front, root, true)}
<section class="wrap shelf" id="list"><h2>كل السكوترات</h2>${grid(list, root, e0 && p0 ? true : null)}</section>
<section class="wrap" id="compare"><h2>حطهم جنب بعض</h2><p class="lead">اختار موديلين وشوف الفرق في السعر والمواصفات.</p>
<div class="pairs" id="pairs" role="group" aria-label="مقارنات جاهزة"></div>
<div class="arena">${[['a', 'الأول'], ['b', 'التاني']].map(([i, l]) => `<div class="side"><label for="${i}">${l}</label><select id="${i}"></select><img id="i${i}" alt="" width="560" height="400" loading="lazy"><strong id="p${i}"></strong></div>`).join('<button class="swap" id="swap" type="button" aria-label="بدّل مكان السكوترين"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/></svg></button>')}</div>
<div class="wins" aria-live="polite">${['a', 'b'].map(i => `<div id="w${i}"></div>`).join('')}</div>
<label class="only"><input type="checkbox" id="only"> اعرض الفروق بس</label>
<table id="table"></table></section>
${list.some(s => s.price) ? pay() : ''}
${reviews}` });

// ---------- كهرباء / بنزين ----------
for (const f of ['electric', 'petrol']) {
  rmSync(f, { recursive: true, force: true }); const items = cheap(f); if (!items.length) continue; const [lo, hi] = [items[0], items.findLast(s => s.price) ?? items[0]], t = FUEL[f];
  const intro = f === 'electric' ? `${items.length} سكوتر كهرباء من ${num(lo.price)} لـ${num(hi.price)} جنيه. الأرخص ${lo.ar}، والأبعد في الشحنة ${far.ar}: ${rangeOf(far)}.` : `${items.length} سكوتر بنزين من ${num(lo.price)} لـ${num(hi.price)} جنيه. الأرخص ${lo.ar}، والأقوى ${[...items].sort((a, b) => (b.hp ?? 0) - (a.hp ?? 0))[0].ar}.`;
  page({ dir: `${f}/`, title: `سكوتر ${t} للبيع في ${S.city}: الأسعار والمواصفات | ${S.name}`, desc: `${intro} صور ومواصفات كاملة وحساب القسط.`, img: pic(lo.id), extra: ' class="plain"',
    ld: [site, crumbs([`سكوتر ${t}`, `${f}/`]), itemList(`سكوتر ${t} في ${S.city}`, items)],
    body: root => `<section class="wrap shelf" id="list"><nav class="crumbs" aria-label="مسار الصفحة"><a href="${root}">الرئيسية</a> / <span>سكوتر ${t}</span></nav><h1>سكوتر ${t} في ${esc(S.city)}</h1><p class="lead">${intro}</p>${grid(items, root, false)}
<details class="all-prices"><summary>كل أسعار سكوتر ${t} في جدول واحد</summary><table class="rows"><caption>أسعار ومواصفات سكوتر ${t}، ${CHECKED}</caption><thead><tr><th scope="col">الموديل</th><th scope="col">السعر</th><th scope="col">الموتور</th><th scope="col">${f === 'electric' ? 'المدى' : 'القوة'}</th></tr></thead><tbody>${items.map(s => `<tr><th scope="row"><a href="${root}${path(s)}">${s.ar}</a></th><td>${s.price ? `${num(s.price)} جنيه` : NOPRICE}</td><td>${motor(s) || 'اسأل المعرض'}</td><td>${(f === 'electric' ? rangeOf(s) : s.hp && `${s.hp} حصان`) || 'اسأل المعرض'}</td></tr>`).join('')}</tbody></table></details></section>` });
}

// ---------- جدول المواصفات: بطاقة لكل مجموعة، واللي مش متصنّف أو لوحده في مجموعته بينزل في البيانات العامة ----------
const ico = d => NAV.electric.replace(/<path.*\/>/, `<path d="${d}"/>`);
const GROUPS = [
  ['الموتور والأداء', ico('M4 17a8.500 8.500 0 1 1 16 0M12 14.500l4-5M12 14.500h.01'), ['الموتور', 'السعة الفعلية', 'القوة', 'أقصى قدرة للموتور', 'العزم', 'السرعة القصوى', 'التبريد', 'نظام الوقود', 'استهلاك البنزين', 'تانك البنزين']],
  ['البطارية والشحن', NAV.electric, ['المدى بالشحنة', 'وقت الشحن', 'البطارية', 'ضمان البطارية']],
  ['المقاسات والوزن', ico('M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2'), ['الوزن', 'أقصى حمولة', 'ارتفاع الكرسي', 'الارتفاع عن الأرض', 'الطول × العرض × الارتفاع', 'الطول × العرض', 'بين العجلتين', 'العجل', 'الكاوتش', 'الكاوتش الأمامي', 'الكاوتش الخلفي']],
  ['الأمان والتجهيزات', ico('M12 3l7.500 3v5.500c0 4.500-3 7.700-7.500 9.500-4.500-1.800-7.500-5-7.500-9.500V6zM8.500 12l2.500 2.500 4.500-5'), ['الفرامل', 'الأمان', 'الإضاءة', 'الشاشة', 'الرجوع للخلف', 'إضافات']]];
const sheet = rows => {
  const sets = GROUPS.map(([t, i, keys]) => [t, i, rows.filter(r => keys.includes(r[0])).sort((a, b) => keys.indexOf(a[0]) - keys.indexOf(b[0]))]).filter(g => g[2].length > 1), used = new Set(sets.flatMap(g => g[2]));
  return `<div class="sheet">${[...sets, ['بيانات عامة', ico('M12 11v5.500M12 7.500h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'), rows.filter(r => !used.has(r))]].map(([t, i, rs]) => `<table><caption>${i}${t}</caption><tbody>${rs.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${String(v).replace(/^([\d.,]+) (\D+)$/, '<b>$1</b> $2')}</td></tr>`).join('')}</tbody></table>`).join('')}</div>`;
};

// ---------- صفحة كل سكوتر ----------
rmSync('scooters', { recursive: true, force: true });
for (const s of list) {
  const name = full(s), t = FUEL[s.fuel], word = s.own ? '' : 'الاسترشادي ';
  const rows = [['الماركة', s.brand], ['الموديل', s.name], ['بيشتغل بـ', t], ['الموتور', motor(s)], ['القوة', s.hp && `${s.hp} حصان`], ['السرعة القصوى', s.speed && `${s.speed} كم/س`], ['المدى بالشحنة', rangeOf(s)], ['وقت الشحن', s.charge], ['استهلاك البنزين', s.use && `${s.use} لتر لكل 100 كم`], ['تانك البنزين', s.tank && `${s.tank} لتر`], ['الوزن', s.kg && `${s.kg} كيلو`], ['ارتفاع الكرسي', s.seat && `${s.seat} مم`], ['أقصى حمولة', s.load && `${s.load} كيلو`], ...s.more, ['الألوان في الصور', PHOTOS[s.id].map(c => c.n).join('، ')]].filter(r => r[1]);
  const qs = [[`سعر ${name} كام؟`, s.price ? `سعر ${name} ${word}${num(s.price)} جنيه${s.own ? '' : ` حسب ${s.py ? `قايمة أسعار ${s.py}` : `مراجعة ${CHECKED}`}، والسعر النهائي بيتأكد في المعرض`}.` : `ملقيناش سعر مصري معلن ومؤكد لـ${name} لحد ${CHECKED}. ابعت للمعرض على واتساب وهيقولك السعر والمتاح.`],
    ...(s.range ? [[`${s.ar} بيمشي كام كيلو بالشحنة؟`, `${rangeOf(s)} بالشحنة الواحدة حسب بيانات البائع، وبيقل مع السرعة العالية والوزن الزيادة.`]] : []), ...(s.charge ? [[`شحن ${s.ar} بياخد قد إيه؟`, `من ${s.charge} للشحنة الكاملة.`]] : []),
    ...(s.use ? [[`${s.ar} بيصرف بنزين قد إيه؟`, `حوالي ${s.use} لتر لكل 100 كيلو، يعني التانك (${s.tank} لتر) يكفي نظريًا حوالي ${num(Math.round(s.tank / s.use * 100 / 10) * 10)} كيلو.`]] : []),
    ...(s.speed ? [[`سرعة ${s.ar} كام؟`, `السرعة القصوى المعلنة لحد ${s.speed} كم/س.`]] : []), [`${s.ar} محتاج رخصة؟`, LICENSE[s.fuel]]];
  const far2 = x => s.price && x.price ? Math.abs(x.price - s.price) : 1e7 + (x.kind !== s.kind) * 1e6 + Math.abs((x.cc ?? x.watt ?? 0) - (s.cc ?? s.watt ?? 0));
  const near = list.filter(x => x !== s).sort((a, b) => (a.fuel !== s.fuel) - (b.fuel !== s.fuel) || far2(a) - far2(b)).slice(0, 4);
  const facts = [s.hp && `${s.hp} حصان`, s.speed && `سرعة ${s.speed} كم/س`, s.range && `مدى ${rangeOf(s)}`, s.tank && `تانك ${s.tank} لتر`].filter(Boolean).slice(0, 3);
  page({ dir: path(s), id: s.id, hero: s.id, title: `سعر ومواصفات سكوتر ${name} | ${S.name}`, desc: `سكوتر ${name} ${s.fuel === 'petrol' ? 'بنزين ' : ''}${s.price ? `بسعر ${s.own ? '' : 'استرشادي '}${num(s.price)} جنيه ` : ''}في ${S.city}. ${facts.length ? `${facts.join('، ')}. ` : ''}${s.price ? 'صور ومواصفات وحساب القسط.' : 'شوف الصور والمواصفات واسأل المعرض عن السعر والمتاح.'}`, img: pic(s.id),
    ld: [site, crumbs([`سكوتر ${t}`, `${s.fuel}/`], [name, path(s)]), { '@type': 'Product', '@id': abs(`${path(s)}#product`), name: `سكوتر ${name}`, alternateName: `${s.brand} ${s.name}`, description: s.about, category: `سكوتر ${t}`, brand: { '@type': 'Brand', name: s.brand }, image: PHOTOS[s.id].flatMap(c => Object.values(c.views)).map(v => abs(`photos/og/${v}.jpg`)), url: abs(path(s)),
      additionalProperty: rows.slice(3).map(([name, value]) => ({ '@type': 'PropertyValue', name, value: String(value) })),
      ...(s.own && !S.demo && { offers: { '@type': 'Offer', price: s.price, priceCurrency: 'EGP', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url: abs(path(s)), seller: { '@id': abs('#dealer') } } }) }, faqLd(qs)],
    body: root => `${stage(s, root)}
<section class="wrap about"><nav class="crumbs" aria-label="مسار الصفحة"><a href="${root}">الرئيسية</a> / <a href="${root}${s.fuel}/">سكوتر ${t}</a> / <span>${s.ar}</span></nav><h2>${name}: الخلاصة</h2><p class="lead">${s.about}</p>
<div class="duo why"><div><h3>يعجبك فيه</h3><ul>${s.good.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h3>خد بالك</h3><ul>${s.note.map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>
<section class="wrap"><h2>كل المواصفات</h2>${sheet(rows)}</section>
${s.price ? pay(true) : ''}
${faq(qs)}
<section class="wrap shelf"><h2>قريب منه</h2><ul class="grid near">${near.map(x => card(x, root)).join('\n')}</ul></section>` });
}

// ---------- الأسئلة والمدونة والسياسات ----------
const day = d => new Date(d).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const trail = (root, ...c) => `<nav class="crumbs" aria-label="مسار الصفحة"><a href="${root}">الرئيسية</a>${c.map(([t, d]) => ` / ${d ? `<a href="${root}${d}">${t}</a>` : `<span>${t}</span>`}`).join('')}</nav>`;
const parts = (ps, root) => ps.map(([h, t]) => `<h2>${h}</h2>${t}`).join('\n').replaceAll('{root}', root), info = { img: pic(list[0].id), extra: ' class="plain"' };
const groups = [['قبل ما تختار', homeQs.slice(0, -1)], ...more.map(([h, qs]) => [h, h === 'الترخيص' ? [homeQs.at(-1), ...qs] : qs])];
page({ ...info, dir: 'faq/', title: `أسئلة بتتسأل كتير عن السكوترات في ${S.city} | ${S.name}`, desc: 'إجابات قصيرة عن أسعار السكوترات والتقسيط والترخيص والضمان والاسترجاع، والفرق بين الكهرباء والبنزين قبل ما تشتري.', ld: [site, crumbs(['أسئلة بتتسأل كتير', 'faq/']), faqLd(groups.flatMap(g => g[1]))],
  body: root => `<section class="wrap shelf doc">${trail(root, ['أسئلة بتتسأل كتير'])}<h1>أسئلة بتتسأل كتير</h1>${groups.map(([h, qs]) => `<h2>${h}</h2>${qs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('\n')}</section>` });
rmSync('blog', { recursive: true, force: true });
page({ ...info, dir: 'blog/', title: `مدونة السكوترات: نصايح قبل الشراء وبعده | ${S.name}`, desc: 'مقالات قصيرة تساعدك تختار سكوتر كهرباء أو بنزين، وتفهم الترخيص، وتراجع السكوتر قبل ما تستلمه من المعرض.', ld: [site, crumbs(['المدونة', 'blog/']), { '@type': 'Blog', name: `مدونة ${S.name}`, url: abs('blog/') }],
  body: root => `<section class="wrap shelf doc">${trail(root, ['المدونة'])}<h1>المدونة</h1><p class="lead">نصايح قصيرة قبل ما تشتري وبعد ما تستلم.</p><ul class="posts">${posts.map(p => `<li><h2><a href="${p.slug}/">${p.title}</a></h2><p>${p.desc}</p><time datetime="${p.date}">${day(p.date)}</time></li>`).join('')}</ul></section>` });
for (const p of posts) page({ ...info, dir: `blog/${p.slug}/`, title: `${p.title} | ${S.name}`, desc: p.desc, ld: [site, crumbs(['المدونة', 'blog/'], [p.title, `blog/${p.slug}/`]), { '@type': 'BlogPosting', headline: p.title, description: p.desc, datePublished: p.date, inLanguage: 'ar-EG', url: abs(`blog/${p.slug}/`), image: abs(`photos/og/${info.img}.jpg`), author: { '@type': 'Organization', name: S.name, url: S.url } }],
  body: root => `<article class="wrap shelf doc">${trail(root, ['المدونة', 'blog/'], [p.title])}<h1>${p.title}</h1><time datetime="${p.date}">${day(p.date)}</time><p class="lead">${p.lead}</p>${parts(p.parts, root)}</article>` });
for (const p of policies) page({ ...info, dir: p.dir, title: `${p.title} | ${S.name}`, desc: p.desc, ld: [site, crumbs([p.title, p.dir])],
  body: root => `<article class="wrap shelf doc">${trail(root, [p.title])}<h1>${p.title}</h1>${S.demo ? '<p class="draft">نسخة للعرض. صاحب المعرض لازم يراجعها ويوافق عليها قبل ما الموقع يتفتح للزباين.</p>' : ''}<p class="lead">${p.lead}</p>${parts(p.parts, root)}</article>` });

// ---------- ملفات محركات البحث والذكاء الاصطناعي ----------
const urls = ['', ...['electric', 'petrol'].filter(f => of(f).length).map(f => `${f}/`), ...list.map(path), ...help.map(h => h[0]), ...posts.map(p => `blog/${p.slug}/`)], today = new Date().toISOString().slice(0, 10);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${abs(u)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('sw.js', readFileSync('js/sw.src.js', 'utf8').replace('PHOTOS', JSON.stringify((S.front ?? []).map(i => Object.values(PHOTOS[i][0].views)).flatMap(v => [...v.map(x => `photos/r/${x}.webp`), `photos/h/${v[0]}.webp`]))).replace('VERSION', createHash('md5').update(['style.css', 'shop.js', ...readdirSync('js').map(f => `js/${f}`)].map(f => readFileSync(f)).join('') + readdirSync('photos/h').map(f => f + statSync(`photos/h/${f}`).size)).digest('hex').slice(0, 8)));
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
writeFileSync('llms.txt', `# ${S.name}\n\n> سكوترات كهرباء وبنزين في ${S.city}، مصر. الأسعار بالجنيه المصري${list.every(s => s.own) ? '' : ' واسترشادية'}، آخر مراجعة ${CHECKED}.${S.demo ? ' الموقع نسخة تجريبية.' : ''}\n\n${['electric', 'petrol'].filter(f => of(f).length).map(f => `## سكوتر ${FUEL[f]}\n\n${cheap(f).map(s => `- [${full(s)} (${s.brand} ${s.name})](${abs(path(s))}): ${s.price ? `${num(s.price)} جنيه${s.py ? ` (${s.py})` : ''}` : 'السعر من المعرض'}. ${s.about}`).join('\n')}`).join('\n\n')}\n\n## معلومات ومساعدة\n\n${[...help.map(([d, t]) => [d, t]), ...posts.map(p => [`blog/${p.slug}/`, p.title])].map(([d, t]) => `- [${t}](${abs(d)})`).join('\n')}\n`);
console.log(`✓ ${urls.length} صفحة`);
