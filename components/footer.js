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
    ['cpu', 'Copper Wire Manufacturing'],
    ['trending-up', 'Performance Digital Marketing', 'digital-marketing.html'],
    ['recycle', 'Organic Waste Management', 'organic-waste.html']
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
              Integrated multi-sector enterprise operating across civil construction, multi-specialty healthcare, global trading, copper wire manufacturing, and digital marketing.
            </p>
            <a href="quote.html" class="ux-arrow-btn mt-7"><svg viewBox="0 0 24 24" class="ux-arr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path></svg><span class="ux-text">Request a Quote</span><span class="ux-circle"></span><svg viewBox="0 0 24 24" class="ux-arr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path></svg></a>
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
                <span class="pt-1.5">2nd Floor, No. 14/136, Basavanagudi, Bengaluru, Karnataka - 560004</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="phone-call" class="h-4 w-4"></i></span>
                <a href="tel:+919916304010" class="pt-1.5 transition hover:text-white">+91 99163 04010</a>
              </li>
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="mail" class="h-4 w-4"></i></span>
                <a href="mailto:uthiracorpvt@gmail.com" class="break-all pt-1.5 transition hover:text-white">uthiracorpvt@gmail.com</a>
              </li>
              <li class="flex items-start gap-3">
                <span class="${tile}"><i data-lucide="clock" class="h-4 w-4"></i></span>
                <span class="pt-1.5">Mon&ndash;Sat, 09:00&ndash;18:30 IST</span>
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
  `;

  const script = document.currentScript;
  if (!script || !script.parentNode) throw new Error('Unable to mount the shared site footer.');
  script.insertAdjacentHTML('beforebegin', markup);
  script.remove();
})();