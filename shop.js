// ملف المعرض: ده الملف الوحيد اللي بيتغيّر من معرض لمعرض. بعد أي تعديل شغّل: node build.mjs
window.SHOP = {
  demo: true, // شيلها (أو false) لما تحط بيانات معرض حقيقي
  url: 'https://amrahmed2850-ship-it.github.io/batal-scooters/', // عنوان الموقع، وغيّره لما تربط دومين
  name: 'البطل سكوترز',
  slogan: 'البطل أفعال مش كلام', // من هاشتاج المعرض
  notice: 'نموذج مقترح للمعرض، مش الموقع الرسمي',
  logo: 'logo.webp',
  city: 'المنصورة',
  whatsapp: '', // دولي بأرقام بس: 201xxxxxxxxx
  phones: ['01003383352', '01006000179'],
  address: 'شارع النخلة، أمام مطعم لبنان',
  branches: ['فرع المنصورة: شارع النخلة، أمام مطعم لبنان', 'فرع نبروه: شارع 6 أكتوبر'],
  map: 'https://www.google.com/maps?cid=13334862160910798243', // «البطل موتورز» على جوجل ماب، نفس رقم المعرض. راجع مع المعرض إنه الفرع الصح
  email: '',
  commerce: '', // رقم السجل التجاري (القانون بيطلبه)
  tax: '', // رقم التسجيل الضريبي (القانون بيطلبه)
  warranty: '', // مدة الضمان زي ما المعرض بيديها، مثال: 'سنتين أو 20,000 كيلو.' راجعها على شهادة الوكيل
  hours: 'المواعيد: اسأل المعرض',
  social: { tiktok: 'https://www.tiktok.com/@el_batalscooters', facebook: '', instagram: '' },
  // ترتيب العرض. اللي مش عندك احذفه، والسعر والحالة لو سيبتهم بياخد السعر الاسترشادي
  // موديلات الواجهة: الأحدث بس، والأول هو اللي بيفتح بيه الموقع
  front: ['k368', 'x6pro', 'e368', 'x6max', 'g368', 'x6', 'adx300', 'x6lite', 'x5pro', 'x5'],
  // سنة نزول الموديل عالميًا (من أخبار الإطلاق، مراجعة ديسمبر 2026). موديل من غير سنة مؤكدة ماتكتبوش
  year: { x6pro: 2026, x6max: 2026, x6: 2026, x6lite: 2026, k368: 2025, e368: 2025, g368: 2025, x5pro: 2025, x5: 2025, adx300: 2024 },
  // مقارنات جاهزة بضغطة، والأولى هي اللي بتظهر لوحدها
  versus: [['jet14', 'st'], ['keet', 'maximus'], ['k368', 'e368'], ['x6pro', 'x6max'], ['zontes', 'vespa']],
  stock: [
    { id: 'e368' }, { id: 'k368' }, { id: 'xroad' }, { id: 'dayun' }, { id: 'jet14' }, { id: 'keet' }, { id: 'vespa' }, { id: 'tank' },
    { id: 'zontes' }, { id: 'maximus' }, { id: 'st' }, { id: 'lancer' }, { id: 'husky' }, { id: 'g2' }, { id: 'x5pro' }, { id: 'nixon' },
    { id: 'vieste' }, { id: 'sr' }, { id: 'kit' }, { id: 'caffenero' }, { id: 'orbit' }, { id: 'avia' }, { id: 'orbit3' }, { id: 'fiddle2' },
    { id: 'fiddle3' }, { id: 'voltway' }, { id: 'fiddle4' }, { id: 'reo' }, { id: 'jet4' }, { id: 'voltlite' }, { id: 'jetx' }, { id: 'zlmax' },
    { id: 'cruisym300' }, { id: 'shamo' }, { id: 'cruisym400' }, { id: 'minib' }, { id: 'star' }, { id: 'adx300' }, { id: 'monster' }, { id: 'joymax' },
    { id: 'triguard' }, { id: 'versilia' }, { id: 'triguardx' }, { id: 'zafferano' }, { id: 'triomax' }, { id: 'xdv' }, { id: 'g1' }, { id: 'sc200' },
    { id: 'g1side' }, { id: 'dtx' }, { id: 'xciting' }, { id: 'g2s' }, { id: 'ak550' }, { id: 'g2side' }, { id: 'r8' }, { id: 'g4' },
    { id: 'marinoc' }, { id: 'g4side' }, { id: 'marinos' }, { id: 'v5' }, { id: 'hxmax' }, { id: 'v6' }, { id: 'ntorq' }, { id: 'm5pro' },
    { id: 'letbe' }, { id: 'm5mini' }, { id: 'defender' }, { id: 'e10' }, { id: 'now50' }, { id: 'pro4' }, { id: 'x3lite' }, { id: 'x3' },
    { id: 'g368' }, { id: 'xpro2' }, { id: 'e350' }, { id: 'x4lite' }, { id: 'd350' }, { id: 'x4' }, { id: 'x4pro' }, { id: 'pcx' },
    { id: 'x4pro2' }, { id: 'adv' }, { id: 'x4ultra' }, { id: 'sh' }, { id: 'x5' }, { id: 'nmax' }, { id: 'xmax' }, { id: 'x6ess' },
    { id: 'sprint' }, { id: 'x6lite' }, { id: 'gts' }, { id: 'x6' }, { id: 'liberty' }, { id: 'x6pro' }, { id: 'x6max' }, { id: 'kt4b' },
    { id: 's2' }, { id: 'ht03' }, { id: 'reddydy' }, { id: 'e25' },
    // مثال: { id: 'st', price: 82500, tag: 'آخر 2 قطع' }
  ],
  // آراء عملاء حقيقيين بس وبموافقتهم. مثال: { name: 'أحمد', bike: 'st', text: 'كلام العميل زي ما كتبه', stars: 5 }
  // فاضية + demo = بيظهر شكل المكان، فاضية من غير demo = الجزء بيختفي
  reviews: [],
  // نظام التقسيط: yearly = نسبة الفايدة السنوية الثابتة. امسح السطر لو مفيش تقسيط
  installment: { yearly: 0.25, months: [6, 12, 18, 24, 36], minDown: 0.2 },
};
