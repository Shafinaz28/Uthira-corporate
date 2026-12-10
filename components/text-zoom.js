/*
 * Letter zoom on scroll.
 * Every heading with [data-split] (and the home hero <h1>) is split into letters.
 * - Scrolling a heading into view zooms its letters in (small -> full size).
 * - Scrolling it out of view zooms them out again. Scrolling back reverses it.
 * - The first heading on the page (the hero) zooms in on load, then zooms out as you scroll away.
 * Load after GSAP + ScrollTrigger and before the page's own inline script.
 */
document.addEventListener('DOMContentLoaded', () => {
  const headings = [...new Set([
    document.querySelector('#home h1'),
    ...document.querySelectorAll('[data-split]')
  ].filter(Boolean))];

  // Mark them as handled so the page's older word-reveal code skips them
  headings.forEach((h) => { h.removeAttribute('data-split'); h.setAttribute('data-zoom', ''); });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  // Wrap each letter in a span; keep each word together so lines never break mid-word
  function splitLetters(el) {
    // Each letter becomes its own box, so CSS `text-transform: capitalize` would capitalise every
    // letter. Apply the capitalisation here instead and switch it off on the letter boxes.
    const capitalize = getComputedStyle(el).textTransform === 'capitalize';
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (!node.textContent.trim()) return;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(' ');
        const word = document.createElement('span');
        word.className = 'inline-block whitespace-nowrap';
        word.setAttribute('aria-hidden', 'true');
        if (capitalize) { word.style.textTransform = 'none'; part = part.charAt(0).toUpperCase() + part.slice(1); }
        [...part].forEach((ch) => {
          const l = document.createElement('span');
          l.className = 'zl inline-block will-change-transform';
          l.style.transformOrigin = '50% 65%';
          l.textContent = ch;
          word.append(l);
        });
        frag.append(word);
      });
      node.replaceWith(frag);
    });
    return el.querySelectorAll('.zl');
  }

  const hidden = { scale: 0, opacity: 0 };
  const shown = { scale: 1, opacity: 1 };

  headings.forEach((el, i) => {
    const letters = splitLetters(el);
    const stagger = { amount: 0.2, from: 'start' };
    const inHero = el.getBoundingClientRect().top < window.innerHeight * 0.75 && i === 0;

    if (inHero) {
      // Zoom in on page load, then zoom out (scrubbed) as the hero scrolls away
      gsap.fromTo(letters, hidden, {
        ...shown, duration: 0.6, ease: 'back.out(2)', stagger: { amount: 0.6 }, delay: 0.15,
        onComplete: () => gsap.fromTo(letters, shown, {
          ...hidden, ease: 'power1.in', stagger: { amount: 0.4, from: 'end' }, immediateRender: false,
          scrollTrigger: { trigger: el, start: 'clamp(top 30%)', end: 'bottom top', scrub: 0.6 }
        })
      });
      return;
    }

    // Zoom in over the bottom fifth of the screen (fully readable by the time it is 80% down),
    // then zoom out only as it leaves through the top. Scrolling back reverses both.
    gsap.set(letters, hidden);
    gsap.to(letters, { ...shown, ease: 'back.out(1.7)', stagger,
      scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 80%', scrub: 0.5 } });
    gsap.fromTo(letters, shown, { ...hidden, ease: 'power1.in', stagger: { ...stagger, from: 'end' }, immediateRender: false,
      scrollTrigger: { trigger: el, start: 'top 15%', end: 'bottom -5%', scrub: 0.5 } });
  });
});
