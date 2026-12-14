/* Blog posts, shared by the Home page, blog.html and blog-post.html.
   To add a post: copy one block, give it a new unique `slug`, and put it anywhere in the list
   (posts are sorted newest first by `date`). `body` is HTML: use <p>, <h2>, <ul><li>.
   `img` is a file in ./assets/. */
window.UTHIRA_BLOG = [
  {
    slug: 'pre-engineered-steel-industrial-projects',
    category: 'Construction',
    date: '2026-12-08',
    readTime: 5,
    img: 'civilconstruction.png',
    title: 'Why pre-engineered steel is winning industrial projects',
    excerpt: 'Faster timelines, lower cost and flexible expansion for modern factories.',
    body: `
      <p>For factories, warehouses and workshops, pre-engineered steel buildings (PEB) have become the first choice for owners who need space quickly without compromising on strength. Instead of fabricating every member on site, the main frames, purlins and sheeting are designed and cut in a factory, then bolted together on a prepared foundation.</p>
      <h2>Faster to build</h2>
      <p>Because fabrication happens in parallel with foundation work, a PEB structure can be ready weeks or even months sooner than a conventional RCC building of the same size. For a business waiting to start production, that time saved is revenue earned.</p>
      <h2>Lower overall cost</h2>
      <ul>
        <li>Members are designed to carry only the load they need, so less steel is used.</li>
        <li>Lighter structures need smaller foundations.</li>
        <li>Shorter schedules reduce labour and site overheads.</li>
      </ul>
      <h2>Easy to expand</h2>
      <p>A PEB can be extended later by adding bays at the ends, so a factory can grow with demand without tearing down what already works. Large clear spans also leave the floor free for machinery and material movement.</p>
      <h2>Getting it right</h2>
      <p>The benefits depend on good design and careful erection: correct wind and crane loads, a level foundation with accurate anchor bolts, and proper roof drainage. Our team handles the design, fabrication coordination and erection as one turnkey package, so you have a single point of contact from survey to handover.</p>
    `
  },
  {
    slug: 'occupational-health-programs-for-employers',
    category: 'Healthcare',
    date: '2026-11-10',
    readTime: 4,
    img: 'hospital.png',
    title: 'Occupational health programs every employer should run',
    excerpt: 'How cashless tie-ups keep teams healthy and projects on schedule.',
    body: `
      <p>Healthy teams work safely and stay on schedule. For factories, construction sites and large offices, a structured occupational health program is one of the simplest ways to reduce absenteeism and accidents.</p>
      <h2>Pre-employment and periodic check-ups</h2>
      <p>Baseline health checks when workers join, followed by periodic reviews, help catch problems early, especially for roles with noise, dust or chemical exposure.</p>
      <h2>Emergency readiness</h2>
      <p>A tie-up with a nearby hospital that offers 24/7 emergency and trauma care means injured workers get treatment without delay. Cashless arrangements remove paperwork at the worst possible moment.</p>
      <h2>What a good program includes</h2>
      <ul>
        <li>Annual health camps on site</li>
        <li>First-aid training for supervisors</li>
        <li>Clear referral and ambulance process</li>
        <li>Health records kept confidential and up to date</li>
      </ul>
      <p>Our hospital team works with employers to set up programs that fit their workforce size, shift patterns and risks.</p>
    `
  },
  {
    slug: 'buying-industrial-metals-and-steel',
    category: 'Trading',
    date: '2026-10-28',
    readTime: 3,
    img: 'metalscrap.png',
    title: 'A buyer\'s checklist for industrial metals and steel',
    excerpt: 'Five things to confirm before you place a bulk order for metals or structural steel.',
    body: `
      <p>Bulk metal purchases tie up a lot of working capital, so a few checks before ordering can save money and delays later.</p>
      <h2>1. Grade and specification</h2>
      <p>Confirm the exact grade, size and standard required by your drawings or process, and ask for test certificates with every lot.</p>
      <h2>2. Pricing basis</h2>
      <p>Understand whether the price is fixed or linked to a market index, and how long the quote is valid.</p>
      <h2>3. Delivery schedule</h2>
      <p>Match deliveries to your project or production plan so material neither runs short nor sits in the yard for months.</p>
      <h2>4. Storage and handling</h2>
      <p>Plan covered storage and handling equipment in advance, especially for coils, sheets and long sections.</p>
      <h2>5. One reliable supplier</h2>
      <p>Working with a single trusted supplier for multiple materials simplifies paperwork, quality checks and payments.</p>
    `
  },
  {
    slug: 'b2b-digital-marketing-qualified-leads',
    category: 'Digital Marketing',
    date: '2026-10-14',
    readTime: 5,
    img: 'digitalmarketing.png',
    title: 'How B2B brands can turn digital marketing into qualified leads',
    excerpt: 'A practical guide to SEO, paid media, and LinkedIn campaigns that drive measurable growth.',
    body: `
      <p>Many B2B companies run ads and post on social media, but struggle to connect that activity to real enquiries. The fix is to plan digital marketing around the buyer's journey and measure what matters.</p>
      <h2>Be found when buyers search</h2>
      <p>SEO puts your website in front of people already looking for your product or service. Clear service pages, local listings and helpful articles build steady, free traffic over time.</p>
      <h2>Use paid ads for speed</h2>
      <p>Google and LinkedIn ads can bring enquiries within days. Target narrowly by industry, location and job role, and send traffic to a focused landing page, not just your home page.</p>
      <h2>Measure leads, not likes</h2>
      <ul>
        <li>Track form fills, calls and WhatsApp clicks as conversions</li>
        <li>Record the source of each enquiry in your CRM</li>
        <li>Review cost per qualified lead every month</li>
      </ul>
      <p>With the right tracking, you can see which channels bring real business and move budget to what works.</p>
    `
  }
];

/* ---------- Helpers (no need to edit) ---------- */
window.UthiraBlog = (() => {
  const posts = [...window.UTHIRA_BLOG].sort((a, b) => b.date.localeCompare(a.date));
  const url = (p) => `blog-post.html?post=${encodeURIComponent(p.slug)}`;
  const formatDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const meta = (p) => `
    <div class="flex flex-wrap items-center gap-3 text-xs font-semibold text-black/60">
      <span class="rounded-full bg-[#F5232D]/10 px-3 py-1 text-[#F5232D]">${esc(p.category)}</span>
      <span class="flex items-center gap-1"><i data-lucide="calendar" class="h-3.5 w-3.5"></i>${formatDate(p.date)}</span>
      <span class="flex items-center gap-1"><i data-lucide="clock" class="h-3.5 w-3.5"></i>${p.readTime} min read</span>
    </div>`;
  /* Card used on the Home page, the Blog page and under each article. `extra` adds classes to the <article>. */
  const card = (p, extra = '') => `
    <article class="${extra} card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
      <div class="overflow-hidden"><img src="./assets/${p.img}" alt="" loading="lazy" class="h-52 w-full object-cover transition duration-700 group-hover:scale-110" /></div>
      <div class="flex flex-1 flex-col p-6">
        ${meta(p)}
        <h3 class="mt-4 text-lg font-bold leading-snug text-[#0b1b3a] transition group-hover:text-[#F5232D]">
          <a href="${url(p)}" class="after:absolute after:inset-0">${esc(p.title)}</a>
        </h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-black/70">${esc(p.excerpt)}</p>
        <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1b3a] group-hover:text-[#F5232D]">Read more <i data-lucide="arrow-up-right" class="h-4 w-4"></i></span>
      </div>
    </article>`;
  return { posts, url, formatDate, esc, meta, card, find: (slug) => posts.find((p) => p.slug === slug) };
})();
