/* LinguaSolo free level test. Needs window.LS_LT (printed by the snippet), LT_TX (ui-strings.js), LT_ITEMS (built from items.py). */
(function () {
  var C = window.LS_LT || {}, root = document.getElementById('ls-level-test');
  if (!root) return;
  var PER = 10, PASS = 7, SECOND = 5, BANDS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var SK = {g: 'Grammaire', v: 'Vocabulaire', r: 'Lecture', l: 'Écoute'};
  var lang = (window.LS_WT && window.LS_WT.lang) || C.lang || '';
  try { lang = lang || localStorage.getItem('linguasolo:lang') || ''; } catch (e) {}
  var T = LT_TX[lang] || LT_TX.en;
  if (lang === 'ar' || lang === 'fa') root.classList.add('lslt-rtl');
  var audio = null, audioP = null;
  function loadAudio() {
    if (!audioP) audioP = fetch(C.audioUrl, {credentials: 'omit'}).then(function (r) { return r.text(); }).then(function (t) { var j = {}; t.split('\n').forEach(function (l) { var i = l.indexOf(' '); if (i > 0 && l.indexOf('LinguaSolo') !== 0) j[l.slice(0, i)] = 'data:audio/mpeg;base64,' + l.slice(i + 1).trim(); }); audio = j; return j; });
    return audioP;
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function tx(tag, cls, s) { var e = el(tag, cls, s); e.setAttribute('dir', 'auto'); return e; } // student-language text
  function shuffle(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function levelInfo(n) { var L = (C.levels || [])[n - 1] || {}; return {title: L.title || ('Level ' + n), url: L.url || ''}; }
  function clear() { root.innerHTML = ''; window.scrollTo({top: Math.max(0, root.getBoundingClientRect().top + window.scrollY - 90)}); }

  var S;
  function intro() {
    clear();
    var c = el('div', 'lslt-card');
    if (!document.querySelector('h1')) c.appendChild(el('h2', '', 'Test de niveau gratuit')); // the page title already says it
    c.appendChild(tx('p', '', T.intro1));
    c.appendChild(tx('p', '', T.intro2));
    c.appendChild(tx('p', '', T.intro3));
    if (C.level) c.appendChild(el('p', 'lslt-prev', 'Votre niveau actuel : ' + levelInfo(C.level).title));
    var b = el('button', 'lslt-btn', 'Commencer le test'); b.type = 'button';
    b.onclick = function () { S = {band: 0, i: 0, score: [0, 0, 0, 0, 0], sk: {}, ans: [], start: Date.now()}; loadAudio(); question(); };
    c.appendChild(b);
    var beg = el('div', 'lslt-beg');
    var bb = el('button', 'lslt-btn lslt-btn2', 'Je débute en français'); bb.type = 'button';
    bb.onclick = function () { S = {band: 0, i: 0, score: [0, 0, 0, 0, 0], sk: {}, ans: [], start: Date.now(), beginner: true}; finish(1); };
    beg.appendChild(bb); beg.appendChild(tx('span', '', T.beg));
    c.appendChild(beg);
    c.appendChild(tx('p', 'lslt-disc', T.disc));
    root.appendChild(c);
  }

  function question() {
    clear();
    var band = BANDS[S.band], it = LT_ITEMS[band][S.i], key = band + '-' + S.i;
    var c = el('div', 'lslt-card');
    var pr = el('div', 'lslt-prog');
    pr.appendChild(el('span', '', 'Partie ' + (S.band + 1) + ' sur 5 · Question ' + (S.i + 1) + ' sur ' + PER));
    var bar = el('div', 'lslt-bar'), fill = el('i'); fill.style.width = ((S.band * PER + S.i) / (5 * PER) * 100) + '%'; bar.appendChild(fill); pr.appendChild(bar);
    c.appendChild(pr);
    c.appendChild(tx('p', 'lslt-inst', T[it.t]));
    if (it.t === 'read') { var r = el('div', 'lslt-text'); it.txt.split('\n').forEach(function (l) { r.appendChild(el('p', '', l)); }); c.appendChild(r); }
    if (it.t === 'listen') {
      var left = 2, lb = el('button', 'lslt-btn lslt-play', 'Écouter (2)'); lb.type = 'button';
      var player = null;
      lb.onclick = function () {
        if (left <= 0 || (player && !player.paused)) return;
        lb.disabled = true; lb.textContent = '…';
        loadAudio().then(function () {
          player = new Audio(audio[key]); left--;
          lb.textContent = 'Écoute en cours';
          player.onended = function () { lb.textContent = 'Écouter (' + left + ')'; lb.disabled = left <= 0; };
          player.play().catch(function () { left++; lb.disabled = false; lb.textContent = 'Écouter (' + left + ')'; });
        }).catch(function () { lb.disabled = false; lb.textContent = 'Écouter (' + left + ')'; });
      };
      c.appendChild(lb);
      S.stop = function () { if (player) player.pause(); };
    } else S.stop = null;
    var q = el('div', 'lslt-q');
    it.q.split('\n').forEach(function (l) {
      var p = el('p');
      var parts = l.split('___');
      p.appendChild(document.createTextNode(parts[0]));
      if (parts.length > 1) { p.appendChild(el('span', 'lslt-gap', '…')); p.appendChild(document.createTextNode(parts[1])); }
      q.appendChild(p);
    });
    c.appendChild(q);
    var right = it.t === 'listen' ? it.ans : it.a, pick = null, opts = el('div', 'lslt-opts'), next;
    shuffle(it.o.length).forEach(function (k) {
      var o = el('button', 'lslt-opt', it.o[k]); o.type = 'button';
      o.onclick = function () { pick = k; [].forEach.call(opts.children, function (x) { x.classList.remove('on'); }); o.classList.add('on'); next.disabled = false; };
      opts.appendChild(o);
    });
    var dk = el('button', 'lslt-opt lslt-dk', 'Je ne sais pas'); dk.type = 'button';
    dk.onclick = function () { pick = -1; [].forEach.call(opts.children, function (x) { x.classList.remove('on'); }); dk.classList.add('on'); next.disabled = false; };
    opts.appendChild(dk);
    c.appendChild(opts);
    next = el('button', 'lslt-btn', 'Suivant'); next.type = 'button'; next.disabled = true;
    next.onclick = function () {
      if (S.stop) S.stop();
      var ok = pick === right; if (ok) S.score[S.band]++;
      var k = S.sk[it.s] || (S.sk[it.s] = [0, 0]); k[1]++; if (ok) k[0]++;
      S.ans.push(key + ':' + (pick === -1 ? 'x' : ok ? '1' : '0'));
      S.i++;
      if (S.i < PER) return question();
      var sc = S.score[S.band], prev = S.band ? S.score[S.band - 1] : PER;
      // next part if passed, or as a second chance with 5-6 (but not after two weak parts in a row)
      var goOn = sc >= PASS || (sc >= SECOND && prev >= PASS);
      if (goOn && S.band < 4) { S.band++; S.i = 0; return question(); }
      finish(placement());
    };
    c.appendChild(next);
    root.appendChild(c);
  }

  // The three courses, as on the homepage cards. French & Exam is recommended for levels 1 to 3 (A1 to B1); TCF and TEF training
  // for B2+ (levels 4 and 5, Noussair 2026-12-25), which get French & Exam until the TCF and TEF training courses are live. No prices here.
  function courses(level, L) {
    var live = C.trialLive || [1], tc = C.trialCourses || {}, examLive = !!(tc.tcf || tc.tef);
    var recFrench = level <= 3 || !examLive;
    var box = el('div', 'lslt-crs');
    function card(o) {
      var a = el(o.href ? 'a' : 'div', 'lslt-crsc' + (o.rec ? ' rec' : '') + (o.href ? '' : ' soon'));
      if (o.href) a.href = o.href;
      if (o.rec) a.appendChild(el('i', 'lslt-rec', o.recTx || 'Recommended for you'));
      a.appendChild(el('small', '', o.tag)); a.appendChild(el('b', '', o.title)); a.appendChild(el('span', '', o.text));
      a.appendChild(el('em', '', o.href ? o.btn : 'Coming soon'));
      box.appendChild(a);
    }
    var fHref = C.enrolled && L.url ? L.url : (live.indexOf(level) >= 0 ? (C.home || '/') + '?ls_trial=' + level : '');
    card({rec: recFrench, tag: 'Full course · 5 levels', title: 'French & Exam TCF Canada / TEF Canada', text: 'Learn French from your first word up to C2, all four skills, with TCF and TEF practice in every lesson. You start at ' + L.title + ', Lesson 1.', btn: C.enrolled ? 'Start course' : 'Start the 1st lesson for free', href: fHref});
    var ex = 'For students who already speak French. Each lesson trains one exam task in four parts: about the task, the vocabulary you need, the strategy with model answers, and a simulation with several exercises.';
    card({rec: !recFrench && tc.tcf, recTx: 'Recommended for B2+', tag: 'Exam training only', title: 'TCF Canada training', text: ex, btn: 'Start the 1st training test for free', href: tc.tcf ? (C.home || '/') + '?ls_trial=tcf' : ''});
    card({rec: !recFrench && tc.tef, recTx: 'Recommended for B2+', tag: 'Exam training only', title: 'TEF Canada training', text: ex, btn: 'Start the 1st training test for free', href: tc.tef ? (C.home || '/') + '?ls_trial=tef' : ''});
    return box;
  }

  // level = number of the highest part passed (7+/10); every part before it was at least 5/10
  function why() {
    var w = el('div', 'lslt-why');
    var t = el('div', 'lslt-parts');
    for (var b = 0; b <= S.band; b++) {
      var sc = S.score[b], r = el('div', 'lslt-part ' + (sc >= PASS ? 'ok' : sc >= SECOND ? 'mid' : 'low'));
      r.appendChild(el('b', '', BANDS[b])); r.appendChild(el('span', '', sc + '/' + PER));
      r.appendChild(el('em', '', sc >= PASS ? 'réussi' : sc >= SECOND ? 'presque' : 'à travailler'));
      t.appendChild(r);
    }
    w.appendChild(t);
    var k = el('p', 'lslt-skills');
    k.textContent = ['g', 'v', 'r', 'l'].filter(function (x) { return S.sk[x]; }).map(function (x) { return SK[x] + ' ' + S.sk[x][0] + '/' + S.sk[x][1]; }).join(' · ');
    w.appendChild(k);
    w.appendChild(tx('p', 'lslt-whytx', T.why));
    return w;
  }

  function placement() { var top = 0; for (var b = 0; b <= S.band; b++) if (S.score[b] >= PASS) top = b + 1; return Math.max(1, top); }

  function finish(level) {
    var detail = {level: level, beginner: !!S.beginner, scores: S.score.slice(0, S.beginner ? 0 : S.band + 1), skills: S.sk, answers: S.ans, minutes: Math.round((Date.now() - S.start) / 6000) / 10, at: Math.floor(Date.now() / 1000)};
    try { localStorage.setItem('linguasolo:level', JSON.stringify(detail)); } catch (e) {}
    clear();
    var c = el('div', 'lslt-card'), L = levelInfo(level);
    c.appendChild(el('h2', '', 'Votre niveau'));
    c.appendChild(el('p', 'lslt-level', L.title));
    if (!S.beginner) c.appendChild(why());
    c.appendChild(tx('p', '', T.res1));
    if (level > 1) c.appendChild(tx('p', '', T.resLow));
    var msg = tx('p', 'lslt-saved', '');
    c.appendChild(msg);
    c.appendChild(courses(level, L));
    var again = el('button', 'lslt-btn lslt-btn2', 'Refaire le test'); again.type = 'button'; again.onclick = function () { C.level = level; intro(); };
    c.appendChild(again);
    c.appendChild(tx('p', 'lslt-disc', T.disc));
    root.appendChild(c);
    if (C.logged && C.api) {
      fetch(C.api, {method: 'POST', credentials: 'same-origin', headers: {'Content-Type': 'application/json', 'X-WP-Nonce': C.nonce}, body: JSON.stringify(detail)})
        .then(function (r) { if (!r.ok) throw 0; msg.textContent = T.saveAcc; C.level = level; })
        .catch(function () { msg.textContent = T.err; });
    } else msg.textContent = T.saveGuest;
  }
  intro();
})();
