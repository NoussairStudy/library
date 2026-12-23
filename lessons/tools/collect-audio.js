// Collect every French string a lesson can play. Usage: node collect-audio.js content.js > texts.json
const fs = require("fs"), vm = require("vm");
const code = fs.readFileSync(process.argv[2], "utf8") + "\n;this.__L = LESSON;";
const ctx = {}; vm.createContext(ctx); vm.runInContext(code, ctx);
const L = ctx.__L;
const out = new Map();
const dec = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
function add(t, v) { t = dec(String(t)); if (t && !out.has(t)) out.set(t, v || "f"); }
function scan(h) {
  if (!h || typeof h !== "string") return;
  for (const m of h.matchAll(/<span class=['"]fr['"]>([\s\S]*?)<\/span>/g)) add(m[1]);
  for (const m of h.matchAll(/data-say=['"]([^'"]+)['"]/g)) add(m[1]);
}
[L.introHtml, L.aboutHtml, L.breakHtml].forEach(scan);
L.canSay.forEach(scan);
L.stages.forEach(st => {
  scan(st.exam);
  (st.blocks || []).forEach(b => {
    ["html", "q", "exp", "intro", "prompt"].forEach(k => scan(b[k]));
    if (b.o) b.o.forEach(scan);
    if (b.t === "listen") b.lines.forEach(l => add(l.fr, l.v));
    if (b.t === "write") add(b.model);
    if (b.t === "type") { add(b.a[0]); (b.alt || []).forEach(x => add(x)); }
    if (b.t === "order") add(b.w.join(" "));
    if (b.t === "gaps") { const p = b.text.split("___"); let s = ""; p.forEach((x, i) => { s += x; if (i < b.a.length) s += b.a[i][0]; }); add(s.replace(/\n/g, " ")); }
  });
});
Object.values(L.recorders || {}).forEach(r => r.questions.forEach(q => { add(q.q); add(q.model); }));
add("Bravo ! On continue.");
process.stdout.write(JSON.stringify([...out].map(([t, v]) => ({ t, v })), null, 1));
