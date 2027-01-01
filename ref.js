/* TelivexUSA partner links.
   A partner link looks like /telivex-index/nigeria/?ref=LP-0001 (optional &by=first-last).
   The code is kept for 60 days on this device, added to Telivex and Telivex LaunchPad links
   and sent to Stripe checkout as client_reference_id.
   The partner's name comes only from their own link (by=). Keep partner lists off this public file. */
(function () {
  var PARTNERS = {};
  var KEY = 'tvx_ref', DAYS = 60;
  function norm(c) { c = String(c || '').toUpperCase().trim(); return /^LP-\d{4}$/.test(c) ? c : ''; }
  function nice(s) {
    s = String(s || '').toLowerCase().replace(/[^a-z\- ]/g, '').replace(/ +/g, '-');
    return s.split('-').filter(Boolean).slice(0, 4).map(function (w) { return w[0].toUpperCase() + w.slice(1); }).join(' ');
  }
  var q = new URLSearchParams(location.search), code = norm(q.get('ref')), by = nice(q.get('by')), saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (String(q.get('ref') || '').toLowerCase() === 'none') { try { localStorage.removeItem(KEY); } catch (e) {} saved = null; }
  if (code) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: code, n: by, t: Date.now() })); } catch (e) {}
  } else if (saved && norm(saved.c) && Date.now() - saved.t < DAYS * 864e5) {
    code = norm(saved.c); by = nice(saved.n);
  }
  var name = (code && PARTNERS[code]) || by || '';
  var bySlug = name.toLowerCase().replace(/ +/g, '-');
  window.TVX_REF = { code: code, name: name, bySlug: bySlug };
  function fix(a) {
    if (!code || !a || !a.getAttribute) return;
    var h = a.getAttribute('href'); if (!h || h.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(h)) return;
    var u; try { u = new URL(h, location.href); } catch (e) { return; }
    if (u.hostname === 'buy.stripe.com') { u.searchParams.set('client_reference_id', code); }
    else if (/(^|\.)telivexusa\.com$/.test(u.hostname) && /^\/(telivex-score|telivex-index|launchpad|start-your-llc|guides)/i.test(u.pathname)) {
      u.searchParams.set('ref', code); if (bySlug) u.searchParams.set('by', bySlug); else u.searchParams.delete('by');
    } else return;
    a.setAttribute('href', u.toString());
  }
  function all() { var l = document.querySelectorAll('a[href]'); for (var i = 0; i < l.length; i++) fix(l[i]); }
  window.TVX_REF.fixLinks = all;
  /* Guides have two versions: the plain address is the general one, ?ref=CODE is the partner one and shows the code. */
  function mark() {
    if (!/^\/guides\//.test(location.pathname) || !norm(q.get('ref')) || document.getElementById('tvx-code')) return;
    var d = document.createElement('div'); d.id = 'tvx-code'; d.textContent = 'Partner Code: ' + code;
    d.style.cssText = 'background:#1A2138;color:#9DF4F4;font:600 14px/1.4 Inter,system-ui,sans-serif;text-align:center;padding:8px 16px';
    document.body.insertBefore(d, document.body.firstChild);
  }
  function go() { all(); mark(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (a) fix(a); }, true);
})();
