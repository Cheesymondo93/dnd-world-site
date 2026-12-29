/* Offer to Keys: sums, dates, merging and Word files. No page code in here, so it can be tested on its own. */
(function () {
const O = window.OTK;
/* ---------- dates (plain YYYY-MM-DD strings, worked out in UTC) ---------- */
const HOLS = new Set(['2025-12-25','2025-12-26','2026-01-01','2026-04-03','2026-04-06','2026-05-04','2026-05-25','2026-08-31','2026-12-25','2026-12-28',
  '2027-01-01','2027-03-26','2027-03-29','2027-05-03','2027-05-31','2027-08-30','2027-12-27','2027-12-28',
  '2028-01-03','2028-04-14','2028-04-17','2028-05-01','2028-05-29','2028-08-28','2028-12-25','2028-12-26']);
const D = s => new Date(s + 'T00:00:00Z'), iso = d => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const addMonths = (s, n) => { const d = D(s), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); d.setUTCDate(Math.min(day, last)); return iso(d); };
const isWD = s => { const w = D(s).getUTCDay(); return w > 0 && w < 6 && !HOLS.has(s); };
const addWD = (s, n) => { const step = n < 0 ? -1 : 1; let left = Math.abs(n); while (left) { s = addDays(s, step); if (isWD(s)) left--; } return s; };
const diff = (a, b) => Math.round((D(b) - D(a)) / 864e5);
const today = () => { const d = new Date(); return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10); };
const fmt = (s, short) => s ? D(s).toLocaleDateString('en-GB', short ? { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' } : { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }) : '';

/* When is a step due? Returns null until the date it hangs on is known. */
function dueDate(due, dates, wales) {
  if (!due) return null; const [k, n] = due, x = dates || {};
  if (k === 'comp') return x.comp ? (n ? addWD(x.comp, n) : x.comp) : null;
  if (k === 'searchexp') return x.searched ? addMonths(x.searched, 6) : null;
  if (k === 'offerexp') return x.offer || null;
  if (k === 'prio') return x.os1 ? addWD(x.os1, 30) : null;
  if (!x.comp) return null;
  return { cgt: addDays(x.comp, 60), tax: addDays(x.comp, wales ? 30 : 14), fr: addMonths(x.comp, 2), notice: addMonths(x.comp, 1) }[k] || null;
}

/* ---------- tax ---------- */
const SDLT = [[125000, 0], [250000, 2], [925000, 5], [1500000, 10], [Infinity, 12]];
const FTB = [[300000, 0], [500000, 5]];
const LTT = [[225000, 0], [400000, 6], [750000, 7.5], [1500000, 10], [Infinity, 12]];
const LTTH = [[180000, 5], [250000, 8.5], [400000, 10], [750000, 12.5], [1500000, 15], [Infinity, 17]];
function tax(price, o) {
  o = o || {}; price = Math.max(0, +price || 0); let bands, name, notes = [], add = 0;
  if (o.wales) {
    name = 'Land Transaction Tax'; const hi = o.additional && price >= 40000; bands = hi ? LTTH : LTT;
    if (hi) notes.push('Higher rates, because the buyer will own another home.');
    if (o.ftb) notes.push('Wales has no first-time buyer relief. The nil band is £225,000 for everyone paying main rates.');
  } else {
    name = 'Stamp Duty Land Tax'; bands = SDLT;
    if (o.ftb && !o.additional) { if (price <= 500000) { bands = FTB; notes.push('First-time buyer relief applied.'); } else notes.push('No first-time buyer relief: the price is over £500,000.'); }
    if (o.additional && price >= 40000) { add += 5; notes.push('Includes the 5% surcharge for owning another home. It can be claimed back if the old main home is sold within three years.'); }
    if (o.nonres && price >= 40000) { add += 2; notes.push('Includes the 2% surcharge for buyers living outside the UK.'); }
  }
  let from = 0, total = 0; const rows = [];
  for (const [to, r] of bands) { if (price <= from) break; const slice = Math.min(price, to) - from, rate = r + add, t = slice * rate / 100; rows.push({ from, to: Math.min(price, to), rate, tax: t }); total += t; from = to; }
  return { name, total: Math.floor(total + 1e-6), rows, notes };
}
/* Land Registry scale 1: [up to, whole title online, everything else] */
const SCALE1 = [[80000, 20, 45], [100000, 40, 95], [200000, 100, 230], [500000, 150, 330], [1000000, 295, 655], [Infinity, 500, 1105]];
const regFee = (price, o) => { const r = SCALE1.find(b => (+price || 0) <= b[0]); return (o && (o.unreg || o.part || o.newlease)) ? r[2] : r[1]; };

function buyFigures(s) {
  const m = s.money || {}, n = k => +m[k] || 0, price = +s.price || 0, has = k => s.x.includes(k);
  const t = tax(price, { wales: s.wales, ftb: has('ftb'), additional: has('additional'), nonres: has('nonres') });
  const fee = regFee(price, { unreg: !s.reg, part: has('part'), newlease: has('newbuild') && s.ten === 'L' });
  const deposit = m.depAmt !== undefined && m.depAmt !== '' ? n('depAmt') : Math.round(price * (m.depPct === undefined || m.depPct === '' ? 10 : n('depPct')) / 100);
  const vat = n('legal') * .2, costs = t.total + fee + n('legal') + vat + n('searches') + n('other'), loan = Math.max(0, n('loan') - n('loanFees'));
  return { t, fee, deposit, vat, costs, loan, total: price + costs, balance: price + costs - loan - deposit, own: price + costs - loan };
}
function sellFigures(s) {
  const m = s.money || {}, n = k => +m[k] || 0, price = +s.price || 0, agent = price * n('agentPct') / 100, agentVat = agent * .2, vat = n('legal') * .2;
  const out = n('redeem') + n('second') + agent + agentVat + n('legal') + vat + n('other');
  return { agent, agentVat, vat, out, net: price - out };
}
/* Standard conditions: daily compensation for lateness at the contract rate */
const lateCost = (amount, rate, days) => (+amount || 0) * (+rate || 0) / 100 / 365 * (+days || 0);

/* ---------- merging ---------- */
function merge(body, vals, flags) {
  let prev; const re = /\{\{([#^])([\w]+)\}\}([\s\S]*?)\{\{\/\2\}\}/;
  let t = body; for (let i = 0; i < 400 && re.test(t); i++) t = t.replace(re, (_, k, f, inner) => (!!flags[f] === (k === '#')) ? inner : '');
  const parts = [], gaps = []; let last = 0;
  t.replace(/\{\{\s*([\w]+)\s*\}\}/g, (m0, k, at) => { if (at > last) parts.push({ t: t.slice(last, at) }); const v = vals[k];
    if (v !== undefined && v !== null && String(v).trim() !== '') parts.push({ t: String(v), k }); else { parts.push({ t: '[' + label(k) + ']', k, gap: true }); if (!gaps.includes(k)) gaps.push(k); }
    last = at + m0.length; return ''; });
  if (last < t.length) parts.push({ t: t.slice(last) });
  return { parts, gaps, text: parts.map(p => p.t).join('').replace(/\n{3,}/g, '\n\n') };
}
const label = k => { const f = (O.FIELDS || []).find(x => x[0] === k); return f ? f[1] : k.replace(/_/g, ' '); };
/* Spot a broken template before it gets used on a real file */
function lint(body, flags) {
  const out = [], open = [];
  body.replace(/\{\{([#^/])([\w]+)\}\}/g, (_, k, f) => { if (k === '/') { const i = open.lastIndexOf(f); if (i < 0) out.push('"' + f + '" is closed but never opened.'); else open.splice(i, 1); } else { open.push(f); if (flags && !flags.includes(f)) out.push('"' + f + '" is not a condition this tool knows.'); } return ''; });
  open.forEach(f => out.push('The "' + f + '" section is never closed.'));
  if ((body.match(/\{\{/g) || []).length !== (body.match(/\}\}/g) || []).length) out.push('There is an unfinished {{ or }}.');
  return [...new Set(out)];
}

/* ---------- title reading ---------- */
function readTitle(text) {
  const found = [];
  for (const [id, col, re, h, w, a, prob, enq] of O.TITLE_RULES) {
    if (re.global) { const all = [...text.matchAll(re)]; if (all.length) found.push({ id, col, h: all.length > 1 ? all.length + ' × ' + h.toLowerCase() + 's' : h, w, a, prob, enq, at: all.map(m => [m.index, m[0].length]) }); }
    else { const m = re.exec(text); if (m) found.push({ id, col, h, w, a, prob, enq, at: [[m.index, m[0].length]] }); }
  }
  const drop = new Set(); const ids = found.map(f => f.id);
  if (ids.includes('formk') || ids.includes('chargerestr')) { const g = found.find(f => f.id === 'mgmt'), o = found.find(f => f.id === 'formk' || f.id === 'chargerestr'); if (g && o && Math.abs(g.at[0][0] - o.at[0][0]) < 60) drop.add('mgmt'); }
  if (ids.includes('missingcov') && ids.includes('restcov')) found.find(f => f.id === 'restcov').h = 'Other covenants';
  const facts = {}, m1 = /title number\s*:?\s*([A-Z]{0,4}\d{2,7})/i.exec(text); if (m1) facts.title = m1[1].toUpperCase();
  const m2 = /proprietor\s*:\s*([^\n]+?)\s+of\s/i.exec(text); if (m2) facts.owner = m2[1].trim();
  const m3 = /being\s+([^\n]+?)\.?\s*(?:\n|$)/i.exec(text); if (m3) facts.addr = m3[1].replace(/\s*\($/, '').trim();
  const m4 = /term\s*:?\s*(\d{2,4})\s*years?\s*(?:\(?less[^)\n]*\)?\s*)?(?:from|commencing)[^\d\n]{0,20}(\d{1,2}(?:st|nd|rd|th)?\s+\w+\s+\d{4})/i.exec(text);
  if (m4) { const st = Date.parse(m4[2].replace(/(\d)(st|nd|rd|th)/, '$1') + ' UTC'); if (!isNaN(st)) { facts.term = +m4[1]; facts.left = Math.floor(+m4[1] - (Date.now() - st) / 31557600000); } }
  const res = found.filter(f => !drop.has(f.id));
  if (facts.left !== undefined) res.unshift({ id: 'term', col: facts.left < 85 ? 'red' : 'green', h: facts.left + ' years left on the lease', w: facts.left < 80 ? 'Under 80 years: extending already costs more, and many lenders will say no.' : facts.left < 85 ? 'Close to the 80-year line, where extending gets more expensive.' : 'A healthy length for most lenders. Check the lender\'s own minimum.', a: 'Compare with the lender\'s handbook and cost an extension.', prob: 'shortlease', enq: facts.left < 85 ? 'Please confirm whether the Seller will serve notice to extend the lease and assign its benefit to our client.' : '', at: [[m4.index, m4[0].length]] });
  const order = { red: 0, brown: 1, blue: 2, green: 3, grey: 4 }; res.sort((a, b) => order[a.col] - order[b.col]);
  return { found: res, facts };
}

/* ---------- Word files: a tiny zip reader and writer ---------- */
const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
function zip(files) {
  const enc = new TextEncoder(), out = [], cen = []; let off = 0;
  const head = (sig, n, d, extra) => { const b = new Uint8Array(sig === 0x04034b50 ? 30 : 46), v = new DataView(b.buffer); v.setUint32(0, sig, true); let p = 4; if (sig === 0x02014b50) { v.setUint16(p, 20, true); p += 2; }
    v.setUint16(p, 20, true); v.setUint16(p + 2, 0x800, true); v.setUint16(p + 8, 0x21, true); v.setUint32(p + 10, crc(d), true); v.setUint32(p + 14, d.length, true); v.setUint32(p + 18, d.length, true); v.setUint16(p + 22, n.length, true); if (sig === 0x02014b50) v.setUint32(42, extra, true); return b; };
  for (const [name, txt] of files) { const n = enc.encode(name), d = enc.encode(txt), h = head(0x04034b50, n, d); out.push(h, n, d); cen.push(head(0x02014b50, n, d, off), n); off += h.length + n.length + d.length; }
  const size = cen.reduce((a, b) => a + b.length, 0), e = new Uint8Array(22), v = new DataView(e.buffer); v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, size, true); v.setUint32(16, off, true);
  const all = [...out, ...cen, e], r = new Uint8Array(all.reduce((a, b) => a + b.length, 0)); let p = 0; for (const b of all) { r.set(b, p); p += b.length; } return r;
}
const xe = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '');
function docx(text) {
  const p = text.split('\n').map(l => '<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r><w:t xml:space="preserve">' + xe(l) + '</w:t></w:r></w:p>').join('');
  return zip([['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ['word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['word/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="en-GB"/></w:rPr></w:rPrDefault></w:docDefaults></w:styles>'],
    ['word/document.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + p + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1304" w:bottom="1440" w:left="1304" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>']]);
}
async function readDocx(buf) {
  const b = new Uint8Array(buf), v = new DataView(buf); let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('That does not look like a Word file.');
  let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true);
  for (let i = 0; i < n; i++) {
    const m = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl)), lo = v.getUint32(p + 42, true);
    if (name === 'word/document.xml') {
      const s = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true), raw = b.subarray(s, s + cs);
      const xml = m === 0 ? new TextDecoder().decode(raw) : await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      return xml.replace(/<w:tab\/>/g, '\t').replace(/<w:br[^>]*\/>/g, '\n').replace(/<\/w:p>/g, '\n').replace(/<w:instrText[\s\S]*?<\/w:instrText>/g, '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/\n{3,}/g, '\n\n').trim();
    }
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  throw new Error('That Word file has no text in it.');
}
Object.assign(O, { addDays, addMonths, addWD, isWD, diff, today, fmt, dueDate, tax, regFee, buyFigures, sellFigures, lateCost, merge, lint, label, readTitle, docx, readDocx });
})();
