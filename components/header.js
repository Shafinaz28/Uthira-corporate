(() => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'business.html', label: 'Our Business' },
    { href: 'contact.html', label: 'Contact' }
  ];
  const active = (href) => currentPage === href;
  const desktopLinks = pages.map(({ href, label }, i) => `
    <li class="nav-in" style="--d:${150 + i * 70}ms"><a href="${href}"${active(href) ? ' aria-current="page"' : ''} class="nav-link text-sm font-medium ${active(href) ? 'text-[#F5232D]' : 'text-white transition hover:text-[#F5232D]'}">${label}</a></li>
  `).join('');
  const mobileLinks = pages.map(({ href, label }) => `
    <li class="mobile-menu-item" style="opacity:0;transform:translateX(24px);transition:opacity .25s ease,transform .25s ease"><a href="${href}"${active(href) ? ' aria-current="page"' : ''} class="block rounded-lg px-3 py-3 text-lg font-medium ${active(href) ? 'text-[#F5232D]' : 'text-white transition hover:bg-white/10 hover:text-[#F5232D]'}">${label}</a></li>
  `).join('');

  const markup = `
    <nav id="site-nav" class="sticky top-0 z-50 border-b border-white/10 bg-[#0b1b3a] shadow-md">
      <div class="nav-inner mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="index.html" class="nav-in flex items-center" style="--d:0ms">
          <img src="./assets/logo.png" alt="Uthira Corp Logo" class="nav-logo h-16 w-auto object-contain md:h-20" />
        </a>
        <ul class="hidden items-center gap-8 md:flex">
          ${desktopLinks}
          <li class="nav-in" style="--d:${150 + pages.length * 70}ms">
          <!-- From Uiverse.io by Morphy137 - https://uiverse.io/Morphy137/slimy-fox-48
               MIT License, Copyright (c) Morphy137 (Mr Morphy) -->
          <a href="quote.html" class="group relative flex h-12 w-48 lg:h-14 lg:w-64 items-center justify-between overflow-hidden border-4 border-[#F5232D] bg-[#F5232D] pl-6 pr-0 ">
            <span class="absolute inset-y-0 right-0 w-0 bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
            <span class="relative z-10 font-sans text-sm font-black tracking-wider text-white transition-colors duration-300 group-hover:text-[#0b1b3a]">GET QUOTE</span>
            <span class="relative z-10 flex h-full w-12 items-center justify-center bg-white text-[#0b1b3a] lg:w-14">
              <svg class="h-5 w-5 -rotate-45 transition-transform duration-300 ease-in-out group-hover:rotate-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="square" stroke-linejoin="miter" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </a></li>
        </ul>
        <button id="menu-btn" type="button" class="nav-in rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded="false">
          <i data-lucide="menu" class="h-6 w-6"></i>
        </button>
      </div>
      <div id="mobile-menu" class="md:hidden" style="position:fixed;inset:0;z-index:60;height:100vh;height:100dvh;overflow-y:auto;transform:translateX(100%);background:#0b1b3a" aria-hidden="true" inert>
        <div class="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6">
          <a href="index.html" class="flex items-center">
            <img src="./assets/logo.png" alt="Uthira Corp Logo" class="h-16 w-auto object-contain md:h-20" />
          </a>
          <button id="menu-close-btn" type="button" class="rounded-lg p-2 text-white transition hover:bg-white/10" aria-label="Close menu">
            <i data-lucide="x" class="h-6 w-6"></i>
          </button>
        </div>
        <ul class="flex flex-col gap-2 px-4 py-6 sm:px-6">
          ${mobileLinks}
          <li class="mobile-menu-item pt-2" style="opacity:0;transform:translateX(24px);transition:opacity .25s ease,transform .25s ease"><a href="quote.html" class="group relative flex h-14 w-full items-center justify-between overflow-hidden border-4 border-[#F5232D] bg-[#F5232D] pl-6 pr-0 ">
            <span class="absolute inset-y-0 right-0 w-0 bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
            <span class="relative z-10 font-sans text-sm font-black tracking-wider text-white transition-colors duration-300 group-hover:text-[#0b1b3a]">GET QUOTE</span>
            <span class="relative z-10 flex h-full w-12 items-center justify-center bg-white text-[#0b1b3a] lg:w-14">
              <svg class="h-5 w-5 -rotate-45 transition-transform duration-300 ease-in-out group-hover:rotate-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="square" stroke-linejoin="miter" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </a></li>
        </ul>
      </div>
    </nav>
  `;

  const script = document.currentScript;
  if (!script || !script.parentNode) throw new Error('Unable to mount the shared site header.');
  script.insertAdjacentHTML('beforebegin', markup);
  /* ---------- Navbar animations ---------- */
  if (!document.getElementById('nav-anim-css')) {
    const st = document.createElement('style');
    st.id = 'nav-anim-css';
    st.textContent = `
      #site-nav{transition:top .35s cubic-bezier(.22,1,.36,1),background-color .3s,box-shadow .3s}
      #site-nav .nav-inner{transition:padding .35s cubic-bezier(.22,1,.36,1)}
      #site-nav .nav-logo{transition:height .35s cubic-bezier(.22,1,.36,1)}
      /* after scrolling: slimmer bar, smaller logo, frosted glass + deeper shadow */
      #site-nav.is-scrolled{background-color:rgba(11,27,58,.9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 10px 30px rgba(0,0,0,.25)}
      #site-nav.is-hidden{box-shadow:none!important}
      #site-nav.is-scrolled .nav-inner{padding-top:.5rem;padding-bottom:.5rem}
      #site-nav.is-scrolled .nav-logo{height:3.25rem}
      @media (min-width:768px){#site-nav.is-scrolled .nav-logo{height:3.75rem}}
      /* page load: logo, links and button drop in one after another */
      @keyframes navIn{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
      #site-nav .nav-in{animation:navIn .6s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0ms)}
      /* red underline grows on hover and stays under the current page */
      .nav-link{position:relative;padding:.35rem 0}
      .nav-link::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;border-radius:2px;background:#F5232D;transform:scaleX(0);transition:transform .35s cubic-bezier(.22,1,.36,1)}
      .nav-link:hover::after,.nav-link:focus-visible::after,.nav-link[aria-current="page"]::after{transform:scaleX(1)}
      @media (prefers-reduced-motion:reduce){#site-nav .nav-in{animation:none}#site-nav,#site-nav .nav-inner,#site-nav .nav-logo,.nav-link::after{transition:none}}
    `;
    document.head.append(st);
  }
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('menu-close-btn');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  mobileMenu.style.transition = reduceMotion ? 'none' : 'transform .4s cubic-bezier(.22,1,.36,1)';
  const setMenuOpen = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.toggleAttribute('inert', !open);
    mobileMenu.style.transform = open ? 'translateX(0)' : 'translateX(100%)';
    document.body.style.overflow = open ? 'hidden' : '';
    mobileMenu.querySelectorAll('.mobile-menu-item').forEach((item, index) => {
      item.style.transitionDelay = open && !reduceMotion ? `${index * 60}ms` : '0ms';
      item.style.opacity = open ? '1' : '0';
      item.style.transform = open ? 'translateX(0)' : 'translateX(24px)';
    });
    menuBtn.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}" class="h-6 w-6"></i>`;
    if (window.lucide) lucide.createIcons();
    (open ? closeBtn : menuBtn).focus();
  };
  menuBtn.addEventListener('click', () => setMenuOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
  closeBtn.addEventListener('click', () => setMenuOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') setMenuOpen(false);
  });
  /* ---------- Hide on scroll down, show on scroll up ---------- */
  // Moves the sticky `top` (not a transform) so the fixed mobile menu inside the nav keeps working.
  const nav = mobileMenu.closest('nav');
  let lastY = window.scrollY, ticking = false, hidden = false;
  const setHidden = (hide) => {
    if (hide === hidden) return;
    hidden = hide;
    nav.style.top = hide ? `-${nav.offsetHeight + 4}px` : '0px';
    nav.classList.toggle('is-hidden', hide);
  };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY, delta = y - lastY;
      nav.classList.toggle('is-scrolled', y > 10);
      if (menuBtn.getAttribute('aria-expanded') === 'true' || y <= nav.offsetHeight) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6 || y <= nav.offsetHeight) lastY = y;
      ticking = false;
    });
  }, { passive: true });
  nav.classList.toggle('is-scrolled', window.scrollY > 10);
  // Keyboard users tabbing into the nav always see it
  nav.addEventListener('focusin', () => setHidden(false));

  script.remove();
})();
