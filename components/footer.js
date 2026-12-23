(() => {
  const companyLinks = [
    ['Home', 'index.html'],
    ['About Us', 'about.html'],
    ['Our Business', 'business.html'],
    ['Construction', 'construction.html'],
    ['Digital Marketing', 'digital-marketing.html'],
    ['Blog', 'blog.html'],
    ['Contact', 'contact.html'],
    ['Get Quote', 'quote.html']
  ];
  const divisions = [
    ['hard-hat', 'Civil &amp; Industrial Construction', 'construction.html'],
    ['heart-pulse', 'Multi-Specialty Hospital', 'hospital.html'],
    ['boxes', 'Global Commodity Trading', 'trading.html'],
    ['drill', 'CNC Cutting Tools', 'cnc-tools.html'],
    ['cpu', 'Copper Wire Manufacturing'],
    ['trending-up', 'Performance Digital Marketing', 'digital-marketing.html'],
    ['recycle', 'Organic Waste Management', 'organic-waste.html']
  ];

  /* Social links: replace '#' with the full page link (e.g. https://www.facebook.com/yourpage) */
  const socials = [
    ['Instagram', 'https://www.instagram.com/uthiracorp', 'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]',
      '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"></circle></svg>'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61597717327184', 'hover:bg-[#1877F2]',
      '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.2C16.6 2.1 15.4 2 14.1 2 11.3 2 9.5 3.7 9.5 6.7v1.8H6.5V12h3v10H14V12h2.8l.5-3.5H14z"/></svg>'],
    ['LinkedIn', 'https://www.linkedin.com/company/uthira-corp-private-limited/', 'hover:bg-[#0A66C2]',
      '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z"/></svg>']
  ];

  const link = 'group inline-flex items-center gap-1.5 text-sm text-white/75 transition duration-200 hover:text-white';
  const arrow = '<i data-lucide="chevron-right" class="h-3.5 w-3.5 -ml-1 text-[#F5232D] opacity-0 transition duration-200 group-hover:ml-0 group-hover:opacity-100"></i>';
  const heading = 'text-xs font-semibold uppercase tracking-[0.2em] text-white';
  const underline = '<span class="mt-2 block h-0.5 w-8 bg-[#F5232D]"></span>';
  const tile = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F5232D]';

  const markup = `
    <footer class="relative bg-[#0b1b3a] text-white">
      <div class="h-1 w-full bg-gradient-to-r from-[#F5232D] via-[#F5232D]/60 to-transparent"></div>

      <div class="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          <!-- Brand -->
          <div class="sm:col-span-2 lg:col-span-4">
            <a href="index.html" class="inline-flex items-center" aria-label="Uthira Corp home">
              <img src="./assets/logo.png" alt="Uthira Corp Logo" class="h-16 w-auto object-contain" />
            </a>
            <p class="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Integrated multi-sector enterprise operating across civil construction, multi-specialty healthcare, global trading, CNC cutting tools, copper wire manufacturing, and digital marketing.
            </p>
            <a href="quote.html" class="ux-arrow-btn mt-7"><svg viewBox="0 0 24 24" class="ux-arr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path></svg><span class="ux-text">Request a Quote</span><span class="ux-circle"></span><svg viewBox="0 0 24 24" class="ux-arr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path></svg></a>
            <!-- Social links -->
            <div class="mt-8">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Follow us</p>
              <div class="mt-3 flex items-center gap-3">
                ${socials.map(([name, href, hover, svg]) => `<a href="${href}" ${href === '#' ? '' : 'target="_blank" rel="noopener"'} aria-label="Uthira Corp on ${name}" title="${name}" class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/85 transition duration-200 hover:-translate-y-0.5 hover:text-white ${hover}">${svg}</a>`).join('')}
              </div>
            </div>
          </div>

          <!-- Company -->
          <nav class="lg:col-span-2" aria-label="Company">
            <h3 class="${heading}">Company${underline}</h3>
            <ul class="mt-6 space-y-3">
              ${companyLinks.map(([label, href]) => `<li><a href="${href}" class="${link}">${label}${arrow}</a></li>`).join('')}
            </ul>
          </nav>

          <!-- Divisions -->
          <nav class="lg:col-span-3" aria-label="Our divisions">
            <h3 class="${heading}">Our Divisions${underline}</h3>
            <ul class="mt-6 space-y-3">
              ${divisions.map(([icon, label, href = 'business.html#divisions-list']) => `<li><a href="${href}" class="${link}"><i data-lucide="${icon}" class="h-4 w-4 shrink-0 text-[#F5232D]"></i><span>${label}</span></a></li>`).join('')}
            </ul>
          </nav>

          <!-- Contact -->
          <div class="lg:col-span-3">
            <h3 class="${heading}">Contact${underline}</h3>
            <ul class="mt-6 space-y-3.5 text-sm text-white/80">
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="map-pin" class="h-4 w-4"></i></span>
                <span class="pt-1.5">No 39, 2nd Floor, M N Krishna Rao Road, Basavanagudi, Bengaluru, Karnataka - 560004</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="phone-call" class="h-4 w-4"></i></span>
                <span class="flex flex-col gap-1 pt-1.5"><a href="tel:+919845192255" class="transition hover:text-white">+91 98451 92255</a><a href="tel:+919590902999" class="transition hover:text-white">+91 95909 02999</a><a href="tel:+919150753232" class="transition hover:text-white">+91 91507 53232</a></span>
              </li>
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="mail" class="h-4 w-4"></i></span>
                <span class="flex flex-col gap-1 pt-1.5"><a href="mailto:contact@uthiracorp.com" class="break-all transition hover:text-white">contact@uthiracorp.com</a></span>
              </li>
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="clock" class="h-4 w-4"></i></span>
                <span class="pt-1.5">Open 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 md:flex-row">
          <p class="text-center md:text-left">&copy; <span id="year"></span> Uthira Corp Private Limited. All rights reserved.</p>
          <div class="flex items-center justify-center gap-6">
            <a href="privacy.html" class="transition hover:text-white">Privacy Policy</a>
            <a href="terms.html" class="transition hover:text-white">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>

    <a href="tel:+919150753232" aria-label="Call Uthira Corp" title="Call us: +91 91507 53232"
       class="fixed bottom-[5.5rem] right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5232D] text-white shadow-lg shadow-black/25 transition duration-200 hover:scale-110 hover:bg-[#d81b24] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5232D]/40 md:bottom-[6rem] md:right-6">
      <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>
      </svg>
    </a>

    <a href="https://wa.me/919150753232?text=Hello%20Uthira%20Corp%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
       target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp"
       class="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition duration-200 hover:scale-110 hover:bg-[#1ebe5a] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 md:bottom-6 md:right-6">
      <span class="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30"></span>
      <svg viewBox="0 0 32 32" class="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-1.95 0-3.86-.52-5.53-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.76 10.76 0 0 1 5.2 16c0-5.97 4.86-10.82 10.84-10.82 5.97 0 10.8 4.85 10.8 10.82 0 5.97-4.84 10.8-10.8 10.8Zm5.93-8.1c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.83 1.06-1.02 1.27-.19.22-.38.24-.7.08-.33-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.91-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.33-1.13 1.1-1.13 2.69 0 1.58 1.16 3.12 1.32 3.33.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.04.13.62-.09 1.92-.79 2.19-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.37Z"/>
      </svg>
    </a>
  `;

  const script = document.currentScript;
  if (!script || !script.parentNode) throw new Error('Unable to mount the shared site footer.');
  script.insertAdjacentHTML('beforebegin', markup);
  script.remove();
})();