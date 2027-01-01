(() => {
  /* =========================================================
     1. Sticky header scroll state
     ========================================================= */
  const header = document.querySelector(".site-header");
  if (header) {
    const SCROLL_THRESHOLD = 48;
    let ticking = false;

    // Shrink the header once the page is scrolled.
    const updateHeaderOnScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > SCROLL_THRESHOLD);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateHeaderOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateHeaderOnScroll();
  }

  /* =========================================================
     2. Hero feature icons
     ========================================================= */
  const svgIcons = [
    '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/>',
    '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
  ];

  const features = document.querySelector(".hero-content .card-features");
  if (features) {
    features.querySelectorAll(".feat-item").forEach((item, index) => {
      if (item.querySelector(".feat-icon")) return;

      const label = item.querySelector("span[data-i18n]");
      const iconBox = document.createElement("span");
      iconBox.className = "feat-icon";
      iconBox.setAttribute("aria-hidden", "true");
      iconBox.innerHTML = `<svg viewBox="0 0 24 24">${svgIcons[index % svgIcons.length]}</svg>`;

      item.textContent = "";
      item.appendChild(iconBox);
      if (label) item.appendChild(label);
    });
  }

  /* =========================================================
     3. About section pillars (bilingual)
     ========================================================= */
  const PILLARS = {
    ar: [
      {
        num: "01",
        title: "تواصل مباشر مع من يكتب الكود",
        desc: "لا يوجد وسيط ولا كلام يضيع في المنتصف؛ تتحدث مباشرة مع الفريق الذي ينفّذ.",
      },
      {
        num: "02",
        title: "خطوات واضحة ومعاينة مستمرة",
        desc: "تراجع كل مرحلة وتوافق عليها قبل أن نبدأ في التي تليها، وتعرف موقف مشروعك في أي وقت.",
      },
      {
        num: "03",
        title: "التزام بالوقت والقدرة الفعلية",
        desc: "نأخذ من العمل ما نستطيع إنجازه في وقته بجودة ثابتة، بدلًا من تجاوز طاقتنا.",
      },
    ],
    en: [
      {
        num: "01",
        title: "Direct contact with whoever writes the code",
        desc: "No middleman and no words lost in between; you talk directly to the team that does the work.",
      },
      {
        num: "02",
        title: "Clear steps and continuous previews",
        desc: "You review each stage and approve it before we start the next, and you know where your project stands at any time.",
      },
      {
        num: "03",
        title: "Commitment to time and real capacity",
        desc: "We take on the work we can finish on time with steady quality, instead of going beyond our capacity.",
      },
    ],
  };

  const aboutInner = document.querySelector("#about .about-inner");

  // Build the about pillars in the active language.
  const renderPillars = (lang) => {
    const pillarsCol = aboutInner ? aboutInner.querySelector(".about-pillars") : null;
    if (!pillarsCol) return;
    const list = PILLARS[lang] || PILLARS.ar;
    pillarsCol.innerHTML = "";
    list.forEach((p) => {
      const card = document.createElement("div");
      card.className = "about-pillar";
      card.innerHTML = `
        <span class="about-pillar-num">${p.num}</span>
        <div class="about-pillar-body">
          <h3 class="about-pillar-title">${p.title}</h3>
          <p class="about-pillar-desc">${p.desc}</p>
        </div>
      `;
      pillarsCol.appendChild(card);
    });
  };

  if (aboutInner && !aboutInner.querySelector(".about-lead")) {
    const tag = aboutInner.querySelector(".section-tag");
    const title = aboutInner.querySelector(".section-title");
    const text = aboutInner.querySelector(".about-text");
    const cta = aboutInner.querySelector(".btn");

    const leadCol = document.createElement("div");
    leadCol.className = "about-lead";
    if (tag) leadCol.appendChild(tag);
    if (title) leadCol.appendChild(title);
    if (text) leadCol.appendChild(text);
    if (cta) leadCol.appendChild(cta);

    const col = document.createElement("div");
    col.className = "about-pillars";

    aboutInner.innerHTML = "";
    aboutInner.append(leadCol, col);
  }
  renderPillars(localStorage.getItem("endqo_lang") || "ar");

  /* =========================================================
     4. Interactive system showcase
     ========================================================= */
  const showcaseSection = document.getElementById("endqo-showcase");
  const tabs = showcaseSection
    ? Array.from(showcaseSection.querySelectorAll(".showcase-item"))
    : [];
  const box = document.getElementById("showcase-screen");
  let currentShowcaseKey = "orders";

  const ITEMS_DATA = {
    ar: {
      orders: {
        title: "طلبات اليوم",
        sub: "لوحة متابعة التنفيذ",
        badge: "12 طلبًا",
        rows: [
          { label: "#1048 — منى أحمد", status: "جديد", tone: "tag-info", val: "840 ج.م" },
          { label: "#1047 — كريم سامي", status: "قيد المراجعة", tone: "tag-warn", val: "1,260 ج.م" },
          { label: "#1046 — هبة عادل", status: "مؤكد", tone: "tag-ok", val: "1,690 ج.م" },
          { label: "#1045 — عمر خالد", status: "تم التسليم", tone: "tag-ok", val: "760 ج.م" },
        ],
      },
      inventory: {
        title: "المنتجات والمخزون",
        sub: "سجل حركة الأصناف",
        badge: "محدّث",
        rows: [
          { label: "موقع متكامل + لوحة تحكم", status: "متاح", tone: "tag-ok", val: "" },
          { label: "إدارة الأصناف والكميات", status: "مفعّل", tone: "tag-ok", val: "" },
          { label: "سجل الحركات", status: "محمي", tone: "tag-info", val: "" },
          { label: "استيراد وتصدير البيانات", status: "CSV / Excel", tone: "tag-info", val: "" },
        ],
      },
      customers: {
        title: "هبة عادل",
        sub: "الفيوم — متابعة مستمرة",
        badge: "6 مشاريع",
        rows: [
          { label: "المشاريع", status: "", tone: "", val: "6" },
          { label: "الإنجاز", status: "مكتمل", tone: "tag-ok", val: "100%" },
          { label: "الملاحظات المفتوحة", status: "", tone: "", val: "0" },
        ],
      },
      marketing: {
        title: "حملة وعروض",
        sub: "صفحات هبوط ونماذج",
        badge: "خصم 15%",
        rows: [
          { label: "الاستخدام", status: "", tone: "", val: "42 من 100" },
          { label: "مدة العرض", status: "", tone: "", val: "7 أيام" },
          { label: "الحالة", status: "ساري", tone: "tag-ok", val: "" },
        ],
      },
      billing: {
        title: "التحصيل والمالية",
        sub: "سجل الدفعات والتحويلات",
        badge: "مراجعة فورية",
        rows: [
          { label: "دفعة البداية", status: "مؤكدة", tone: "tag-ok", val: "50%" },
          { label: "دفعة التسليم", status: "مجدولة", tone: "tag-info", val: "50%" },
          { label: "إثبات التحويل", status: "مرفق ومراجع", tone: "tag-ok", val: "" },
        ],
      },
      team: {
        title: "مسؤول التأكيد",
        sub: "صلاحيات وأدوار محددة",
        badge: "منضبط",
        rows: [
          { label: "تأكيد الطلبات", status: "مسموح", tone: "tag-ok", val: "" },
          { label: "تعديل الأسعار", status: "غير مسموح", tone: "tag-info", val: "" },
          { label: "رد المبالغ", status: "غير مسموح", tone: "tag-info", val: "" },
          { label: "تصدير البيانات", status: "غير مسموح", tone: "tag-info", val: "" },
        ],
      },
    },
    en: {
      orders: {
        title: "Today's orders",
        sub: "Execution tracking board",
        badge: "12 orders",
        rows: [
          { label: "#1048 — Mona Ahmed", status: "New", tone: "tag-info", val: "840 EGP" },
          { label: "#1047 — Karim Samy", status: "In review", tone: "tag-warn", val: "1,260 EGP" },
          { label: "#1046 — Heba Adel", status: "Confirmed", tone: "tag-ok", val: "1,690 EGP" },
          { label: "#1045 — Omar Khaled", status: "Delivered", tone: "tag-ok", val: "760 EGP" },
        ],
      },
      inventory: {
        title: "Products and stock",
        sub: "Item movement log",
        badge: "Updated",
        rows: [
          { label: "Full site + admin panel", status: "Available", tone: "tag-ok", val: "" },
          { label: "Items and quantities", status: "Enabled", tone: "tag-ok", val: "" },
          { label: "Movement log", status: "Protected", tone: "tag-info", val: "" },
          { label: "Data import and export", status: "CSV / Excel", tone: "tag-info", val: "" },
        ],
      },
      customers: {
        title: "Heba Adel",
        sub: "Fayoum — ongoing follow-up",
        badge: "6 projects",
        rows: [
          { label: "Projects", status: "", tone: "", val: "6" },
          { label: "Completion", status: "Done", tone: "tag-ok", val: "100%" },
          { label: "Open notes", status: "", tone: "", val: "0" },
        ],
      },
      marketing: {
        title: "Campaign and offers",
        sub: "Landing pages and forms",
        badge: "15% off",
        rows: [
          { label: "Redemptions", status: "", tone: "", val: "42 of 100" },
          { label: "Offer duration", status: "", tone: "", val: "7 days" },
          { label: "Status", status: "Active", tone: "tag-ok", val: "" },
        ],
      },
      billing: {
        title: "Billing and finance",
        sub: "Payments and transfers log",
        badge: "Instant review",
        rows: [
          { label: "Kickoff payment", status: "Confirmed", tone: "tag-ok", val: "50%" },
          { label: "Delivery payment", status: "Scheduled", tone: "tag-info", val: "50%" },
          { label: "Transfer proof", status: "Attached and reviewed", tone: "tag-ok", val: "" },
        ],
      },
      team: {
        title: "Confirmation officer",
        sub: "Defined roles and permissions",
        badge: "Controlled",
        rows: [
          { label: "Confirm orders", status: "Allowed", tone: "tag-ok", val: "" },
          { label: "Edit prices", status: "Not allowed", tone: "tag-info", val: "" },
          { label: "Issue refunds", status: "Not allowed", tone: "tag-info", val: "" },
          { label: "Export data", status: "Not allowed", tone: "tag-info", val: "" },
        ],
      },
    },
  };

  // Draw the preview panel for the selected showcase tab.
  const renderShowcaseBox = (key, lang = document.documentElement.lang || "ar") => {
    if (!box) return;
    const dict = ITEMS_DATA[lang] || ITEMS_DATA.ar;
    const data = dict[key] || dict.orders;
    const rowsHtml = data.rows
      .map(
        (r) => `
        <div class="showcase-box-row">
          <span class="showcase-box-label">${r.label}</span>
          <span class="showcase-box-right">
            ${r.status ? `<span class="tag-status ${r.tone}">${r.status}</span>` : ""}
            ${r.val ? `<span class="showcase-box-val">${r.val}</span>` : ""}
          </span>
        </div>
      `
      )
      .join("");

    box.innerHTML = `
      <div class="showcase-topbar" aria-hidden="true">
        <div class="showcase-dots"><span></span><span></span><span></span></div>
        <span class="showcase-host">endqo.live</span>
      </div>
      <div class="showcase-box-top">
        <div>
          <h3 class="showcase-box-title">${data.title}</h3>
          <p class="showcase-box-sub">${data.sub}</p>
        </div>
        ${data.badge ? `<span class="showcase-box-badge">${data.badge}</span>` : ""}
      </div>
      <div class="showcase-box-rows">${rowsHtml}</div>
    `;
  };

  if (showcaseSection && tabs.length && box) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        currentShowcaseKey = tab.dataset.key || "orders";
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderShowcaseBox(currentShowcaseKey);
      });
    });

    const activeTab = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
    currentShowcaseKey = activeTab.dataset.key || "orders";
    renderShowcaseBox(currentShowcaseKey, localStorage.getItem("endqo_lang") || "ar");
  }

  /* =========================================================
     5. Mobile dropdown menu (small screens only)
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
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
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
     6. Light / dark theme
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
     7. Arabic / English toggle
     ========================================================= */
  const langToggle = document.getElementById("lang-toggle");
  const LANG_KEY = "endqo_lang";

  const I18N = {
    en: {
      pageTitle: "endqo | Web Design and Development",
      pageDesc:
        "endqo is an independent web development studio that designs and builds websites, online stores and dashboards, from user experience and interface through to backend programming and databases.",
      home: "Home",
      projects: "Projects",
      team: "Team",
      contact: "Contact",
      skipContent: "Skip to content",
      heroBadge: "Frontend and backend — one team",
      heroTitle: "We build your whole site<br />from the interface to the server",
      heroDesc:
        "We are Abdulrahman and Omar. We build the interface the visitor sees, and the backend that makes it actually work: sign-in, payments, an admin dashboard, and a database. So you will not need another party to finish someone else's part. If you already have a website and want to change or update it, we work on that too.",
      feat1: "Fast, responsive frontend interfaces",
      feat2: "Backend and databases",
      feat3: "Full integration between interface and server",
      feat4: "Delivery, publishing and follow-up",
      heroCtaPrimary: "Start your project",
      heroCtaSecondary: "Browse projects",
      aboutTag: "Who we are",
      aboutTitle: "A small studio, and clear work",
      aboutDesc:
        "endqo is a small studio that builds complete websites, frontend and backend together. The person you talk to is the one who writes the code, so no detail gets lost on the way. We split the work into clear steps, you review each step before we move to the next, and you know where your project stands at any time. And we take on the work we can finish on time instead of going beyond our capacity.",
      aboutCta: "See how we work",
      whyTag: "Why endqo",
      whyTitle: "You need one team, not several parties",
      whySub:
        "We take coordination and follow-up off your hands, and you stay aware of where your project stands at all times.",
      why1Title: "One team for frontend and backend",
      why1Desc:
        "The frontend and the backend are built by the same team, so nothing gets lost between two parties.",
      why2Title: "You review each step before the next",
      why2Desc:
        "We split the work into clear stages, and you approve each stage before we move to another.",
      why3Title: "A fast site from day one",
      why3Desc:
        "Built correctly for phone and desktop, and it needs no fixing after delivery.",
      showcaseTag: "How we work",
      showcaseTitle: "One system that delivers your project in full",
      showcaseSub:
        "Pick any item from the list to see its details and a live preview of how it works inside the system.",
      tabOrdersTitle: "Orders and follow-up",
      tabOrdersDesc:
        "Organising orders, execution states, and confirming data quickly and clearly from one panel.",
      tabInventoryTitle: "Products and stock",
      tabInventoryDesc:
        "Managing items, quantities and movement logs accurately, with no conflict or random editing.",
      tabCustomersTitle: "Customers",
      tabCustomersDesc:
        "A clear profile for each customer, with their transaction history and status, to make follow-up and service easier.",
      tabMarketingTitle: "Marketing and pages",
      tabMarketingDesc:
        "Landing pages, contact forms and clear offers, designed to turn a visitor into a customer.",
      tabBillingTitle: "Billing and accounts",
      tabBillingDesc:
        "Tracking payments, transfer proofs, and organised financial reports that are easy to read.",
      tabTeamTitle: "Team and permissions",
      tabTeamDesc:
        "Defined roles and permissions for each member, with a clear log of sensitive operations.",
      showcaseHelper:
        "Pick an item from the list to show the preview screen. The data is shown for illustration.",
      showcaseDisclaimer: "From the endqo workflow model — illustrative data.",
      projectsCtaTag: "Our work",
      projectsCtaTitle: "Browse the projects and try them yourself",
      projectsCtaSub:
        "Go to the projects page to try the published work and change the viewport size.",
      projectsCtaBtn: "Projects page",
      faqTag: "Help center",
      faqTitle: "Frequently asked questions",
      faqSub: "What clients ask most before starting.",
      faq1Q: "How long does a website take?",
      faq1A:
        "It varies with the size of the site. A landing page takes less time than a store with a dashboard and payments. We set the duration for you before starting, and we keep to it.",
      faq2Q: "How is the price set?",
      faq2A:
        "By what the site needs: the number of pages, and whether it has sign-in, payments and a dashboard. We send you a clear quote that covers everything the work includes, and nothing is added halfway without your approval.",
      faq3Q: "How does the work go, step by step?",
      faq3A:
        "We split it into stages: idea and design, then building, then testing and delivery. You review each stage and approve it before the next.",
      faq4Q: "Can I edit the site after delivery?",
      faq4A:
        "Yes. We hand you the site with its code, and you can update the content yourself. And if you need a technical change, we are here.",
      faq5Q: "How is the site published on the internet?",
      faq5A:
        "We help you publish it on hosting and choose the domain. This is part of delivery, not a separate step you handle alone.",
      faq6Q: "And what if a problem appears after delivery?",
      faq6A:
        "You have a follow-up period after delivery in which we fix anything that appears. After that you can contact us at any time.",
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

    renderPillars(activeLang);
    renderShowcaseBox(currentShowcaseKey, activeLang);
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
