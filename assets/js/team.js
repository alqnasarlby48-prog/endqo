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
     4. Arabic / English toggle
     ========================================================= */
  const langToggle = document.getElementById("lang-toggle");
  const LANG_KEY = "endqo_lang";

  const I18N = {
    en: {
      pageTitle: "endqo | Team",
      pageDesc:
        "Meet the endqo team: Omar for frontend and user experience, and Abdulrahman for backend and databases.",
      home: "Home",
      projects: "Projects",
      team: "Team",
      contact: "Contact",
      skipContent: "Skip to content",
      teamTag: "Team",
      teamTitle: "Who will work on your project",
      teamSub: "Two people, each of whom knows their work. The person you talk to is the one who writes the code.",
      omarName: "Omar",
      omarRole: "Frontend and user experience",
      omarBio:
        "He builds the interface the visitor sees and deals with: layout, motion, and responsiveness on the phone. He also writes the content itself, so the page comes out understandable, not just good looking.",
      omarG1: "Languages",
      omarG2: "Frameworks",
      omarG3: "Design",
      omarG4: "Tools",
      omarNote:
        "(Frontend) He handles the frontend design, the part the visitor sees.",
      abdoName: "Abdulrahman",
      abdoRole: "Backend and databases",
      abdoBio:
        "He is responsible for the part that does not show: the server and the database. Sign-in, payments, the admin dashboard, and the site's ability to handle the number of visitors.",
      abdoG1: "Languages",
      abdoG2: "Frameworks",
      abdoG3: "Databases",
      abdoG4: "APIs and deployment",
      abdoNote:
        "(Backend) He handles the backend design, the part that runs behind the interface.",
      teamNote:
        "We are both professionals in frontend and backend, and the split above is only how we divided the work between us.",
      teamNote2:
        "We worked together on the two projects above. There is no middleman: the person who replies to you is the one who opens the code.",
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
