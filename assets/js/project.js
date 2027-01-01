(() => {
  /* =========================================================
     1. Sticky header scroll state
     ========================================================= */
  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 48);
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  /* =========================================================
     2. Mobile dropdown menu (small screens only)
     ========================================================= */
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const MOBILE_QUERY = window.matchMedia("(max-width: 768px)");

  // Open or close the mobile menu.
  const setDrawerState = (open) => {
    if (!drawer || !backdrop || !menuToggle) return;
    const shouldOpen = Boolean(open && MOBILE_QUERY.matches);
    drawer.classList.toggle("is-open", shouldOpen);
    drawer.setAttribute("aria-hidden", String(!shouldOpen));
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
    menuToggle.classList.toggle("is-open", shouldOpen);
    backdrop.hidden = !shouldOpen;
  };

  setDrawerState(false);

  if (menuToggle && drawer && backdrop) {
    menuToggle.addEventListener("click", () => {
      setDrawerState(!drawer.classList.contains("is-open"));
    });
    backdrop.addEventListener("click", () => setDrawerState(false));
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawerState(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerState(false);
      }
    });
    MOBILE_QUERY.addEventListener("change", (e) => {
      if (!e.matches) setDrawerState(false);
    });
  }

  /* =========================================================
     3. Light / dark theme
     ========================================================= */
  const themeToggle = document.getElementById("theme-toggle");
  const THEME_KEY = "endqo_theme";

  // Switch between light and dark, and remember the choice.
  const applyTheme = (theme) => {
    const isLight = theme === "light";
    document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
    document.body.classList.toggle("light-theme", isLight);
    if (themeToggle) {
      const isEn = document.documentElement.lang === "en";
      themeToggle.setAttribute(
        "aria-label",
        isLight ? (isEn ? "Switch to dark mode" : "التبديل إلى الوضع الغامق") : isEn ? "Switch to light mode" : "التبديل إلى الوضع الفاتح"
      );
    }
  };

  applyTheme(localStorage.getItem(THEME_KEY) || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "light" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* =========================================================
     4. Project cards translation
     ========================================================= */
  const CARD_TRANSLATIONS = {
    en: [
      {
        host: "RAILWAY",
        status: "● Live now · Featured project",
        title: "A Store",
        desc: "An Arabic online store for teachers' books and notes, published and running now on Railway, and built on a Python backend.",
        bullets: [
          "A catalogue ordered by subject and school grade",
          "A cart, a wishlist and a customer account",
          "Cash on delivery, or Vodafone Cash and InstaPay",
          "Delivery inside the governorate",
        ],
        openBtn: "Open the site ↗",
        detailsBtn: "View image",
        expandAria: "View the image in full size",
        imgAlt: "A Store website preview",
      },
      {
        host: "GITHUB PAGES",
        status: "● Live now · Accounting system",
        title: "Store Ledger",
        desc: "An accounts ledger for shops to manage daily transactions, debts, and the budget of each item, with clear profit reports.",
        bullets: [
          "Recording transactions, expenses and debts with ease",
          "Tracking the budget of each item and account movement",
          "Published and tested on GitHub Pages",
        ],
        openBtn: "Open the site ↗",
        detailsBtn: "View image",
        expandAria: "View the image in full size",
        imgAlt: "Store Ledger website preview",
      },
    ],
  };

  const cards = Array.from(document.querySelectorAll(".project-showcase-card"));
  const originalCards = cards.map((card) => ({
    host: card.querySelector(".project-host-pill")?.textContent || "",
    status: card.querySelector(".project-status-pill")?.textContent || "",
    title: card.querySelector(".project-card-title")?.textContent || "",
    desc: card.querySelector(".project-card-desc")?.textContent || "",
    bullets: Array.from(card.querySelectorAll(".project-bullets li")).map((li) => li.textContent.trim()),
    openBtn: card.querySelector(".project-card-actions a")?.textContent || "",
    detailsBtn: card.querySelector(".project-details-btn")?.textContent || "",
    expandAria: card.querySelector(".preview-expand-btn")?.getAttribute("aria-label") || "",
    imgAlt: card.querySelector(".preview-img")?.getAttribute("alt") || "",
  }));

  // Re-render the project cards in the chosen language.
  const applyCardLanguage = (lang) => {
    const isEn = lang === "en";
    cards.forEach((card, idx) => {
      const data = isEn ? CARD_TRANSLATIONS.en[idx] : originalCards[idx];
      if (!data) return;

      const hostEl = card.querySelector(".project-host-pill");
      const statusEl = card.querySelector(".project-status-pill");
      const titleEl = card.querySelector(".project-card-title");
      const descEl = card.querySelector(".project-card-desc");
      const bulletEls = Array.from(card.querySelectorAll(".project-bullets li"));
      const openEl = card.querySelector(".project-card-actions a");
      const detailsEl = card.querySelector(".project-details-btn");
      const expandEl = card.querySelector(".preview-expand-btn");
      const imgEl = card.querySelector(".preview-img");

      if (hostEl) hostEl.textContent = data.host;
      if (statusEl) statusEl.textContent = data.status;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;

      bulletEls.forEach((li, bIdx) => {
        if (data.bullets[bIdx] !== undefined) li.textContent = data.bullets[bIdx];
      });

      if (openEl) openEl.textContent = data.openBtn;
      if (detailsEl) detailsEl.textContent = data.detailsBtn;
      if (expandEl) expandEl.setAttribute("aria-label", data.expandAria);
      if (imgEl) imgEl.setAttribute("alt", data.imgAlt);
    });
  };

  /* =========================================================
     5. Full-size image viewer
     ========================================================= */
  const modal = document.getElementById("lightbox-modal");
  const modalBackdrop = document.getElementById("lightbox-backdrop");
  const modalClose = document.getElementById("lightbox-close");
  const modalImg = document.getElementById("lightbox-img");
  const modalTitle = document.getElementById("lightbox-title");

  // Show one project image full size.
  const openLightbox = (src, title) => {
    if (!modal || !modalImg || !src) return;
    modalImg.src = src;
    modalImg.alt = title || "";
    if (modalTitle) modalTitle.textContent = title || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  // Close the full-size image view.
  const closeLightbox = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalImg) modalImg.src = "";
  };

  document.querySelectorAll(".preview-expand-btn, .project-details-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const src = btn.dataset.img || btn.dataset.targetImg || "";
      const card = btn.closest(".project-showcase-card");
      const title =
        card?.querySelector(".project-card-title")?.textContent ||
        btn.dataset.title ||
        btn.dataset.targetTitle ||
        "";
      openLightbox(src, title);
    });
  });

  document.querySelectorAll(".preview-media-box").forEach((mediaBox) => {
    mediaBox.addEventListener("click", () => {
      const img = mediaBox.querySelector(".preview-img");
      const card = mediaBox.closest(".project-showcase-card");
      const title = card?.querySelector(".project-card-title")?.textContent || "";
      if (img && img.getAttribute("src") && img.style.display !== "none") {
        openLightbox(img.getAttribute("src"), title);
      }
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeLightbox);
  if (modalClose) modalClose.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeLightbox();
  });

  /* =========================================================
     6. Arabic / English toggle
     ========================================================= */
  const langToggle = document.getElementById("lang-toggle");
  const LANG_KEY = "endqo_lang";

  const I18N = {
    en: {
      pageTitle: "endqo | Projects",
      pageDesc:
        "endqo projects: A Store and Store Ledger. Two applications published on the internet that you can open and try yourself.",
      home: "Home",
      projects: "Projects",
      team: "Team",
      contact: "Contact",
      skipContent: "Skip to content",
      imgFallback: "The preview image could not be loaded.",
      projectsTag: "Projects",
      projectsTitle: "Web applications published and running now",
      projectsSub:
        "Two fully published applications: an Arabic school-book store, and an accounts ledger app for shop owners. Click any image to view it in full size.",
      footerDesc: "A small studio that builds complete websites, frontend and backend together.",
      footerLinks: "Links",
      footerContact: "Contact",
      footerCopy: "© 2027 endqo — All rights reserved",
    },
  };

  const originalTexts = new Map();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!originalTexts.has(key)) originalTexts.set(key, el.innerHTML);
  });

  const metaDesc = document.querySelector("meta[data-i18n-desc]");
  const originalMetaDesc = metaDesc ? metaDesc.getAttribute("content") : "";

  // Swap every text node and label to the chosen language.
  const applyLanguage = (lang) => {
    const isEn = lang === "en";
    const activeLang = isEn ? "en" : "ar";
    document.documentElement.lang = activeLang;
    document.documentElement.dir = isEn ? "ltr" : "rtl";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (isEn && I18N.en[key]) {
        el.innerHTML = I18N.en[key];
      } else if (originalTexts.has(key)) {
        el.innerHTML = originalTexts.get(key);
      }
    });

    document.querySelectorAll("[data-aria-ar]").forEach((el) => {
      const value = isEn ? el.getAttribute("data-aria-en") : el.getAttribute("data-aria-ar");
      if (value) el.setAttribute("aria-label", value);
    });

    if (metaDesc) {
      const value = isEn && I18N.en.pageDesc ? I18N.en.pageDesc : originalMetaDesc;
      metaDesc.setAttribute("content", value);
    }

    if (modalTitle)
      modalTitle.textContent = isEn ? "Project preview" : "معاينة المشروع";

    applyCardLanguage(activeLang);
    applyTheme(localStorage.getItem(THEME_KEY) || "dark");
    if (langToggle) langToggle.textContent = isEn ? "AR" : "EN";
  };

  applyLanguage(localStorage.getItem(LANG_KEY) || "ar");

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const current = document.documentElement.lang === "en" ? "en" : "ar";
      const next = current === "en" ? "ar" : "en";
      localStorage.setItem(LANG_KEY, next);
      applyLanguage(next);
    });
  }
})();
