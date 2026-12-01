// Impact de la mise à jour Google de novembre 2026 (pages IA en masse) sur SHIFT : 2 fenêtres de 7 jours.
// Lancer : node --env-file=.env.local scripts/gsc-core-update-impact.mjs [avantDébut avantFin aprèsDébut aprèsFin]
import { google } from 'googleapis';
const o = new google.auth.OAuth2(process.env.GSC_CLIENT_ID, process.env.GSC_CLIENT_SECRET);
o.setCredentials({ refresh_token: process.env.GSC_REFRESH_TOKEN });
const sc = google.searchconsole({ version: 'v1', auth: o });
const SITE = 'sc-domain:ksashiftobservatory.online';
const [a1, a2, b1, b2] = process.argv.slice(2).length === 4 ? process.argv.slice(2) : ['2026-11-03', '2026-11-09', '2026-11-23', '2026-11-29'];
const q = async (s, e, dims, extra = {}) => (await sc.searchanalytics.query({ siteUrl: SITE, requestBody: { startDate: s, endDate: e, dimensions: dims, rowLimit: 5000, ...extra } })).data.rows ?? [];
const tot = (rows) => rows.reduce((t, r) => ({ c: t.c + r.clicks, i: t.i + r.impressions }), { c: 0, i: 0 });
const kind = (u) => /\/job\//.test(u) ? 'métier' : /\/(rankings|sector|saudization-tracker)/.test(u) ? 'pages 15/11' : /\/(pulse|blog|news|article)/.test(u) ? 'articles' : 'autres';
const lang = (u) => (u.match(/\.online\/(en|fr|ar)(\/|$)/) || [, 'autre'])[1];
const pA = await q(a1, a2, ['page']), pB = await q(b1, b2, ['page']);
const cA = await q(a1, a2, ['country']), cB = await q(b1, b2, ['country']);
const pct = (x, y) => y ? `${Math.round((x - y) / y * 100)} %` : 'n/d';
const TA = tot(pA), TB = tot(pB);
console.log(`AVANT ${a1}→${a2} : ${TA.c} clics, ${TA.i} impressions, ${pA.length} pages vues`);
console.log(`APRÈS ${b1}→${b2} : ${TB.c} clics, ${TB.i} impressions, ${pB.length} pages vues (impressions ${pct(TB.i, TA.i)}, clics ${pct(TB.c, TA.c)})`);
const sa = cA.find(r => r.keys[0] === 'sau'), sb = cB.find(r => r.keys[0] === 'sau');
console.log(`Arabie saoudite : avant ${sa?.clicks ?? 0} clics / ${sa?.impressions ?? 0} impr. ; après ${sb?.clicks ?? 0} / ${sb?.impressions ?? 0}`);
for (const [nom, f] of [['TYPE', kind], ['LANGUE', lang]]) {
  const g = (rows) => { const m = {}; for (const r of rows) { const k = f(r.keys[0]); m[k] ??= { c: 0, i: 0, n: 0 }; m[k].c += r.clicks; m[k].i += r.impressions; m[k].n++; } return m; };
  const A = g(pA), B = g(pB);
  console.log(`\nPAR ${nom}`);
  for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) console.log(`  ${k}: impr ${A[k]?.i ?? 0} → ${B[k]?.i ?? 0} (${pct(B[k]?.i ?? 0, A[k]?.i ?? 0)}), clics ${A[k]?.c ?? 0} → ${B[k]?.c ?? 0}, pages ${A[k]?.n ?? 0} → ${B[k]?.n ?? 0}`);
}
const mA = Object.fromEntries(pA.map(r => [r.keys[0], r])), mB = Object.fromEntries(pB.map(r => [r.keys[0], r]));
const chutes = Object.keys(mA).filter(u => mA[u].impressions >= 30).map(u => ({ u, a: mA[u].impressions, b: mB[u]?.impressions ?? 0 })).filter(x => x.b < 0.8 * x.a).sort((x, y) => (y.a - y.b) - (x.a - x.b));
console.log(`\nPAGES EN CHUTE > 20 % (au moins 30 impressions avant) : ${chutes.length}`);
chutes.slice(0, 15).forEach(x => console.log(`  ${x.a} → ${x.b}  ${x.u.replace('https://www.ksashiftobservatory.online', '')}`));
const hausses = Object.keys(mB).filter(u => mB[u].impressions >= 30).map(u => ({ u, a: mA[u]?.impressions ?? 0, b: mB[u].impressions })).filter(x => x.b > 1.2 * x.a).sort((x, y) => (y.b - y.a) - (x.b - x.a));
console.log(`PAGES EN HAUSSE > 20 % : ${hausses.length}`);
hausses.slice(0, 8).forEach(x => console.log(`  ${x.a} → ${x.b}  ${x.u.replace('https://www.ksashiftobservatory.online', '')}`));
