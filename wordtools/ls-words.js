/* LinguaSolo word tools: floating "Traduire" button + panel (search, my words, review),
   and press-and-hold / double-click translation inside lesson iframes.
   Config comes from window.LS_WT = {api, nonce, logged, lang, langs, live}. */
(function(){
"use strict";
var C = window.LS_WT || {}; if (window.__lsWT) return; window.__lsWT = 1;
var API = (C.api || "/wp-json/linguasolo/v1").replace(/\/$/, "");
var LANG = C.lang || "en";
var LANG_SET = !!C.langSet;
try { if (!C.logged){ var _l = localStorage.getItem("linguasolo:lang"); if (_l && (C.langs||{})[_l]){ LANG = _l; LANG_SET = true; } } } catch(e){}
var LANGS = C.langs || {en:"English"};
var LOCAL_KEY = "linguasolo:words";
var words = [], dict = null, dictIdx = null, dictP = null, trCache = {};

function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function norm(s){ return String(s||"").toLowerCase().replace(/[’`]/g,"'").replace(/\u0153/g,"oe").trim(); }
function plain(s){ return norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function req(method, path, body){
  var h = {"Content-Type":"application/json"}; if (C.nonce) h["X-WP-Nonce"] = C.nonce;
  return fetch(API + path, {method:method, headers:h, credentials:"same-origin", body: body ? JSON.stringify(body) : undefined})
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw j; return j; }); });
}

/* ---------- dictionary ---------- */
function loadDict(){
  if (dictP) return dictP;
  dictP = fetch(API + "/dict?v=" + encodeURIComponent(C.dictV || "1"), {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(d){
    dict = d.entries || []; dictIdx = {};
    dict.forEach(function(e, i){ var k = norm(e[0]); (dictIdx[k] = dictIdx[k] || []).push(i); var p = plain(e[0]); if (p!==k) (dictIdx[p] = dictIdx[p] || []).push(i); });
    return dict;
  }).catch(function(){ dict = []; dictIdx = {}; return dict; });
  return dictP;
}
function entry(i){ var e = dict[i]; return {fr:e[0], lemma:e[1], type:e[2], en:e[3], tr:(e[4]||{})}; }
function findFr(w){
  var k = norm(w), out = (dictIdx[k] || dictIdx[plain(w)] || []);
  return out.map(entry);
}
function searchDict(q){
  var k = norm(q), p = plain(q); if (!k) return [];
  var exact = [], start = [], part = [];
  dict.forEach(function(e, i){
    var fr = plain(e[0]), en = plain(e[3]).replace(/\([^)]*\)/g," "), nat = e[4] && LANG !== "en" && e[4][LANG] ? plain(e[4][LANG]).replace(/\([^)]*\)/g," ") : "";
    if (nat){ en = en + " ; " + nat; }
    var enWords = en.split(/[^\p{L}\p{N}'-]+/u);
    if (fr === p || enWords.indexOf(p) >= 0 || en.split(/\s*[\/;,]\s*/).indexOf(p) >= 0) exact.push(i);
    else if (fr.indexOf(p) === 0 || ((p.length > 2 || /[^\x00-\x7f]/.test(p)) && en.indexOf(p) >= 0)) start.push(i);
    else if (p.length > 3 && fr.indexOf(p) > 0) part.push(i);
  });
  return exact.concat(start, part).slice(0, 12).map(entry);
}
function live(q, from, to){
  var key = from + ">" + to + ":" + norm(q);
  if (trCache[key]) return trCache[key];
  return trCache[key] = req("GET", "/lookup?q=" + encodeURIComponent(q) + "&from=" + from + "&to=" + to).then(function(j){ return j.text || ""; });
}
function nativeOf(e){ return (LANG !== "en" && e.tr && e.tr[LANG]) || ""; }

/* ---------- word list ---------- */
function localGet(){ try { return JSON.parse(localStorage.getItem(LOCAL_KEY)) || []; } catch(e){ return []; } }
function localSet(){ try { localStorage.setItem(LOCAL_KEY, JSON.stringify(words)); } catch(e){} }
function loadWords(){
  if (!C.logged){ words = localGet(); return Promise.resolve(words); }
  return req("GET", "/words").then(function(j){
    words = j.words || [];
    var loc = localGet(); // move words saved before login
    if (loc.length){ var todo = loc.filter(function(w){ return !has(w.fr); });
      try { localStorage.removeItem(LOCAL_KEY); } catch(e){}
      if (todo.length) return req("POST", "/words", {action:"merge", words:todo}).then(function(j2){ words = j2.words || words; return words; });
    }
    return words;
  }).catch(function(){ words = localGet(); return words; });
}
function has(fr){ fr = norm(fr); return words.some(function(w){ return norm(w.fr) === fr; }); }
function addWord(w){
  if (!w || !w.fr || has(w.fr)) return Promise.resolve(false);
  w = {fr:w.fr, type:w.type||"", en:w.en||"", nat:w.nat||"", lang:LANG, ex:w.ex||"", src:w.src||lessonName(), t:Date.now(), k:0};
  words.unshift(w); refreshCount();
  if (!C.logged){ localSet(); return Promise.resolve(true); }
  return req("POST", "/words", {action:"add", word:w}).then(function(j){ words = j.words || words; refreshCount(); return true; })
    .catch(function(){ toast("Pas enregistré. Vérifiez votre connexion."); return false; });
}
function removeWord(fr){
  words = words.filter(function(w){ return norm(w.fr) !== norm(fr); }); refreshCount();
  if (!C.logged){ localSet(); return Promise.resolve(); }
  return req("POST", "/words", {action:"remove", fr:fr}).then(function(j){ words = j.words || words; refreshCount(); });
}
function markWord(fr, known){
  words.forEach(function(w){ if (norm(w.fr) === norm(fr)) w.k = known ? Math.min(5, (w.k||0)+1) : 0; });
  if (!C.logged){ localSet(); return; }
  req("POST", "/words", {action:"mark", fr:fr, known:!!known}).catch(function(){});
}
function lessonName(){
  try { var f = document.querySelector("#ls-lesson iframe"); var t = f && f.contentDocument && f.contentDocument.title; if (t) return t.split(" · ")[0].slice(0, 80); } catch(e){}
  var h = document.querySelector("h1"); return h ? h.textContent.trim().slice(0, 80) : "";
}
window.LinguaSolo = window.LinguaSolo || {};
window.LinguaSolo.addWord = addWord;
window.LinguaSolo.review = function(onlyLesson){ revOnlyLesson = onlyLesson !== false; rev = null; open("rev"); }; window.LinguaSolo.hasWord = has;

/* ---------- styles ---------- */
var CSS = ""
+ ".lswt-dock{position:fixed;right:22px;top:50%;transform:translateY(-50%);z-index:99990;display:flex;flex-direction:column;gap:10px}"
+ ".lswt-btn{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;background:#0c2048;color:#fff;border:0;border-radius:16px;padding:12px 12px 10px;font:600 13px/1.1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 22px rgba(12,32,72,.28)}"
+ ".lswt-btn:hover{background:#16306a}.lswt-btn svg{width:28px;height:28px}.lswt-btn .n{background:#e63946;border-radius:9px;padding:1px 6px;font-size:11px;margin-top:2px}"
+ ".lswt-panel{position:fixed;right:22px;top:50%;transform:translateY(-50%);width:360px;max-width:calc(100vw - 24px);height:min(620px,calc(100vh - 40px));z-index:99991;background:#fff;border:1px solid #dfe4ee;border-radius:16px;box-shadow:0 16px 48px rgba(12,32,72,.25);display:none;flex-direction:column;overflow:hidden;font:15px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}"
+ ".lswt-panel.open{display:flex}.lswt-hd{background:#0c2048;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:8px}.lswt-hd b{flex:1;font-size:16px}.lswt-x{background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 4px}"
+ ".lswt-tabs{display:flex;border-bottom:1px solid #e6eaf2}.lswt-tabs button{flex:1;background:none;border:0;padding:10px 4px;font:600 14px/1 inherit;font-family:inherit;color:#5a6478;cursor:pointer;border-bottom:3px solid transparent}.lswt-tabs button.on{color:#0c2048;border-bottom-color:#e63946}"
+ ".lswt-body{flex:1;overflow:auto;padding:14px}.lswt-ft{border-top:1px solid #e6eaf2;padding:8px 14px;font-size:13px;color:#5a6478;display:flex;align-items:center;gap:6px}.lswt-ft select{font:inherit;border:1px solid #cfd6e4;border-radius:8px;padding:3px 6px}"
+ ".lswt-dir{display:flex;gap:6px;margin-bottom:8px}.lswt-dir button{flex:1;border:1px solid #cfd6e4;background:#f5f7fb;border-radius:10px;padding:7px 4px;font:600 13px/1.2 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-dir button.on{background:#0c2048;border-color:#0c2048;color:#fff}"
+ ".lswt-in{width:100%;box-sizing:border-box;border:2px solid #cfd6e4;border-radius:12px;padding:10px 12px;font:16px/1.3 inherit;font-family:inherit}.lswt-in:focus{outline:0;border-color:#0c2048}"
+ ".lswt-r{border:1px solid #e6eaf2;border-radius:12px;padding:10px 12px;margin-top:8px;display:flex;gap:8px;align-items:flex-start}.lswt-r .w{flex:1;min-width:0}.lswt-fr{font-weight:700;color:#0c2048;font-size:17px}.lswt-ty{font-size:12px;color:#7a8396;margin-left:6px;font-weight:400}.lswt-en{color:#3b4456}.lswt-nat{color:#1d2433;font-weight:600}"
+ ".lswt-add{flex:none;border:0;background:#e63946;color:#fff;border-radius:9px;padding:6px 10px;font:700 13px/1 inherit;font-family:inherit;cursor:pointer}.lswt-add[disabled]{background:#c9d0dd;cursor:default}.lswt-del{flex:none;border:0;background:none;color:#9aa3b5;font-size:20px;cursor:pointer;line-height:1}"
+ ".lswt-s{font-size:13px;color:#7a8396;margin:10px 2px 0}.lswt-h{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#7a8396;margin:14px 2px 2px}"
+ ".lswt-card{border:2px solid #dfe4ee;border-radius:16px;padding:26px 16px;text-align:center;margin-top:6px;cursor:pointer;min-height:120px}.lswt-card .q{font-size:22px;font-weight:700;color:#0c2048}.lswt-card .a{margin-top:12px;font-size:20px;color:#1d2433}"
+ ".lswt-row{display:flex;gap:8px;margin-top:12px}.lswt-row button{flex:1;border:0;border-radius:10px;padding:10px;font:700 14px/1 inherit;font-family:inherit;cursor:pointer}.lswt-ok{background:#2a9d5c;color:#fff}.lswt-no{background:#f1f3f8;color:#1d2433}"
+ ".lswt-langs{display:flex;flex-wrap:wrap;gap:6px}.lswt-langs button{border:1px solid #cfd6e4;background:#f5f7fb;border-radius:10px;padding:8px 10px;font:600 14px/1.2 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-langs button:hover{border-color:#0c2048}"
+ ".lswt-sug{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.lswt-sug button{border:1px solid #cfd6e4;background:#fff;border-radius:16px;padding:4px 10px;font:600 13px/1.3 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-sug button.on{background:#0c2048;border-color:#0c2048;color:#fff}"
+ ".lswt-vh{border:1px solid #e6eaf2;border-radius:12px;padding:12px;margin-top:10px}.lswt-tch{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 6px}.lswt-tch button{border:0;background:#f1f3f8;border-radius:9px;padding:7px 10px;font:600 13px/1.2 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-tch button.on{background:#e63946;color:#fff}.lswt-tch button.more{background:none;color:#0c2048;text-decoration:underline}"
+ ".lswt-ct{width:100%;border-collapse:collapse;font-size:17px}.lswt-ct td{padding:8px 4px;border-bottom:1px solid #eef1f6;color:#0c2048}"
+ ".lswt-tip{position:fixed;right:118px;top:50%;transform:translateY(-50%);width:300px;z-index:99992;background:#fff;border:2px solid #0c2048;border-radius:14px;box-shadow:0 12px 36px rgba(12,32,72,.25);padding:14px;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}.lswt-tip b{color:#0c2048}"
+ "@media (max-width:900px){.lswt-tip{right:12px;left:12px;top:auto;bottom:76px;transform:none;width:auto}}"
+ ".lswt-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0c2048;color:#fff;padding:10px 16px;border-radius:10px;z-index:99999;font:14px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif}"
+ "@media (max-width:900px){.lswt-dock{top:auto;bottom:16px;right:12px;transform:none;flex-direction:row;gap:8px}.lswt-btn{flex-direction:row;padding:10px 12px;border-radius:24px}.lswt-btn svg{width:22px;height:22px}"
+ ".lswt-panel{top:auto;bottom:0;right:0;left:0;transform:none;width:auto;max-width:none;height:min(78vh,620px);border-radius:16px 16px 0 0}}";

var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h8M8 3v2M5.5 5c.8 3 3 5.5 6 7M10.5 5c-.8 3.5-3.2 6.5-6.5 8"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/></svg>';

/* ---------- panel ---------- */
var revOnlyLesson = false, dock, btn, panel, body, tab = "find", dir = "to", lastQ = "", rev = null;
function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function toast(t){ var d = el("div", "lswt-toast", esc(t)); document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2200); }
function refreshCount(){ if (!btn) return; var n = btn.querySelector(".n"); n.textContent = words.length; n.style.display = words.length ? "" : "none"; var t = panel && panel.querySelector('[data-t="list"]'); if (t) t.textContent = "Mes mots (" + words.length + ")"; }

function build(){
  var st = el("style"); st.textContent = CSS; document.head.appendChild(st);
  btn = el("button", "lswt-btn", ICON + "<span>Traduire</span><span class='n' style='display:none'>0</span>");
  btn.type = "button"; btn.setAttribute("aria-label", "Traduire un mot et voir mes mots");
  panel = el("div", "lswt-panel"); panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Traduire");
  var opts = Object.keys(LANGS).map(function(k){ return "<option value='" + esc(k) + "'" + (k===LANG?" selected":"") + ">" + esc(LANGS[k]) + "</option>"; }).join("");
  panel.innerHTML = "<div class='lswt-hd'>" + ICON.replace("<svg", "<svg width='22' height='22'") + "<b>Traduire</b><button class='lswt-x' type='button' aria-label='Fermer'>&times;</button></div>"
    + "<div class='lswt-tabs'><button type='button' data-t='find' class='on'>Chercher</button><button type='button' data-t='list'>Mes mots (0)</button><button type='button' data-t='rev'>Réviser</button></div>"
    + "<div class='lswt-body'></div>"
    + "<div class='lswt-ft'>Ma langue : <select aria-label='Ma langue'>" + opts + "</select>" + (C.logged ? "" : "<span style='margin-left:auto'>Connectez-vous pour garder vos mots</span>") + "</div>";
  dock = el("div", "lswt-dock"); dock.appendChild(btn); document.body.appendChild(dock); document.body.appendChild(panel);
  buildConj();
  body = panel.querySelector(".lswt-body");
  btn.onclick = function(){ open(tab); };
  panel.querySelector(".lswt-x").onclick = function(){ panel.classList.remove("open"); dock.style.display = ""; };
  panel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.onclick = function(){ show(b.getAttribute("data-t")); }; });
  panel.querySelector("select").onchange = function(){ setLang(this.value); show(tab); };
  document.addEventListener("keydown", function(e){ if (e.key === "Escape"){ panel.classList.remove("open"); closeConj(); dock.style.display = ""; } });
}
function setLang(l){
  if (!LANGS[l]) return; LANG = l; LANG_SET = true; C.lang = l; trCache = {};
  var sel = panel && panel.querySelector(".lswt-ft select"); if (sel) sel.value = l;
  if (C.logged) req("POST", "/prefs", {lang:l}).catch(function(){}); else try { localStorage.setItem("linguasolo:lang", l); } catch(e){}
}
function shortLang(){ return (LANGS[LANG] || "English").replace(/\s*\(.*\)$/, ""); }
/* one-time language choice: shown the first time, then saved on the account */
function chooser(doc, box, done){
  box.innerHTML = "<div class='lswt-ch'><b>Quelle est votre langue ?</b><div class='lswt-s' style='margin:2px 0 8px'>Choose your language once. Translations will appear in it. You can change it later at the bottom of the Traduire panel.</div></div>";
  var wrap = doc.createElement("div"); wrap.className = "lswt-langs";
  Object.keys(LANGS).forEach(function(k){ var b = doc.createElement("button"); b.type = "button"; b.textContent = LANGS[k];
    b.onclick = function(ev){ ev.stopPropagation(); setLang(k); done(); }; wrap.appendChild(b); });
  box.querySelector(".lswt-ch").appendChild(wrap);
}
function open(t){ closeConj(); panel.classList.add("open"); if (window.matchMedia("(max-width:900px)").matches) dock.style.display = "none"; show(t || tab); }
function show(t){
  tab = t;
  if (!LANG_SET){ panel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.classList.remove("on"); }); chooser(document, body, function(){ show(t); }); return; } panel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-t") === t); });
  if (t === "find") renderFind(); else if (t === "list") renderList(); else renderRev();
}
function langName(){ return LANGS[LANG] || "English"; }
function resultRow(e){
  var nat = nativeOf(e), d = el("div", "lswt-r");
  d.innerHTML = "<div class='w'><span class='lswt-fr'>" + esc(e.fr) + "</span><span class='lswt-ty'>" + esc(e.type) + "</span>"
    + (nat ? "<div class='lswt-nat' dir='auto'>" + esc(nat) + "</div>" : "") + "<div class='lswt-en'>" + esc(e.en) + "</div></div>";
  var a = el("button", "lswt-add", has(e.fr) ? "Ajouté" : "+ Ajouter"); a.type = "button"; a.disabled = has(e.fr);
  a.onclick = function(){ addWord({fr:e.fr, type:e.type, en:e.en, nat:nat}).then(function(ok){ a.textContent = "Ajouté"; a.disabled = true; if (ok) toast("Ajouté à mes mots"); }); };
  d.appendChild(a); return d;
}
function renderFind(){
  body.innerHTML = "";
  var dr = el("div", "lswt-dir"); var other = shortLang();
  dr.innerHTML = "<button type='button' data-d='to'>" + esc(other) + " → français</button><button type='button' data-d='from'>français → " + esc(other) + "</button>";
  dr.querySelectorAll("button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-d") === dir); b.onclick = function(){ dir = b.getAttribute("data-d"); renderFind(); }; });
  var inp = el("input", "lswt-in"); inp.type = "search"; inp.value = lastQ; inp.setAttribute("autocomplete", "off"); inp.setAttribute("enterkeyhint", "search");
  inp.placeholder = dir === "to" ? "Ex. : engineer" : "Ex. : ingénieur";
  var res = el("div");
  body.appendChild(dr); body.appendChild(inp); body.appendChild(res);
  var timer = null, seq = 0;
  function run(force){
    var q = inp.value.trim(); lastQ = q; var my = ++seq; res.innerHTML = "";
    if (!q){ res.appendChild(el("p", "lswt-s", dir === "to" ? "Type a word you want to say in French, for example your job." : "Tapez un mot français que vous ne connaissez pas.")); return; }
    loadDict().then(function(){
      if (my !== seq) return;
      var hits = searchDict(q);
      if (hits.length){ res.appendChild(el("div", "lswt-h", "Dans le cours")); hits.forEach(function(e){ res.appendChild(resultRow(e)); }); }
      if (!C.live){ if (!hits.length) res.appendChild(el("p", "lswt-s", "Ce mot n'est pas encore dans le dictionnaire du cours. (This word is not in the course dictionary yet.)")); return; }
      if (!C.logged){ if (!hits.length) res.appendChild(el("p", "lswt-s", "Connectez-vous pour la traduction automatique.")); return; }
      var box = el("div"); res.appendChild(box);
      if (hits.length && !force){ var more = el("button", "lswt-add", "Pas trouvé ? Traduction automatique"); more.type = "button"; more.style.marginTop = "10px";
        more.onclick = function(){ run(true); }; box.appendChild(more); return; }
      box.appendChild(el("p", "lswt-s", "Traduction automatique…"));
      var from = dir === "to" ? "auto" : "fr", to = dir === "to" ? "fr" : LANG;
      live(q, from, to).then(function(t){
        if (my !== seq) return; box.innerHTML = "";
        if (!t || norm(t) === norm(q)){ box.appendChild(el("p", "lswt-s", "Pas de traduction trouvée. Vérifiez l'orthographe.")); return; }
        box.appendChild(el("div", "lswt-h", "Traduction automatique"));
        var e = dir === "to" ? {fr:t, type:"", en:q} : {fr:q, type:"", en:t};
        box.appendChild(resultRow(e));
        if (dir === "to") box.appendChild(el("p", "lswt-s", "Automatic translation: check masculine and feminine forms with your teacher."));
      }).catch(function(err){ if (my !== seq) return; box.innerHTML = ""; box.appendChild(el("p", "lswt-s", (err && err.message) || "La traduction automatique ne répond pas. Réessayez plus tard.")); });
    });
  }
  inp.onkeydown = function(e){ if (e.key === "Enter"){ clearTimeout(timer); run(); } };
  inp.oninput = function(){ clearTimeout(timer); timer = setTimeout(function(){ run(); }, 450); };
  run(); setTimeout(function(){ if (!window.matchMedia("(pointer:coarse)").matches) inp.focus(); }, 30);
}
function renderList(){
  body.innerHTML = "";
  if (!words.length){ body.appendChild(el("p", "lswt-s", "Vous n'avez pas encore de mots. Dans une leçon, cliquez ou touchez un mot français, puis « + Ajouter ». (No words yet: click or tap a French word in a lesson, then + Ajouter.)")); return; }
  words.forEach(function(w){
    var d = el("div", "lswt-r");
    d.innerHTML = "<div class='w'><span class='lswt-fr'>" + esc(w.fr) + "</span><span class='lswt-ty'>" + esc(w.type) + "</span>"
      + (w.nat ? "<div class='lswt-nat' dir='auto'>" + esc(w.nat) + "</div>" : "") + "<div class='lswt-en'>" + esc(w.en) + "</div>"
      + (w.ex ? "<div class='lswt-s' style='margin:4px 0 0'>« " + esc(w.ex) + " »</div>" : "") + "</div>";
    var x = el("button", "lswt-del", "&times;"); x.type = "button"; x.title = "Retirer"; x.setAttribute("aria-label", "Retirer " + w.fr);
    x.onclick = function(){ removeWord(w.fr); d.remove(); if (!words.length) renderList(); };
    d.appendChild(x); body.appendChild(d);
  });
}
function renderRev(){
  body.innerHTML = "";
  if (!words.length){ body.appendChild(el("p", "lswt-s", "Ajoutez d'abord des mots à votre liste, puis revenez ici pour les réviser.")); return; }
  var here = lessonName(), mine = words.filter(function(w){ return w.src && w.src === here; });
  if (!rev || !rev.list.length){
    var only = revOnlyLesson && mine.length;
    var list = (only ? mine : words).slice().sort(function(a, b){ return (a.k||0) - (b.k||0) || Math.random() - .5; }).slice(0, 15);
    rev = {list:list, i:0, ok:0, only:!!only};
  }
  if (mine.length && mine.length < words.length){
    var sw = el("div", "lswt-dir");
    sw.innerHTML = "<button type='button' data-o='1'>Cette leçon (" + mine.length + ")</button><button type='button' data-o='0'>Tous mes mots (" + words.length + ")</button>";
    sw.querySelectorAll("button").forEach(function(b){ var o = b.getAttribute("data-o") === "1"; b.classList.toggle("on", o === !!rev.only);
      b.onclick = function(){ revOnlyLesson = o; rev = null; renderRev(); }; });
    body.appendChild(sw);
  }
  if (rev.i >= rev.list.length){
    body.appendChild(el("p", null, "<b>Bravo !</b> " + rev.ok + " / " + rev.list.length + " mots connus."));
    var again = el("button", "lswt-add", "Recommencer"); again.type = "button"; again.onclick = function(){ rev = null; renderRev(); }; body.appendChild(again); return;
  }
  var w = rev.list[rev.i];
  body.appendChild(el("div", "lswt-s", "Mot " + (rev.i+1) + " sur " + rev.list.length + " · Comment dit-on en français ?"));
  var card = el("div", "lswt-card", "<div class='q'>" + esc(w.nat || w.en) + "</div><div class='a' style='visibility:hidden'>" + esc(w.fr) + "</div><div class='lswt-s'>Touchez pour voir la réponse</div>");
  body.appendChild(card);
  var row = el("div", "lswt-row"); row.style.visibility = "hidden";
  row.innerHTML = "<button type='button' class='lswt-no'>À revoir</button><button type='button' class='lswt-ok'>Je sais</button>";
  body.appendChild(row);
  card.onclick = function(){ card.querySelector(".a").style.visibility = ""; card.querySelector(".lswt-s").style.display = "none"; row.style.visibility = ""; };
  row.querySelector(".lswt-ok").onclick = function(){ markWord(w.fr, true); rev.ok++; rev.i++; renderRev(); };
  row.querySelector(".lswt-no").onclick = function(){ markWord(w.fr, false); rev.i++; renderRev(); };
}


/* ---------- verb conjugation ---------- */
var CICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
var TENSES = [["pres","Présent"],["pc","Passé composé"],["imp","Imparfait"],["fut","Futur simple"],["pqp","Plus-que-parfait"],["cond","Conditionnel présent"],["subj","Subjonctif présent"],["impe","Impératif"]];
var MAIN_T = 4;
var cbtn, cpanel, cbody, conj = null, conjP = null, cIdx = null, cForms = null, cState = {q:"", v:null, t:"pres", more:false};
function loadConj(){
  if (conjP) return conjP;
  conjP = fetch(C.conjUrl || (location.origin + "/?ls_conj=1"), {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(d){
    conj = d.verbs || d; cIdx = {}; cForms = {};
    conj.forEach(function(v, i){
      cIdx[plain(v.i)] = i;
      ["pres","imp","fut","cond","subj","impe"].forEach(function(t){ (v[t]||[]).forEach(function(row){
        String(row).split(/, | \/ /).forEach(function(part){
          var w = plain(part).split(" ").pop().replace(/^[a-z]'/, "").replace(/\(e\)s?|\(es\)/g, "");
          w = w.replace(/-(toi|nous|vous)$/, "");
          if (w && w.length > 1){ var a = cForms[w] = cForms[w] || []; if (a.indexOf(i) < 0) a.push(i); }
        });
      }); });
    });
    return conj;
  }).catch(function(){ conj = []; cIdx = {}; cForms = {}; return conj; });
  return conjP;
}
function conjSearch(q){
  var p = plain(q).replace(/^(je|j'|tu|il|elle|on|nous|vous|ils|elles|que|qu')\s*/, "").replace(/^(se |s')/, ""), out = [];
  if (!p) return out;
  function push(i){ if (i != null && out.indexOf(i) < 0) out.push(i); }
  push(cIdx[plain(q)]); push(cIdx[p]); push(cIdx["se " + p]); push(cIdx["s'" + p]);
  (cForms[p] || []).forEach(push);
  conj.forEach(function(v, i){ var n = plain(v.i).replace(/^(se |s')/, ""); if (n.indexOf(p) === 0) push(i); });
  var pe = p.replace(/^to /, "");
  if (pe.length > 1) conj.forEach(function(v, i){ var en = " " + plain(v.en).replace(/[^a-z ]/g, " ").replace(/\bto /g, "") + " "; if (en.indexOf(" " + pe + " ") >= 0) push(i); });
  return out.slice(0, 10).map(function(i){ return conj[i]; });
}
function buildConj(){
  cbtn = el("button", "lswt-btn", CICON + "<span>Conjuguer</span>"); cbtn.type = "button"; cbtn.setAttribute("aria-label", "Conjuguer un verbe");
  cpanel = el("div", "lswt-panel"); cpanel.setAttribute("role", "dialog"); cpanel.setAttribute("aria-label", "Conjuguer");
  cpanel.innerHTML = "<div class='lswt-hd'>" + CICON.replace("<svg", "<svg width='22' height='22'") + "<b>Conjuguer</b><button class='lswt-x' type='button' aria-label='Fermer'>&times;</button></div>"
    + "<div class='lswt-body'></div><div class='lswt-ft' style='font-size:11px'>Conjugaisons : <a href='https://github.com/bretttolbert/verbecc' target='_blank' rel='noopener' style='color:inherit'>verbecc</a> (LGPL-3.0).</div>";
  dock.appendChild(cbtn); document.body.appendChild(cpanel);
  cbody = cpanel.querySelector(".lswt-body");
  cbtn.onclick = function(){ openConj(); };
  cpanel.querySelector(".lswt-x").onclick = function(){ closeConj(); dock.style.display = ""; };
}
function closeConj(){ if (cpanel) cpanel.classList.remove("open"); }
function openConj(verb){
  panel.classList.remove("open"); cpanel.classList.add("open");
  if (window.matchMedia("(max-width:900px)").matches) dock.style.display = "none";
  if (verb) cState.q = verb;
  renderConj();
}
window.LinguaSolo.conjugate = function(v){ openConj(v); };
function renderConj(){
  cbody.innerHTML = "";
  var inp = el("input", "lswt-in"); inp.type = "search"; inp.value = cState.q; inp.placeholder = "Un verbe : aller, suis, to go…"; inp.setAttribute("autocomplete", "off"); inp.setAttribute("enterkeyhint", "search");
  var sug = el("div", "lswt-sug"), out = el("div");
  cbody.appendChild(inp); cbody.appendChild(sug); cbody.appendChild(out);
  var timer = null;
  function run(){
    var q = inp.value.trim(); cState.q = q; sug.innerHTML = ""; out.innerHTML = "";
    if (!q){ out.appendChild(el("p", "lswt-s", "Tapez un verbe à l'infinitif (aller), une forme conjuguée (je suis) ou un verbe anglais (to go). (Type a French verb, a conjugated form or an English verb.)")); return; }
    loadConj().then(function(){
      var hits = conjSearch(q);
      if (!hits.length){ out.appendChild(el("p", "lswt-s", "Verbe introuvable. Vérifiez l'orthographe. (Verb not found: check the spelling.)")); return; }
      var cur = cState.v && hits.filter(function(h){ return h.i === cState.v; })[0] || hits[0];
      if (hits.length > 1) hits.forEach(function(h){ var b = el("button", h === cur ? "on" : "", esc(h.i)); b.type = "button";
        b.onclick = function(){ cState.v = h.i; run(); }; sug.appendChild(b); });
      showVerb(out, cur);
    });
  }
  inp.oninput = function(){ cState.v = null; clearTimeout(timer); timer = setTimeout(run, 300); };
  inp.onkeydown = function(e){ if (e.key === "Enter"){ clearTimeout(timer); run(); } };
  run(); setTimeout(function(){ if (!window.matchMedia("(pointer:coarse)").matches) inp.focus(); }, 30);
}
function showVerb(out, v){
  var meaning = v.en || "", nat = "";
  if (dict){ var e = findFr(v.i)[0]; if (e){ nat = nativeOf(e); } }
  var aux = v.only3 ? "avoir" : (v.pc && v.pc[0] ? (/ suis /.test(" " + v.pc[0] + " ") ? "être" : "avoir") : "");
  var hd = el("div", "lswt-vh");
  hd.innerHTML = "<div><span class='lswt-fr' style='font-size:22px'>" + esc(v.i) + "</span></div>"
    + (nat ? "<div class='lswt-nat' dir='auto'>" + esc(nat) + "</div>" : "") + (meaning ? "<div class='lswt-en'>" + esc(meaning) + "</div>" : "")
    + "<div class='lswt-s' style='margin:4px 0 0'>" + (v.pp ? "Participe passé : <b>" + esc(v.pp) + "</b>" : "") + (aux ? " · Auxiliaire : <b>" + aux + "</b>" : "") + "</div>";
  var add = el("button", "lswt-add", has(v.i) ? "Ajouté" : "+ Ajouter"); add.type = "button"; add.disabled = has(v.i); add.style.marginTop = "8px";
  add.onclick = function(){ addWord({fr:v.i, type:"verbe", en:meaning, nat:nat}).then(function(){ add.textContent = "Ajouté"; add.disabled = true; }); };
  hd.appendChild(add); out.appendChild(hd);
  var tabs = el("div", "lswt-tch"), avail = TENSES.filter(function(t){ return v[t[0]]; });
  if (!v[cState.t]) cState.t = "pres";
  var idx = avail.map(function(t){ return t[0]; }).indexOf(cState.t);
  if (idx >= MAIN_T) cState.more = true;
  avail.forEach(function(t, k){
    if (k >= MAIN_T && !cState.more) return;
    var b = el("button", t[0] === cState.t ? "on" : "", esc(t[1])); b.type = "button";
    b.onclick = function(){ cState.t = t[0]; out.innerHTML = ""; showVerb(out, v); }; tabs.appendChild(b);
  });
  if (avail.length > MAIN_T && !cState.more){ var m = el("button", "more", "Autres temps +"); m.type = "button"; m.onclick = function(){ cState.more = true; out.innerHTML = ""; showVerb(out, v); }; tabs.appendChild(m); }
  out.appendChild(tabs);
  var rows = v[cState.t] || [], tb = el("table", "lswt-ct");
  var who = cState.t === "impe" ? ["(tu)", "(nous)", "(vous)"] : null;
  tb.innerHTML = rows.map(function(r, k){ return "<tr><td>" + (who ? "<span class='lswt-s' style='margin:0'>" + who[k] + "</span> " : "") + esc(r) + "</td></tr>"; }).join("");
  out.appendChild(tb);
  if (v.only3) out.appendChild(el("p", "lswt-s", "Ce verbe s'utilise seulement avec « il ». (This verb is only used with « il ».)"));
  if (v.note && (cState.t === "pc" || cState.t === "pqp")) out.appendChild(el("p", "lswt-s", esc(v.note)));
  if (cState.t === "pc" && aux === "être") out.appendChild(el("p", "lswt-s", "Avec être, le participe s'accorde : elle est allée, ils sont allés. (With être, add -e for a woman and -s for plural.)"));
}

/* ---------- inside lessons: double-click / press and hold a French word ---------- */
var IFR_CSS = ".lswt-pop{position:absolute;z-index:9999;max-width:300px;min-width:230px;box-sizing:border-box;background:#fff;border:1px solid #cfd6e4;border-radius:12px;box-shadow:0 10px 30px rgba(12,32,72,.22);padding:10px 12px;font:15px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}"
+ ".lswt-pop .f{font-weight:700;color:#0c2048;font-size:17px}.lswt-pop .t{font-size:12px;color:#7a8396;margin-left:6px}.lswt-pop .l{font-size:13px;color:#5a6478}.lswt-pop .n{font-weight:600}.lswt-pop .row{display:flex;gap:6px;margin-top:8px}"
+ ".lswt-pop button{white-space:nowrap;border:0;border-radius:8px;padding:6px 10px;font:700 13px/1 inherit;font-family:inherit;cursor:pointer}.lswt-pop .a{background:#e63946;color:#fff}.lswt-pop .a[disabled]{background:#c9d0dd}.lswt-pop .c{background:#f1f3f8;color:#1d2433}"
+ ".lswt-pop .lswt-langs{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.lswt-pop .lswt-s{font-size:12px;color:#7a8396}"
+ "@media (pointer:coarse){.fr,.tl,button.opt,.model{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}} .fr{cursor:help}";
var WORD_RE = /[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ'’-]/;
var SKIP = "span.ipa, button.play, textarea, input, select, .lswt-pop";
var FR_ZONES = ".fr, .tl, .model, button.opt, [lang=fr]";

function wordAt(doc, x, y, target){
  // Find the word under the point by measuring each word of the text nodes in the pressed element.
  // (Works even where text selection is turned off for phones.)
  var root = (target && target.nodeType === 1 ? target : doc.elementFromPoint(x, y));
  if (!root) return null;
  var tw = doc.createTreeWalker(root, 4, null), node, re = /[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ0-9'’-]+/g, rg = doc.createRange();
  while ((node = tw.nextNode())){
    if (node.parentNode && node.parentNode.closest && node.parentNode.closest(SKIP)) continue;
    var t = node.data, m; re.lastIndex = 0;
    while ((m = re.exec(t))){
      rg.setStart(node, m.index); rg.setEnd(node, m.index + m[0].length);
      var rs = rg.getClientRects();
      for (var i = 0; i < rs.length; i++){ var b = rs[i];
        if (x >= b.left - 2 && x <= b.right + 2 && y >= b.top - 2 && y <= b.bottom + 2){
          var tok = m[0].replace(/’/g, "'").replace(/^[-']+|-+$/g, "");
          if (!tok || /^[0-9]+$/.test(tok)) return null;
          // which part of the word was pressed (for m'appelle)
          var rel = 0, w0 = b.width / Math.max(1, m[0].length); rel = Math.max(0, Math.floor((x - b.left) / (w0 || 1)));
          var full = (node.parentNode && node.parentNode.textContent) || t;
          var frEl = node.parentNode && node.parentNode.closest ? node.parentNode.closest(".fr") : null;
          return {tok:tok, rel:rel, rect:b, ctx:full.trim().slice(0, 160), el:frEl};
        }
      }
    }
  }
  return null;
}
function candidates(tok, rel){
  var lc = norm(tok), out = [lc];
  // elision: m'appelle -> "m'" or "appelle" depending on where the student pressed
  var ap = lc.indexOf("'");
  if (ap > 0 && ap < lc.length - 1){
    var a = lc.slice(0, ap + 1), b = lc.slice(ap + 1);
    if (rel <= ap) out.push(a, b); else out.push(b, a);
  }
  lc.split("-").forEach(function(p){ if (p && out.indexOf(p) < 0) out.push(p); });
  return out;
}
function lookupWord(tok, rel){
  return loadDict().then(function(){
    var c = candidates(tok, rel);
    for (var i = 0; i < c.length; i++){ var h = findFr(c[i]); if (h.length) return {word:c[i], hits:h}; }
    return {word:c[c.length > 1 && c[0].indexOf("'") > 0 ? 1 : 0], hits:[]};
  });
}
function popup(doc, info){
  var win = doc.defaultView; closePop(doc);
  var p = doc.createElement("div"); p.className = "lswt-pop"; p.innerHTML = "<div class='l'>…</div>";
  doc.body.appendChild(p);
  function place(){
    var r = info.rect, sx = win.scrollX || 0, sy = win.scrollY || 0, w = p.offsetWidth, h = p.offsetHeight;
    var left = Math.max(8, Math.min(r.left + sx, sx + doc.documentElement.clientWidth - w - 8));
    var top = r.bottom + sy + 8; if (r.bottom + h + 16 > win.innerHeight) top = r.top + sy - h - 8;
    p.style.left = left + "px"; p.style.top = Math.max(sy + 4, top) + "px";
  }
  place();
  if (!LANG_SET){ chooser(doc, p, function(){ popup(doc, info); }); p.querySelectorAll(".lswt-langs button").forEach(function(b){ b.className = "c"; }); place(); return; }
  (info.phrase ? lookupPhrase(info.tok) : lookupWord(info.tok, info.rel)).then(function(res){
    if (!p.parentNode) return;
    if (!res.hits.length && info.quiet && !(C.live && C.logged)){ closePop(doc); return; }
    if (res.parts){ renderParts(doc, p, res, info); place(); return; }
    var e = res.hits[0], html;
    if (e){
      var nat = nativeOf(e);
      html = "<div><span class='f'>" + esc(e.fr) + "</span><span class='t'>" + esc(e.type) + "</span></div>"
        + (e.lemma && norm(e.lemma) !== norm(e.fr) ? "<div class='l'>de : " + esc(e.lemma) + "</div>" : "")
        + (nat ? "<div class='n' dir='auto'>" + esc(nat) + "</div>" : "") + "<div>" + esc(e.en) + "</div>";
      if (res.hits.length > 1) html += res.hits.slice(1, 3).map(function(o){ return "<div class='l'>ou : " + esc(o.en) + "</div>"; }).join("");
    } else {
      html = "<div><span class='f'>" + esc(res.word) + "</span></div><div class='l nt'>" + (C.live && C.logged ? "Traduction automatique…" : "Ce mot n'est pas encore dans le dictionnaire du cours.") + "</div>";
    }
    var fr = e ? e.fr : res.word, added = has(fr);
    html += "<div class='row'><button type='button' class='a'" + (added ? " disabled" : "") + ">" + (added ? "Dans mes mots" : "+ Ajouter à mes mots") + "</button>" + (info.el ? "<button type='button' class='c l'>Écouter</button>" : "") + "<button type='button' class='c x'>Fermer</button></div>";
    p.innerHTML = html; place();
    var data = e ? {fr:e.fr, type:e.type, en:e.en, nat:nativeOf(e), ex:info.ctx} : {fr:res.word, type:"", en:"", ex:info.ctx};
    p.querySelector(".c.x").onclick = function(ev){ ev.stopPropagation(); closePop(doc); };
    var lb = p.querySelector(".c.l"); if (lb) lb.onclick = function(ev){ ev.stopPropagation(); var t = info.el; closePop(doc); t.dispatchEvent(new doc.defaultView.MouseEvent("click", {bubbles:true, cancelable:true})); };
    p.querySelector(".a").onclick = function(ev){ ev.stopPropagation(); var b = this; addWord(data).then(function(){ b.textContent = "Dans mes mots"; b.disabled = true; }); };
    if (!e && C.live && C.logged){
      live(res.word, "fr", LANG).then(function(t){ var nt = p.querySelector(".nt"); if (!nt) return; nt.className = ""; nt.textContent = (t && norm(t) !== norm(res.word)) ? t : "Pas de traduction trouvée."; data.en = LANG === "en" ? t : ""; data.nat = LANG === "en" ? "" : t; place(); })
        .catch(function(){ var nt = p.querySelector(".nt"); if (nt) nt.textContent = "La traduction automatique ne répond pas."; });
    }
  });
}
function lookupPhrase(t){
  return loadDict().then(function(){
    var h = findFr(t); if (h.length) return {word:t, hits:h};
    var parts = [];
    (norm(t).match(/[a-zà-ÿœ'-]+/g) || []).forEach(function(w){
      var c = candidates(w, 99), e = null;
      for (var i = 0; i < c.length && !e; i++){ var x = findFr(c[i]); if (x.length) e = x[0]; }
      parts.push({w:w, e:e});
    });
    return {word:t, hits:[], parts:parts};
  });
}
function renderParts(doc, p, res, info){
  var rows = res.parts.map(function(x){ var e = x.e; return "<div><span class='f' style='font-size:15px'>" + esc(x.w) + "</span> " + (e ? (nativeOf(e) ? "<span class='n' dir='auto'>" + esc(nativeOf(e)) + "</span> · " : "") + "<span class='l'>" + esc(e.en) + "</span>" : "<span class='l'>?</span>") + "</div>"; }).join("");
  p.innerHTML = "<div class='l'>« " + esc(res.word) + " »</div>" + rows + (C.live && C.logged ? "<div class='nt l'>Traduction automatique…</div>" : "")
    + "<div class='row'><button type='button' class='a'>+ Ajouter à mes mots</button><button type='button' class='c x'>Fermer</button></div>";
  var data = {fr:res.word, type:"expression", en:"", ex:info.ctx};
  p.querySelector(".c.x").onclick = function(ev){ ev.stopPropagation(); closePop(doc); };
  p.querySelector(".a").onclick = function(ev){ ev.stopPropagation(); var b = this; addWord(data).then(function(){ b.textContent = "Dans mes mots"; b.disabled = true; }); };
  if (C.live && C.logged) live(res.word, "fr", LANG).then(function(t){ var nt = p.querySelector(".nt"); if (nt){ nt.className = "n"; nt.textContent = t; } if (LANG === "en") data.en = t; else data.nat = t; }).catch(function(){ var nt = p.querySelector(".nt"); if (nt) nt.remove(); });
}
function closePop(doc){ var o = doc.querySelector(".lswt-pop"); if (o) o.remove(); }

function hookFrame(f){
  if (f.__lswt) return;
  function attach(){
    var doc; try { doc = f.contentDocument; } catch(e){ return; }
    if (!doc || !doc.body || doc.__lswt) return; doc.__lswt = 1; f.__lswt = 1;
    var st = doc.createElement("style"); st.textContent = IFR_CSS; doc.head.appendChild(st);
    var win = doc.defaultView, coarse = win.matchMedia && win.matchMedia("(pointer:coarse)").matches;
    function allowed(t){ return t && t.closest && !t.closest(SKIP) && !!t.closest(FR_ZONES); }
    function at(x, y, target){ if (!allowed(target)) return null; return wordAt(doc, x, y, target); }
    // A click (or tap) on a French word shows its translation. The sound icon after the word
    // (and buttons such as Écouter) still play the audio, as Noussair asked.
    function onIcon(fr, x, y){
      var rs = fr.getClientRects(); if (!rs.length) return false; var r = rs[rs.length - 1];
      var fs = parseFloat(win.getComputedStyle(fr).fontSize) || 16;
      return x >= r.right - fs * 1.25 && x <= r.right + 4 && y >= r.top - 3 && y <= r.bottom + 3;
    }
    doc.addEventListener("click", function(e){
      if (e.target.closest && e.target.closest(".lswt-pop")) return;
      closePop(doc);
      if (!e.isTrusted || fired) return;
      var sel = ""; try { sel = String(win.getSelection() || "").trim(); } catch(_){}
      if (sel && !coarse) return; // a text selection is handled on mouseup
      var fr = e.target.closest && e.target.closest(".fr");
      if (!fr || e.target.closest("button, a, label")) return;
      if (onIcon(fr, e.clientX, e.clientY)) return; // let the lesson play the audio
      e.stopImmediatePropagation(); e.preventDefault();
      var w = wordAt(doc, e.clientX, e.clientY, e.target); if (w) popup(doc, w);
    }, true);
    // Double-click anywhere in the lesson (also titles and instructions): shown when the word is in the dictionary.
    doc.addEventListener("dblclick", function(e){
      if (!e.target.closest || e.target.closest(SKIP)) return;
      var w = wordAt(doc, e.clientX, e.clientY, e.target); if (!w) return;
      e.preventDefault(); try { win.getSelection().removeAllRanges(); } catch(_){}
      w.quiet = !allowed(e.target); popup(doc, w);
    }, true);
    // Select one or more words with the mouse: translation of the selection.
    doc.addEventListener("mouseup", function(e){
      if (coarse || e.button !== 0 || (e.target.closest && e.target.closest(".lswt-pop, " + SKIP))) return;
      setTimeout(function(){
        var s = win.getSelection(); if (!s || s.isCollapsed) return;
        var t = String(s).replace(/\s+/g, " ").trim(); if (!t || t.length > 80 || !/[A-Za-zÀ-ÿœ]/.test(t)) return;
        var r = s.getRangeAt(0), box = r.getBoundingClientRect();
        var anc = r.commonAncestorContainer; anc = anc.nodeType === 1 ? anc : anc.parentNode;
        if (anc.closest && anc.closest(SKIP)) return;
        var info = {tok:t.replace(/[.,;:!?«»"()]+$/g, "").replace(/^[«"(]+/, ""), rel:0, rect:box, ctx:(anc.textContent || "").trim().slice(0, 160), el:anc.closest ? anc.closest(".fr") : null, quiet:!allowed(anc), sel:true};
        if (/\s/.test(info.tok)) info.phrase = true;
        popup(doc, info);
      }, 10);
    }, true);
    // Phone: press and hold a word works too.
    var tt = null, sx = 0, sy = 0, fired = false;
    doc.addEventListener("touchstart", function(e){
      if (e.touches.length !== 1) return; var t = e.touches[0]; sx = t.clientX; sy = t.clientY; fired = false;
      var target = e.target; clearTimeout(tt);
      tt = setTimeout(function(){ if (!target.closest || target.closest(SKIP)) return; var w = wordAt(doc, sx, sy, target); if (w){ fired = true; w.quiet = !allowed(target); popup(doc, w); if (navigator.vibrate) try { navigator.vibrate(15); } catch(_){} } }, 480);
    }, {passive:true, capture:true});
    doc.addEventListener("touchmove", function(e){ var t = e.touches[0]; if (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10) clearTimeout(tt); }, {passive:true, capture:true});
    doc.addEventListener("touchend", function(e){ clearTimeout(tt); if (fired){ e.preventDefault(); setTimeout(function(){ fired = false; }, 400); } }, {passive:false, capture:true});
    doc.addEventListener("contextmenu", function(e){ if (fired || (coarse && allowed(e.target) && e.target.closest(".fr,.tl,button.opt,.model"))) e.preventDefault(); }, true);
    doc.addEventListener("scroll", function(){ closePop(doc); }, true);
  }
  f.addEventListener("load", attach);
  if (f.contentDocument && f.contentDocument.readyState === "complete") attach();
  else { var n = 0, iv = setInterval(function(){ try { if (f.contentDocument && f.contentDocument.readyState === "complete"){ attach(); clearInterval(iv); } } catch(e){ clearInterval(iv); } if (++n > 60) clearInterval(iv); }, 250); }
}
function scanFrames(){ document.querySelectorAll("#ls-lesson iframe, iframe[data-ls-lesson]").forEach(hookFrame); }

function bubble(html, actions){
  var old = document.querySelector(".lswt-tip"); if (old) old.remove();
  var b = el("div", "lswt-tip", html); var row = el("div", "lswt-row");
  actions.forEach(function(a){ var x = el("button", a[2] || "lswt-no", esc(a[0])); x.type = "button"; x.onclick = function(){ b.remove(); a[1] && a[1](); }; row.appendChild(x); });
  b.appendChild(row); document.body.appendChild(b); return b;
}
function firstHint(){
  var k = "linguasolo:wt-hint"; try { if (localStorage.getItem(k)) return; } catch(e){ return; }
  var touch = window.matchMedia("(pointer:coarse)").matches;
  bubble("<b>Astuce : traduisez n'importe quel mot</b><div>" + (touch ? "Touchez" : "Cliquez sur") + " un mot français pour voir sa traduction" + (touch ? "" : " (ou sélectionnez plusieurs mots)") + ", puis « + Ajouter » pour le garder dans <b>Mes mots</b>. L'icône du son fait écouter la phrase. <span class='lswt-s'>(" + (touch ? "Tap" : "Click or select") + " a French word to translate it; the sound icon plays the audio.)</span></div><div style='margin-top:4px'><b>Conjuguer</b> : tous les temps d'un verbe.</div>",
    [["Compris", function(){ try { localStorage.setItem(k, "1"); } catch(e){} }, "lswt-ok"]]);
}
function lessonDone(){
  var here = lessonName(), n = words.filter(function(w){ return w.src === here; }).length;
  if (n) bubble("<b>Leçon terminée !</b><div>Vous avez gardé " + n + " mot" + (n > 1 ? "s" : "") + " dans cette leçon. Révisez-les maintenant pour bien les retenir.</div>", [["Plus tard"], ["Réviser mes mots", function(){ window.LinguaSolo.review(true); }, "lswt-ok"]]);
  else bubble("<b>Leçon terminée !</b><div>La prochaine fois, " + (window.matchMedia("(pointer:coarse)").matches ? "touchez" : "cliquez sur") + " les mots que vous ne connaissez pas pour les garder et les réviser.</div>", [["Compris"]]);
}
function start(){
  build(); loadWords().then(refreshCount);
  if (document.querySelector("#ls-lesson")) setTimeout(firstHint, 2500);
  window.addEventListener("message", function(e){ if (e.data && e.data.type === "linguasolo:lesson-complete" && !window.__lswtDone){ window.__lswtDone = 1; setTimeout(lessonDone, 1200); } });
  scanFrames();
  new MutationObserver(scanFrames).observe(document.body, {childList:true, subtree:true});
  setTimeout(loadDict, 1500);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
