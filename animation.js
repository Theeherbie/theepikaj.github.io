/* Premium + futuristic motion layer for Theepika Jayasekaran's portfolio.
   Load this file just before </body>. */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("has-motion");

  // Reveal meaningful page blocks as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    "section, .stat, .skill-group, .project, .timeline-item, .cert, .rec-card, .rec-honors, .info-card, .contact-grid > div"
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (element.matches(".stat, .rec-card, .info-card, .cert, .skill-group")) {
      element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    }
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach(element => observer.observe(element));
  }

  // Count up the portfolio metrics once, while preserving suffixes and commas.
  const counters = document.querySelectorAll(".stat .num");
  const animateCounter = element => {
    if (element.dataset.counted) return;
    element.dataset.counted = "true";

    const original = element.textContent.trim();
    const match = original.match(/^([\d,]+)(.*)$/);
    if (!match) return;

    const target = Number(match[1].replace(/,/g, ""));
    const suffix = match[2] || "";
    if (!Number.isFinite(target) || target === 0) return;

    const duration = 1250;
    const startTime = performance.now();
    const format = value => Math.round(value).toLocaleString("en-IN");

    const tick = now => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = format(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else element.textContent = original;
    };
    requestAnimationFrame(tick);
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
  } else {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.65 });
    counters.forEach(counter => counterObserver.observe(counter));
  }

  // Add a subtle active state to the navigation item for the visible section.
  const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }
})(); 
