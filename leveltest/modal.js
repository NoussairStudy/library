/* "Votre niveau" box on the course page: take the test, or choose the level (window.LS_LT_M from the snippet). */
(function () {
  var M = window.LS_LT_M; if (!M) return;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var wrap = null;
  function open(force) {
    if (wrap) return;
    wrap = el('div', 'lslt-m'); wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
    var box = el('div', 'lslt-mbox');
    box.appendChild(el('h2', '', 'Votre niveau'));
    var p = el('p', '', M.tx); p.setAttribute('dir', 'auto'); if (M.rtl) p.style.textAlign = 'right'; box.appendChild(p);
    var t = el('a', 'lslt-mbtn', 'Passer le test de niveau'); t.href = M.test; box.appendChild(t);
    box.appendChild(el('p', 'lslt-mlab', 'Je connais mon niveau :'));
    var g = el('div', 'lslt-mlv'), msg = el('p', 'lslt-mmsg', '');
    M.levels.forEach(function (L) {
      var b = el('button', 'lslt-mlvb' + (L.n === M.now ? ' on' : '')); b.type = 'button';
      b.appendChild(el('b', '', L.cefr)); b.appendChild(el('span', '', L.title));
      b.onclick = function () {
        [].forEach.call(g.children, function (x) { x.disabled = true; });
        msg.textContent = '…';
        fetch(M.api, {method: 'POST', credentials: 'same-origin', headers: {'Content-Type': 'application/json', 'X-WP-Nonce': M.nonce}, body: JSON.stringify({level: L.n, source: 'choice'})})
          .then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function (j) { if (j.url) location.href = j.url; else location.reload(); })
          .catch(function () { [].forEach.call(g.children, function (x) { x.disabled = false; }); msg.textContent = 'Erreur. Réessayez.'; });
      };
      g.appendChild(b);
    });
    box.appendChild(g); box.appendChild(msg);
    if (!force) {
      var c = el('button', 'lslt-mclose', 'Fermer'); c.type = 'button';
      c.onclick = function () { wrap.remove(); wrap = null; };
      box.appendChild(c);
      wrap.addEventListener('click', function (e) { if (e.target === wrap) c.onclick(); });
    }
    wrap.appendChild(box); document.body.appendChild(wrap);
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.lslt-open')) open(false); });
  if (M.force) open(true);
})();
