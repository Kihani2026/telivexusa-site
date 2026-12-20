/* Launchpad pop-up flyer. Shows once per visitor every 7 days:
   after 12 seconds, after scrolling 45% of the page, or when a desktop visitor moves to leave.
   Closes with the X, the Esc key or a click outside the card. */
(function () {
  var KEY = 'tvx_lp_popup_seen_ny27';
  var DAYS = 7;
  try {
    var seen = localStorage.getItem(KEY);
    if (seen && Date.now() - Number(seen) < DAYS * 864e5) return;
  } catch (e) {}

  var JOIN = 'https://buy.stripe.com/14AeVc96QaOR48yey22cg08';
  var MORE = '/launchpad.html';

  var css = '' +
    '.tvx-lp-back{position:fixed;inset:0;background:rgba(5,7,12,.72);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:9998;opacity:0;transition:opacity .35s ease;display:flex;align-items:center;justify-content:center;padding:18px}' +
    '.tvx-lp-back.on{opacity:1}' +
    '.tvx-lp{position:relative;width:100%;max-width:440px;background:linear-gradient(160deg,#121a33 0%,#0B0E14 70%);border:1px solid #2A3245;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 0 1px rgba(157,244,244,.06);color:#E6E8EF;font-family:Inter,-apple-system,sans-serif;padding:34px 30px 26px;transform:translateY(14px) scale(.98);transition:transform .35s ease}' +
    '.tvx-lp-back.on .tvx-lp{transform:none}' +
    '.tvx-lp-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.06);color:#A8B0C4;font-size:22px;line-height:36px;text-align:center;cursor:pointer;padding:0}' +
    '.tvx-lp-x:hover,.tvx-lp-x:focus{background:rgba(157,244,244,.14);color:#fff;outline:none}' +
    '.tvx-lp-flag{display:flex;align-items:center;gap:10px;margin-bottom:14px}' +
    '.tvx-lp-eye{font-size:11px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:#9DF4F4}' +
    '.tvx-lp h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:31px;line-height:1.12;margin:0 0 10px;color:#fff}' +
    '.tvx-lp p.tvx-lp-sub{margin:0 0 18px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#9DF4F4}' +
    '.tvx-lp ul{list-style:none;margin:0 0 20px;padding:0}' +
    '.tvx-lp li{position:relative;padding:7px 0 7px 26px;font-size:14.5px;color:#E6E8EF;border-bottom:1px solid #1E2536}' +
    '.tvx-lp li:last-child{border-bottom:0}' +
    '.tvx-lp li:before{content:"";position:absolute;left:2px;top:13px;width:12px;height:7px;border-left:2px solid #9DF4F4;border-bottom:2px solid #9DF4F4;transform:rotate(-45deg)}' +
    '.tvx-lp-price{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:0 0 18px}' +
    '.tvx-lp-price b{font-family:"Cormorant Garamond",Georgia,serif;font-size:40px;font-weight:600;color:#fff;line-height:1}' +
    '.tvx-lp-price span{font-size:13px;color:#A8B0C4}' +
    '.tvx-lp-go{display:block;text-align:center;background:#9DF4F4;color:#0B0E14;font-weight:600;font-size:15px;letter-spacing:.02em;text-decoration:none;border-radius:8px;padding:14px 18px;transition:background .2s}' +
    '.tvx-lp-go:hover{background:#c8fbfb}' +
    '.tvx-lp-more{display:block;text-align:center;margin-top:12px;font-size:13px;color:#9FB0FF;text-decoration:none}' +
    '.tvx-lp-more:hover{text-decoration:underline}' +
    '.tvx-lp-fine{margin:16px 0 0;font-size:11px;line-height:1.5;color:#848CA0;text-align:center}' +
    '@media (max-width:420px){.tvx-lp{padding:30px 20px 22px}.tvx-lp h2{font-size:27px}.tvx-lp-price b{font-size:34px}}';

  var flag = '<svg viewBox="0 0 19 13" width="19" height="13" aria-hidden="true" style="border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.12)"><rect width="19" height="13" fill="#fff"/><g fill="#B22234"><rect width="19" height="1"/><rect y="2" width="19" height="1"/><rect y="4" width="19" height="1"/><rect y="6" width="19" height="1"/><rect y="8" width="19" height="1"/><rect y="10" width="19" height="1"/><rect y="12" width="19" height="1"/></g><rect width="8" height="7" fill="#3C3B6E"/></svg>';

  var html = '' +
    '<div class="tvx-lp" role="dialog" aria-modal="true" aria-labelledby="tvx-lp-h">' +
      '<button class="tvx-lp-x" type="button" aria-label="Close">&times;</button>' +
      '<div class="tvx-lp-flag">' + flag + '<span class="tvx-lp-eye">Launchpad · 2027 Promo</span></div>' +
      '<h2 id="tvx-lp-h">Build Business Credit The SMART Way</h2>' +
      '<p class="tvx-lp-sub">EIN Only · No SSN · No PG</p>' +
      '<ul>' +
        '<li>Banking Setup</li>' +
        '<li>Web Cleanup Guidance</li>' +
        '<li>Business Credit File Setup</li>' +
        '<li>Get Your First Net 30 Account</li>' +
      '</ul>' +
      '<div class="tvx-lp-price"><b>$0</b><span>To Join For A Limited Time (Usually $79) · Then $59 A Month, Net 30</span></div>' +
      '<a class="tvx-lp-go" href="' + JOIN + '" rel="noopener">Join Free</a>' +
      '<a class="tvx-lp-more" href="' + MORE + '">See What\u2019s Included</a>' +
    '</div>';

  var shown = false, back;

  function remember() { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }

  function close() {
    if (!back) return;
    back.classList.remove('on');
    document.removeEventListener('keydown', onKey);
    setTimeout(function () { if (back && back.parentNode) back.parentNode.removeChild(back); }, 350);
  }

  function onKey(e) { if (e.key === 'Escape') close(); }

  function show() {
    if (shown) return;
    shown = true;
    remember();
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    back = document.createElement('div');
    back.className = 'tvx-lp-back';
    back.innerHTML = html;
    document.body.appendChild(back);
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    back.querySelector('.tvx-lp-x').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(function () { back.classList.add('on'); back.querySelector('.tvx-lp-x').focus(); });
  }

  setTimeout(show, 12000);
  window.addEventListener('scroll', function () {
    var h = document.documentElement;
    if ((h.scrollTop + window.innerHeight) / h.scrollHeight > 0.45) show();
  }, { passive: true });
  document.addEventListener('mouseout', function (e) {
    if (!e.relatedTarget && e.clientY <= 0 && window.innerWidth > 800) show();
  });
})();
