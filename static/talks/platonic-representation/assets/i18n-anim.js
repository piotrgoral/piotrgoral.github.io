/* Shared EN/PL runtime for the embedded animations.
   - ?lang=pl switches language (the deck passes it when it loads the iframe).
   - Translates by exact text match: static text nodes at load, and anything the animation code writes later
     through textContent / innerHTML (the text segments between tags are translated one by one).
   - ?collect dumps every string the animation shows into <pre id="__collect"> (used to build i18n-anim-pl.js). */
(function () {
  var q = new URLSearchParams(location.search);
  var lang = q.get('lang') || 'en';
  var collect = q.has('collect');
  var D = window.ANIM_PL || {};
  var seen = {};
  if (lang === 'pl') document.documentElement.lang = 'pl';

  function dec(s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' '); }
  function tr(s) {
    var k = s.trim();
    if (!k || !/[A-Za-z]{2}/.test(k)) return s;
    if (collect) seen[k] = 1;
    if (lang !== 'pl') return s;
    var v = D[k];
    if (v === undefined) v = D[dec(k)];
    return v === undefined ? s : s.replace(k, v);
  }
  function trHtml(h) {  // translate the text between tags, leave the tags alone
    return String(h).replace(/(^|>)([^<>]+)(?=<|$)/g, function (m, a, t) { return a + tr(t); });
  }
  function wrap(proto, prop, fn) {
    var d = Object.getOwnPropertyDescriptor(proto, prop);
    if (!d || !d.set) return;
    Object.defineProperty(proto, prop, { get: d.get, set: function (v) { d.set.call(this, fn(v)); }, configurable: true });
  }
  wrap(Node.prototype, 'textContent', function (v) { return tr(String(v)); });
  wrap(Element.prototype, 'innerHTML', trHtml);

  if (window.CanvasRenderingContext2D) {  // canvas text (the Imprint animation draws its labels this way)
    ['fillText', 'strokeText', 'measureText'].forEach(function (m) {
      var o = CanvasRenderingContext2D.prototype[m];
      CanvasRenderingContext2D.prototype[m] = function (t) { arguments[0] = tr(String(t)); return o.apply(this, arguments); };
    });
  }

  var origSetAttr = Element.prototype.setAttribute;
  function pass(root) {  // static text already in the page
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') continue;
      list.push(n);
    }
    list.forEach(function (t) { var v = tr(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; });
    root.querySelectorAll('[aria-label],[title]').forEach(function (e) {
      ['aria-label', 'title'].forEach(function (a) {
        var s = e.getAttribute(a); if (s) { var v = tr(s); if (v !== s) origSetAttr.call(e, a, v); }
      });
    });
  }
  function run() {
    pass(document.body);
    var t = document.querySelector('title'); if (t) t.textContent = tr(t.textContent);
    if (q.has('step') && !collect) {  // screenshot helper: ?step=N shows step N
      var go = function () { window.postMessage({ type: 'anim-cmd', action: 'goto', index: Number(q.get('step')) }, '*'); window.postMessage({ type: 'mknn-cmd', action: 'goto', index: Number(q.get('step')) }, '*'); };
      setTimeout(go, 500);
    }
    if (collect) {
      var n = Number(q.get('steps')) || 10, i = 0;
      (function next() {
        window.postMessage({ type: 'anim-cmd', action: 'goto', index: i }, '*');
        window.postMessage({ type: 'mknn-cmd', action: 'goto', index: i }, '*');
        if (++i <= n) setTimeout(next, 5000);
        else setTimeout(function () {
          pass(document.body);
          var pre = document.createElement('pre'); pre.id = '__collect';
          pre.textContent = JSON.stringify(Object.keys(seen));
          document.body.appendChild(pre);
        }, 6000);
      })();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.__i18nAnim = { tr: tr, lang: lang };
})();
