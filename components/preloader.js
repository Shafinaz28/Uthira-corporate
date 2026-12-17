/* Loading screen with the spinning Uthira logo.
   Loaded as the first script inside <body> on every page, so it covers the page before anything else shows.
   SHOW_EVERY_PAGE = false: shown on the first page a visitor opens, then skipped while they browse.
   Set it to true to show it on every page load. */
(() => {
  const SHOW_EVERY_PAGE = false;
  const MIN_MS = 900;   // keep it visible at least this long so the animation doesn't just flash
  const MAX_MS = 6000;  // never block the page longer than this, even if an image is slow

  const script = document.currentScript;
  const seen = (() => { try { return sessionStorage.getItem('uthiraLoaded'); } catch (e) { return null; } })();
  if (!SHOW_EVERY_PAGE && seen) { if (script) script.remove(); return; }

  const css = `
    #uthira-loader{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;
      background:radial-gradient(circle at 50% 45%,#13295a 0%,#0b1b3a 60%);transition:opacity .5s ease,visibility .5s ease}
    #uthira-loader.is-done{opacity:0;visibility:hidden}
    #uthira-loader .ul-mark{position:relative;width:120px;height:120px;display:flex;align-items:center;justify-content:center}
    #uthira-loader .ul-mark::before{content:"";position:absolute;inset:-14px;border-radius:50%;border:2px solid rgba(245,35,45,.18);border-top-color:#F5232D;animation:ul-spin 1.1s linear infinite}
    #uthira-loader img{width:100%;height:100%;object-fit:contain;animation:ul-logo 2.4s cubic-bezier(.65,0,.35,1) infinite}
    #uthira-loader .ul-name{font:600 13px/1 Inter,ui-sans-serif,system-ui,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#fff;opacity:.9}
    #uthira-loader .ul-bar{width:140px;height:3px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}
    #uthira-loader .ul-bar span{display:block;height:100%;width:40%;border-radius:3px;background:#F5232D;animation:ul-bar 1.2s ease-in-out infinite}
    @keyframes ul-spin{to{transform:rotate(360deg)}}
    @keyframes ul-logo{0%{transform:rotate(0) scale(.92)}50%{transform:rotate(180deg) scale(1.04)}100%{transform:rotate(360deg) scale(.92)}}
    @keyframes ul-bar{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
    @media (prefers-reduced-motion:reduce){#uthira-loader *,#uthira-loader *::before{animation:none!important}}
    html.uthira-loading{overflow:hidden}`;

  const markup = `
    <div id="uthira-loader" role="status" aria-live="polite" aria-label="Loading Uthira Corp">
      <div class="ul-mark"><img src="./assets/logo.png" alt="" /></div>
      <p class="ul-name">Uthira Corp</p>
      <div class="ul-bar" aria-hidden="true"><span></span></div>
    </div>`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  if (script) script.insertAdjacentHTML('beforebegin', markup);
  else document.body.insertAdjacentHTML('afterbegin', markup);
  document.documentElement.classList.add('uthira-loading');

  const loader = document.getElementById('uthira-loader');
  const start = performance.now();
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    try { sessionStorage.setItem('uthiraLoaded', '1'); } catch (e) {}
    loader.classList.add('is-done');
    document.documentElement.classList.remove('uthira-loading');
    setTimeout(() => { loader.remove(); style.remove(); }, 600);
  };
  const finish = () => setTimeout(close, Math.max(0, MIN_MS - (performance.now() - start)));

  if (document.readyState === 'complete') finish();
  else window.addEventListener('load', finish, { once: true });
  setTimeout(close, MAX_MS);
  // Coming back with the browser's Back button: never leave the loader stuck on screen
  window.addEventListener('pageshow', (e) => { if (e.persisted) close(); });

  if (script) script.remove();
})();
