// Collect every French string a lesson can play. Usage: node collect-audio.js content.js > texts.json
const fs = require("fs"), vm = require("vm");
const code = fs.readFileSync(process.argv[2], "utf8") + "\n;this.__L = LESSON;";
const ctx = {}; vm.createContext(ctx); vm.runInContext(code, ctx);
const out = new Map();
const RAW = ctx.__L;
// Content can hold {tcf:..., tef:...} variants and exam-only stages/blocks: collect both exams.
const isVar = v => v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length && Object.keys(v).every(k => k === "tcf" || k === "tef");
const res = (v, ex) => isVar(v) ? res(v[ex], ex) : Array.isArray(v) ? v.map(x => res(x, ex)) : (v && typeof v === "object") ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, res(x, ex)])) : v;
for (const EX of ["tcf", "tef"]) {
const L = res(RAW, EX);
L.stages = L.stages.filter(st => !st.exam_only || st.exam_only === EX);
L.stages.forEach(st => { if (st.blocks) st.blocks = st.blocks.filter(b => !b.exam || b.exam === EX); });

const dec = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
function add(t, v) { t = dec(String(t)); if (t && !out.has(t)) out.set(t, v || "f"); }
function scan(h) {
  if (!h || typeof h !== "string") return;
  for (const m of h.matchAll(/<span class=['"]fr['"]>([\s\S]*?)<\/span>/g)) add(m[1]);
  for (const m of h.matchAll(/data-say=['"]([^'"]+)['"]/g)) add(m[1]);
}
[L.introHtml, L.aboutHtml, L.breakHtml].forEach(scan);
L.canSay.forEach(scan);
const PR = Object.values(L.practice || {});
PR.forEach(t => scan(t.rule));
L.stages.concat(PR.length ? [{ blocks: PR.flatMap(t => t.items) }] : []).forEach(st => {
  scan(st.exam);
  (st.blocks || []).forEach(b => {
    ["html", "q", "exp", "intro", "prompt"].forEach(k => scan(b[k]));
    if (b.o) b.o.forEach(scan);
    if (b.t === "listen") b.lines.forEach(l => add(l.fr, l.v));
    if (b.t === "oral") { (b.items || []).forEach(it => { add(it.fr); scan(it.cue); }); if (b.model) add(b.model); scan(b.prompt); (b.questions || []).forEach(scan); }
    if (b.t === "write") add(b.model);
    if (b.t === "type") { add(b.a[0]); (b.alt || []).forEach(x => add(x)); }
    if (b.t === "order") add(b.w.join(" "));
    if (b.t === "gaps") { const p = b.text.split("___"); let s = ""; p.forEach((x, i) => { s += x; if (i < b.a.length) s += b.a[i][0]; }); add(s.replace(/\n/g, " ")); }
  });
});
Object.values(L.recorders || {}).forEach(r => r.questions.forEach(q => { add(q.q); add(q.model); }));
}
add("Bravo ! On continue.");
process.stdout.write(JSON.stringify([...out].map(([t, v]) => ({ t, v })), null, 1));
