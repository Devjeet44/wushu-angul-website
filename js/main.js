(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const d = SITE_DATA;

  /* ---------- Header brand text / footer / contact ---------- */
  document.querySelectorAll("[data-assoc-name]").forEach((el) => (el.textContent = d.association.name));
  document.querySelectorAll("[data-assoc-short]").forEach((el) => (el.textContent = d.association.shortName));
  document.querySelectorAll("[data-assoc-tagline]").forEach((el) => (el.textContent = d.association.tagline));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  const contactEmail = document.getElementById("contact-email");
  if (contactEmail) {
    contactEmail.textContent = d.contact.email;
    contactEmail.href = `mailto:${d.contact.email}`;
  }
  const contactPhone = document.getElementById("contact-phone");
  if (contactPhone) {
    contactPhone.textContent = d.contact.phone;
    contactPhone.href = `tel:${d.contact.phone.replace(/\s+/g, "")}`;
  }
  const contactAddress = document.getElementById("contact-address");
  if (contactAddress) contactAddress.textContent = d.contact.address;

  ["facebook", "instagram", "youtube"].forEach((key) => {
    const link = document.querySelector(`[data-social="${key}"]`);
    if (link) link.href = d.contact.social[key] || "#";
  });

  /* ---------- About ---------- */
  const aboutText = document.getElementById("about-text");
  if (aboutText) {
    aboutText.innerHTML = d.about.paragraphs.map((p) => `<p class="mb-4 last:mb-0">${p}</p>`).join("");
  }

  const statsGrid = document.getElementById("about-stats");
  if (statsGrid) {
    statsGrid.innerHTML = d.about.stats
      .map(
        (s, i) => `
      <div class="text-center px-4">
        <div class="stat-number font-heading text-4xl sm:text-5xl font-bold text-primary" data-target="${s.value}" data-suffix="${s.suffix || ""}">0</div>
        <div class="mt-2 text-sm sm:text-base text-foreground/70 tracking-wide uppercase">${s.label}</div>
      </div>`
      )
      .join("");
  }

  /* ---------- Gallery ---------- */
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    galleryGrid.innerHTML = d.gallery
      .map((item, i) => {
        if (item.src) {
          return `
          <button type="button" class="gallery-tile reveal group relative aspect-square overflow-hidden rounded-xl bg-muted focus-ring" data-index="${i}" style="transition-delay:${(i % 4) * 60}ms">
            <img src="${item.src}" alt="${item.alt}" loading="lazy" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
            <span class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></span>
          </button>`;
        }
        return `
        <div class="gallery-tile reveal relative aspect-square overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/60 flex flex-col items-center justify-center gap-2 text-foreground/40" style="transition-delay:${(i % 4) * 60}ms">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span class="text-xs uppercase tracking-wide">Photo coming soon</span>
        </div>`;
      })
      .join("");

    galleryGrid.querySelectorAll(".gallery-tile[data-index]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index)));
    });
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  function openLightbox(index) {
    const item = d.gallery[index];
    if (!item || !item.src || !lightbox) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightbox.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
    document.body.classList.remove("overflow-hidden");
  }
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- Announcements (tabs) ---------- */
  function formatDate(iso) {
    const date = new Date(iso);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }

  function renderAnnouncementList(containerId, items, badgeLabel, badgeClass) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!items.length) {
      el.innerHTML = `<p class="text-foreground/60 italic">No entries yet — check back soon.</p>`;
      return;
    }
    el.innerHTML = items
      .map(
        (item, i) => `
      <article class="reveal rounded-xl border border-border bg-white/70 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300" style="transition-delay:${i * 70}ms">
        <div class="flex items-center gap-3 mb-2">
          <span class="inline-flex items-center rounded-full ${badgeClass} px-3 py-1 text-xs font-semibold uppercase tracking-wide">${badgeLabel}</span>
          <time class="text-sm text-foreground/60">${formatDate(item.date)}</time>
        </div>
        <h3 class="font-heading text-xl font-semibold text-foreground mb-1">${item.title}</h3>
        <p class="text-foreground/75 leading-relaxed">${item.description}</p>
      </article>`
      )
      .join("");
  }

  renderAnnouncementList("upcoming-list", d.announcements.upcoming, "Upcoming", "bg-primary/10 text-primary");
  renderAnnouncementList("past-list", d.announcements.past, "Completed", "bg-muted text-foreground/60");

  const tabButtons = document.querySelectorAll("[data-tab-target]");
  const tabPanels = document.querySelectorAll("[data-tab-panel]");
  function activateTab(target) {
    tabButtons.forEach((btn) => {
      const active = btn.dataset.tabTarget === target;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-primary", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("text-foreground/60", !active);
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.dataset.tabPanel !== target);
    });
  }
  tabButtons.forEach((btn) => btn.addEventListener("click", () => activateTab(btn.dataset.tabTarget)));
  if (tabButtons.length) activateTab(tabButtons[0].dataset.tabTarget);

  /* ---------- Medals ---------- */
  const medalMeta = {
    gold: { label: "Gold", class: "bg-amber-100 text-amber-700 border-amber-300" },
    silver: { label: "Silver", class: "bg-slate-100 text-slate-600 border-slate-300" },
    bronze: { label: "Bronze", class: "bg-orange-100 text-orange-700 border-orange-300" },
  };

  function renderMedalTable(level) {
    const entries = d.medals[level] || [];
    const counts = { gold: 0, silver: 0, bronze: 0 };
    entries.forEach((e) => counts[e.medal]++);

    const summaryEl = document.getElementById(`medal-summary-${level}`);
    if (summaryEl) {
      summaryEl.innerHTML = Object.entries(counts)
        .map(
          ([type, count]) => `
        <div class="flex items-center gap-2 rounded-full border ${medalMeta[type].class} px-4 py-1.5">
          <span class="font-heading font-bold text-lg">${count}</span>
          <span class="text-xs uppercase tracking-wide">${medalMeta[type].label}</span>
        </div>`
        )
        .join("");
    }

    const listEl = document.getElementById(`medal-list-${level}`);
    if (listEl) {
      if (!entries.length) {
        listEl.innerHTML = `<p class="text-foreground/60 italic">No results recorded yet.</p>`;
      } else {
        listEl.innerHTML = entries
          .map(
            (e, i) => `
          <li class="reveal flex items-center justify-between gap-4 rounded-lg border border-border bg-white/70 px-4 py-3" style="transition-delay:${i * 50}ms">
            <div class="min-w-0">
              <p class="font-medium text-foreground truncate">${e.athlete}</p>
              <p class="text-sm text-foreground/60 truncate">${e.event} &middot; ${e.year}</p>
            </div>
            <span class="shrink-0 inline-flex items-center rounded-full border ${medalMeta[e.medal].class} px-3 py-1 text-xs font-semibold uppercase tracking-wide">${medalMeta[e.medal].label}</span>
          </li>`
          )
          .join("");
      }
    }
  }
  ["state", "national", "international"].forEach(renderMedalTable);

  const medalTabButtons = document.querySelectorAll("[data-medal-tab-target]");
  const medalPanels = document.querySelectorAll("[data-medal-panel]");
  function activateMedalTab(target) {
    medalTabButtons.forEach((btn) => {
      const active = btn.dataset.medalTabTarget === target;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("border-primary", active);
      btn.classList.toggle("text-primary", active);
      btn.classList.toggle("border-transparent", !active);
      btn.classList.toggle("text-foreground/50", !active);
    });
    medalPanels.forEach((panel) => panel.classList.toggle("hidden", panel.dataset.medalPanel !== target));
  }
  medalTabButtons.forEach((btn) => btn.addEventListener("click", () => activateMedalTab(btn.dataset.medalTabTarget)));
  if (medalTabButtons.length) activateMedalTab(medalTabButtons[0].dataset.medalTabTarget);

  /* ---------- People ---------- */
  function personCard(person, i, isLeader) {
    const initials = person.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return `
    <div class="reveal flex flex-col items-center text-center" style="transition-delay:${i * 60}ms">
      <div class="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full ${isLeader ? "ring-4 ring-primary/30" : "ring-2 ring-border"} overflow-hidden bg-muted flex items-center justify-center">
        ${
          person.photo
            ? `<img src="${person.photo}" alt="${person.name}" class="h-full w-full object-cover" loading="lazy" />`
            : `<span class="font-heading text-2xl font-bold text-foreground/40">${initials}</span>`
        }
      </div>
      <p class="mt-3 font-heading font-semibold text-foreground">${person.name}</p>
      <p class="text-sm text-primary uppercase tracking-wide">${person.role}</p>
    </div>`;
  }

  const leadershipGrid = document.getElementById("leadership-grid");
  if (leadershipGrid) {
    leadershipGrid.innerHTML = d.people.leadership.map((p, i) => personCard(p, i, true)).join("");
  }
  const athletesGrid = document.getElementById("athletes-grid");
  if (athletesGrid) {
    athletesGrid.innerHTML = d.people.athletes.map((p, i) => personCard(p, i, false)).join("");
  }

  /* ---------- Nav: mobile toggle + scroll shrink + active link ---------- */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  navToggle?.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("flex");
    mobileMenu.classList.toggle("hidden", !isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileMenu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");
      navToggle?.setAttribute("aria-expanded", "false");
    })
  );

  let lastScrollY = window.scrollY;
  function onScroll() {
    if (!header) return;
    header.classList.toggle("shadow-md", window.scrollY > 8);
    header.classList.toggle("py-2", window.scrollY > 8);
    header.classList.toggle("py-4", window.scrollY <= 8);
    lastScrollY = window.scrollY;
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle("text-primary", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  if (prefersReducedMotion) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("reveal-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    // Elements are injected dynamically above, so observe after a tick.
    requestAnimationFrame(() => {
      document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    });
  }

  /* ---------- Count-up stats ---------- */
  function animateCount(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const statObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  requestAnimationFrame(() => {
    document.querySelectorAll(".stat-number").forEach((el) => statObserver.observe(el));
  });

  /* ---------- Contact form (static — no backend yet) ---------- */
  const contactForm = document.getElementById("contact-form");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("contact-form-status");
    if (status) {
      status.textContent = "Thanks! This form isn't connected to a backend yet — please email us directly for now.";
      status.classList.remove("hidden");
    }
    contactForm.reset();
  });
})();
