(() => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  /* Dropdown menus: add, remove or reorder items here */
  const aboutMenu = {
    items: [
      { href: 'about.html#about', icon: 'building', title: 'Our Story', desc: 'Who we are and how we started' },
      { href: 'about.html#mission-vision', icon: 'target', title: 'Mission & Vision', desc: 'What drives us and where we are heading' },
      { href: 'about.html#how-we-work', icon: 'workflow', title: 'How We Work', desc: 'Our process from first call to delivery' }
    ],
    footer: { href: 'contact.html', icon: 'message-circle', label: 'Talk to our team' }
  };
  const businessMenu = {
    items: [
      { href: 'construction.html', icon: 'hard-hat', title: 'Construction', desc: 'Civil, commercial, industrial & water plants' },
      { href: 'hospital.html', icon: 'heart-pulse', title: 'Hospital', desc: '250-bed multi-specialty hospital, 24/7 care' },
      { href: 'trading.html', icon: 'boxes', title: 'Industrial Trading', desc: 'Metal scrap, steel & commodity supply' },
      { href: 'cnc-tools.html', icon: 'drill', title: 'CNC Cutting Tools', desc: 'End mills, drills, inserts & tool holders' },
      { href: 'digital-marketing.html', icon: 'trending-up', title: 'Digital Marketing', desc: 'SEO, websites, apps & automation' },
      { href: 'organic-waste.html', icon: 'recycle', title: 'Organic Waste Management', desc: 'Gaia 800 bulk compost kit, smell-free' }
    ],
    footer: { href: 'business.html', icon: 'book-open', label: 'Learn more about all our businesses' }
  };

  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About', menu: aboutMenu },
    { href: 'business.html', label: 'Our Business', menu: businessMenu },
    { href: 'blog.html', label: 'Blog', also: ['blog-post.html'] },
    { href: 'contact.html', label: 'Contact' }
  ];
  const pageOf = (href) => href.split('#')[0];
  const active = (p) => currentPage === p.href || (p.also || []).includes(currentPage) || (p.menu ? p.menu.items : []).some((m) => pageOf(m.href) === currentPage);
  const linkColor = (on) => on ? 'text-[#F5232D]' : 'text-white transition hover:text-[#F5232D]';
  const mobileItemStyle = 'opacity:0;transform:translateX(24px);transition:opacity .25s ease,transform .25s ease';

  const dropdownPanel = (menu) => `
    <div class="nav-dd-panel absolute left-1/2 top-full z-50 w-[22rem] pt-4">
      <div class="overflow-hidden rounded-2xl bg-white p-2 text-left shadow-2xl ring-1 ring-black/5">
        ${menu.items.map((m) => `
        <a href="${m.href}" class="group/item flex items-start gap-4 rounded-xl px-4 py-3.5 transition hover:bg-[#fffafa]">
          <i data-lucide="${m.icon}" class="mt-0.5 h-5 w-5 shrink-0 text-[#0b1b3a] transition group-hover/item:text-[#F5232D]"></i>
          <span>
            <span class="block text-[15px] font-semibold text-[#0b1b3a]">${m.title}</span>
            <span class="mt-1 block text-sm text-black/55">${m.desc}</span>
          </span>
        </a>`).join('')}
        <div class="mx-2 mt-1 border-t border-black/10"></div>
        <a href="${menu.footer.href}" class="group/item flex items-center gap-2.5 rounded-xl px-4 py-3.5 text-sm text-black/60 transition hover:text-[#F5232D]">
          <i data-lucide="${menu.footer.icon}" class="h-4 w-4 shrink-0"></i>
          <span>${menu.footer.label} <span class="inline-block transition group-hover/item:translate-x-1">&rarr;</span></span>
        </a>
      </div>
    </div>`;

  const desktopLinks = pages.map((p, i) => p.menu ? `
    <li class="nav-in nav-dd relative" style="--d:${150 + i * 70}ms">
      <a href="${p.href}" class="nav-dd-btn nav-link inline-flex items-center gap-1 text-sm font-medium ${linkColor(active(p))}"${active(p) ? ' aria-current="page"' : ''} aria-haspopup="true" aria-expanded="false">
        ${p.label}<i data-lucide="chevron-down" class="nav-dd-chev h-4 w-4"></i>
      </a>
      ${dropdownPanel(p.menu)}
    </li>` : `
    <li class="nav-in" style="--d:${150 + i * 70}ms"><a href="${p.href}"${active(p) ? ' aria-current="page"' : ''} class="nav-link text-sm font-medium ${linkColor(active(p))}">${p.label}</a></li>
  `).join('');

  const mobileLinks = pages.map((p, i) => p.menu ? `
    <li class="mobile-menu-item" style="${mobileItemStyle}">
      <div class="flex items-center gap-2">
        <a href="${p.href}"${active(p) ? ' aria-current="page"' : ''} class="flex-1 rounded-lg px-3 py-3 text-lg font-medium ${active(p) ? 'text-[#F5232D]' : 'text-white transition hover:bg-white/10 hover:text-[#F5232D]'}">${p.label}</a>
        <button type="button" class="mobile-dd-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white ring-1 ring-white/15 transition hover:bg-white/10" aria-expanded="false" aria-controls="mobile-dd-list-${i}" aria-label="Show ${p.label} sections">
          <i data-lucide="chevron-down" class="mobile-dd-chev h-5 w-5 transition-transform"></i>
        </button>
      </div>
      <ul id="mobile-dd-list-${i}" class="ml-3 hidden space-y-1 border-l border-white/15 pl-3">
        ${p.menu.items.map((m) => `
        <li><a href="${m.href}" class="mobile-dd-link flex items-start gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/10">
          <i data-lucide="${m.icon}" class="mt-0.5 h-5 w-5 shrink-0 text-[#F5232D]"></i>
          <span><span class="block font-medium ${currentPage === m.href ? 'text-[#F5232D]' : 'text-white'}">${m.title}</span><span class="block text-sm text-white/60">${m.desc}</span></span>
        </a></li>`).join('')}
        <li><a href="${p.menu.footer.href}" class="mobile-dd-link block rounded-lg px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">${p.menu.footer.label} &rarr;</a></li>
      </ul>
    </li>` : `
    <li class="mobile-menu-item" style="${mobileItemStyle}"><a href="${p.href}"${active(p) ? ' aria-current="page"' : ''} class="block rounded-lg px-3 py-3 text-lg font-medium ${active(p) ? 'text-[#F5232D]' : 'text-white transition hover:bg-white/10 hover:text-[#F5232D]'}">${p.label}</a></li>
  `).join('');

  const markup = `
    <nav id="site-nav" class="sticky top-0 z-50 border-b border-white/10 bg-[#0b1b3a] shadow-md">
      <div class="nav-inner mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="index.html" class="nav-in flex items-center" style="--d:0ms">
          <img src="./assets/logo.png" alt="Uthira Corp Logo" class="nav-logo h-20 w-auto object-contain md:h-24" />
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
      <div id="mobile-menu" class="md:hidden" style="position:fixed;inset:0;z-index:60;height:100vh;height:100dvh;overflow-y:auto;transform:translateX(100%);display:none;background:#0b1b3a" aria-hidden="true" inert>
        <div class="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6">
          <a href="index.html" class="flex items-center">
            <img src="./assets/logo.png" alt="Uthira Corp Logo" class="h-20 w-auto object-contain md:h-24" />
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
      /* "Our Business" dropdown: opens on hover, keyboard focus or click */
      .nav-dd-panel{opacity:0;visibility:hidden;transform:translate(-50%,8px);transition:opacity .2s ease,transform .25s cubic-bezier(.22,1,.36,1),visibility 0s linear .25s}
      .nav-dd:hover .nav-dd-panel,.nav-dd.is-open .nav-dd-panel{opacity:1;visibility:visible;transform:translate(-50%,0);transition-delay:0s}
      .nav-dd-chev{transition:transform .25s ease}
      .nav-dd:hover .nav-dd-chev,.nav-dd.is-open .nav-dd-chev{transform:rotate(180deg)}
      .nav-dd:hover .nav-link::after,.nav-dd.is-open .nav-link::after{transform:scaleX(1)}
      .mobile-dd-btn[aria-expanded="true"] .mobile-dd-chev{transform:rotate(180deg)}
      @media (prefers-reduced-motion:reduce){#site-nav .nav-in{animation:none}#site-nav,#site-nav .nav-inner,#site-nav .nav-logo,.nav-link::after,.nav-dd-panel,.nav-dd-chev{transition:none}}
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
    clearTimeout(mobileMenu._hideTimer);
    if (open) {
      mobileMenu.style.display = 'block';
      void mobileMenu.offsetWidth; // let the browser place it off-screen first, so it slides in
    } else {
      mobileMenu._hideTimer = setTimeout(() => { mobileMenu.style.display = 'none'; }, reduceMotion ? 0 : 400);
    }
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

  /* ---------- Dropdown menus (desktop) ---------- */
  const dropdowns = [...document.querySelectorAll('#site-nav .nav-dd')];
  const setDropdown = (dd, open) => {
    dd.classList.toggle('is-open', open);
    dd.querySelector('.nav-dd-btn').setAttribute('aria-expanded', String(open));
  };
  const closeDropdowns = (except) => dropdowns.forEach((dd) => { if (dd !== except) setDropdown(dd, false); });
  dropdowns.forEach((dd) => {
    const btn = dd.querySelector('.nav-dd-btn');
    btn.addEventListener('focus', () => { closeDropdowns(dd); setDropdown(dd, true); });
    dd.addEventListener('mouseenter', () => { closeDropdowns(dd); btn.setAttribute('aria-expanded', 'true'); });
    dd.addEventListener('mouseleave', () => setDropdown(dd, false));
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) setDropdown(dd, false); });
    // Close after choosing a link (needed for same-page #section links)
    dd.querySelectorAll('.nav-dd-panel a').forEach((a) => a.addEventListener('click', () => { setDropdown(dd, false); a.blur(); }));
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('#site-nav .nav-dd')) closeDropdowns(); });
  document.addEventListener('keydown', (e) => {
    const open = dropdowns.find((dd) => dd.classList.contains('is-open'));
    if (e.key === 'Escape' && open) { setDropdown(open, false); open.querySelector('.nav-dd-btn').focus(); }
  });

  /* ---------- Dropdown accordions (mobile menu) ---------- */
  document.querySelectorAll('#mobile-menu .mobile-dd-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('hidden', !open);
    });
  });
  // A same-page #section link would leave the menu open over the page
  document.querySelectorAll('#mobile-menu .mobile-dd-link').forEach((a) => {
    a.addEventListener('click', () => { if (pageOf(a.getAttribute('href')) === currentPage) setMenuOpen(false); });
  });

  /* ---------- Hide on scroll down, show on scroll up ---------- */
  // Moves the sticky `top` (not a transform) so the fixed mobile menu inside the nav keeps working.
  const nav = mobileMenu.closest('nav');
  let lastY = window.scrollY, ticking = false, hidden = false;
  const setHidden = (hide) => {
    if (hide === hidden) return;
    hidden = hide;
    if (hide) closeDropdowns();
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
