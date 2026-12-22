/* TelivexUSA guide email box: added before the Telivex Launchpad offer on each guide page. */
(function () {
  var ENDPOINT = "https://647a71ec.sibforms.com/serve/MUIFAAP6NkqMoIu9Kjvn7oZ7WzDRbESACeUTD1lOeHpgC_BZOcvv5UqKrhMhnUD_etqujcJCUAbYE7oRwTAi66s7TK76AISf3e10GNDBlwALkY9tUlZF3a9GelSNgggl0Hhb0wnk0Ozag994e5pJl36AhOvt2qCZv4vTQviosWCzmUhPm-07t4nGFGnUbKbhrzRMj_rFTO0XYeW7YA==";
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    if (!ENDPOINT || document.getElementById('tvxGuideBox')) return;
    var main = document.querySelector('main') || document.body;
    var spot = main.querySelector('a.lpbox') || main.querySelector('.cta') || main.querySelector('.reads');
    var css = document.createElement('style');
    css.textContent = '#tvxGuideBox{margin:2rem 0;padding:1.6rem;border:1px solid var(--cyan,#9DF4F4);border-radius:14px;background:var(--navy,#1A2138);color:var(--text,#E6E8EF)}' +
      '#tvxGuideBox h3{font-family:var(--serif,Georgia,serif);font-size:1.6rem;margin:0 0 .4rem}' +
      '#tvxGuideBox p{margin:0 0 1rem;color:var(--soft,#A8B0C4)}' +
      '#tvxGuideBox .f{display:flex;flex-wrap:wrap;gap:.7rem}' +
      '#tvxGuideBox input[type=text],#tvxGuideBox input[type=email]{flex:1 1 200px;padding:.8rem 1rem;border-radius:10px;border:1px solid var(--line-soft,#2A3245);background:var(--ink,#0B0E14);color:var(--text,#E6E8EF);font:inherit}' +
      '#tvxGuideBox label{flex:1 1 100%;font-size:.9rem;color:var(--soft,#A8B0C4);display:flex;gap:.5rem;align-items:flex-start}' +
      '#tvxGuideBox button{padding:.9rem 1.8rem;border-radius:999px;border:1px solid var(--cyan,#9DF4F4);background:var(--cyan,#9DF4F4);color:var(--ink,#0B0E14);font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:12px;cursor:pointer}' +
      '#tvxGuideBox .m{margin-top:.7rem;min-height:1.2em;font-size:.95rem;color:var(--cyan,#9DF4F4)}';
    document.head.appendChild(css);
    var box = document.createElement('form');
    box.id = 'tvxGuideBox'; box.noValidate = true;
    box.innerHTML = '<h3>Want The Steps By Email?</h3>' +
      '<p>Five short emails on building your LLC\u2019s business credit. The first one links your free Telivex Score.</p>' +
      '<div class="f"><input type="text" name="n" autocomplete="given-name" placeholder="First name" aria-label="First name">' +
      '<input type="email" name="e" autocomplete="email" placeholder="Email address" aria-label="Email address">' +
      '<label><input type="checkbox" name="ok"> Send me these emails and occasional TelivexUSA tips. I can unsubscribe anytime.</label>' +
      '<button type="submit">Send Me The Steps</button></div><div class="m" role="status"></div>';
    if (spot) spot.parentNode.insertBefore(box, spot); else main.appendChild(box);
    box.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var m = box.querySelector('.m'), name = box.elements.n.value.trim(), email = box.elements.e.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { m.textContent = 'Please enter a valid email address.'; return; }
      if (!box.elements.ok.checked) { m.textContent = 'Please tick the box so we can send the emails.'; return; }
      var r = null; try { r = JSON.parse(localStorage.getItem('tvx_ref') || 'null'); } catch (e) {}
      var by = '';
      if (r && /^LP-\d{4}$/.test(r.c || '') && Date.now() - (r.t || 0) < 60 * 864e5) by = (r.c + ' ' + (r.n || '').replace(/-/g, ' ')).trim();
      var fd = new FormData();
      fd.append('EMAIL', email); fd.append('FIRSTNAME', name); fd.append('EDITION', 'guide');
      fd.append('SHARED_BY', by); fd.append('email_address_check', ''); fd.append('locale', 'en'); fd.append('html_type', 'simple');
      var b = box.querySelector('button'); b.disabled = true; m.textContent = 'Sending...';
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: fd })
        .then(function () { m.textContent = 'Sent. Check your inbox for the first email.'; box.reset(); })
        .catch(function () { m.textContent = 'That didn\u2019t go through. Please try again.'; })
        .then(function () { b.disabled = false; });
    });
  });
})();
