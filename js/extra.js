// مميزات البانر وفروق المقارنة. الاتنين محسوبين من بيانات الكتالوج، مفيش كلام متألف
import { num } from './data.js';
/** أهم 3 مميزات: المكتوب للموديل، ولو أقل من 3 بيكمّل من المواصفات */
export const perks = s => {
  const more = (k, v) => s.more?.some(m => m[0] === k && m[1].includes(v)), all = [...s.good];
  for (const [ok, word, text] of [[more('التبريد', 'مية'), 'مية', 'تبريد مية'], [s.load, 'بيشيل', `بيشيل لحد ${s.load} كيلو`], [more('الإضاءة', 'LED'), 'LED', 'إضاءة LED']]) if (ok && !all.some(g => g.includes(word))) all.push(text);
  return all.slice(0, 3);
};
const RULES = [['price', -1, n => `أوفر ${n} جنيه`], ['hp', 1, n => `أقوى ${n} حصان`], ['speed', 1, n => `أسرع ${n} كم/س`], ['far', 1, n => `بيمشي ${n} كم زيادة بالشحنة`], ['tank', 1, n => `تانكه أكبر ${n} لتر`], ['kg', -1, n => `أخف ${n} كيلو`]];
/** مين يكسب في إيه: [مكاسب الأول، مكاسب التاني]. الرقم الناقص عند واحد فيهم مبيتقارنش */
export const edges = (a, b) => {
  const out = [[], []], val = (s, k) => k === 'far' ? s.range?.[1] : s[k];
  for (const [k, dir, say] of RULES) { const x = val(a, k), y = val(b, k), d = x && y ? +((x - y) * dir).toFixed(1) : 0; if (d) out[d > 0 ? 0 : 1].push(say(num(Math.abs(d)))); }
  return out;
};
