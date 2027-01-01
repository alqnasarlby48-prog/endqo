(function () {
  "use strict";

  const root = document.documentElement;
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scrollProgress");
  const bgSpotlight = document.getElementById("bgSpotlight");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const navList = document.getElementById("navLinks");
  const navIndicator = document.getElementById("navIndicator");
  const desktopLinks = Array.from(document.querySelectorAll(".nav-link"));
  const allNavLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-menu a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let currentLang = "en";
  let activeSectionId = "about";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ==========================================================================
     Translations (EN / AR — Natural Egyptian/Modern Arabic)
     ========================================================================== */
  const i18n = {
    en: {
      pageTitle: "Abdulrahman Hany & Omar — Web & Python Developers",
      skip: "Skip to content",
      brand: "Abdulrahman & Omar",
      navAbout: "About",
      navSkills: "Skills",
      navProjects: "Projects",
      navTeam: "Team",
      navContact: "Contact",
      langBtn: "العربية",
      langAria: "Switch language to Arabic",

      heroStatus: "2 live web apps · Open for projects & collaborations",
      heroNameMain: "Abdulrahman Hany",
      heroPartner: "& Omar",
      heroRole: "Front-end and Python developers building fast web apps, Arabic RTL tools, and practical AI agents.",
      heroCtaPrimary: "Explore live projects",
      heroCtaTeam: "Meet the team",
      heroCtaContact: "Get in touch",
      statApps: "Live Web Apps",
      statStack: "Core Technologies",
      statLang: "RTL & LTR UI",
      statDeploy: "Railway & GH Pages",

      eyebrowAbout: "01 · About",
      aboutTitle: "Practical web apps, built from interface to backend.",
      aboutDesc: "Turning everyday needs—buying study books, tracking shop accounts, or automating tasks—into clean, working software.",
      aboutP1: 'I am <strong>Abdulrahman Hany</strong>, a front-end and Python developer. On the interface side, I work directly with <strong>HTML, CSS, and JavaScript</strong> to keep layouts responsive, fast, and comfortable on every screen.',
      aboutP2: 'On the server side, I build with <strong>Python, Flask, and MongoDB</strong>. Together with my partner <strong>Omar</strong>—who focuses on front-end UI and React—we built and shipped <strong>A Store</strong>, an Arabic bookstore for teacher-written study books hosted on Railway.',
      aboutP3: 'Alongside live client-ready tools like <strong>Daftar Al-Mutjar</strong>, I experiment with small <strong>AI agents in Python</strong> as a hands-on learning project to understand tools, prompts, and simple workflows.',
      hl1Title: "Front-end & React interfaces",
      hl1Text: "Responsive, accessible layouts built with HTML, CSS, JavaScript, and React components.",
      hl2Title: "Python, Flask & MongoDB",
      hl2Text: "Clean backend routes, structured data storage, and live deployments on Railway.",
      hl3Title: "Arabic-first RTL apps",
      hl3Text: "Natural right-to-left interfaces designed specifically for Arabic students and shop owners.",
      step1Title: "Understand the workflow",
      step1Text: "Map the real task—whether ordering a book or logging a daily sale—before writing code.",
      step2Title: "Build front-to-back",
      step2Text: "Pair fast, mobile-ready screens with clean Python routes and MongoDB collections.",
      step3Title: "Ship & refine",
      step3Text: "Deploy live on Railway or GitHub Pages, track changes in Git, and improve from real use.",

      eyebrowSkills: "02 · Skills",
      skillsTitle: "Tools we build with every day.",
      skillsDesc: "A focused set of front-end, backend, database, and version-control technologies across Abdulrahman and Omar.",
      filterAll: "All",
      filterFrontend: "Front-end",
      filterBackend: "Back-end & Data",
      filterWorkflow: "Workflow",
      ownerBoth: "A & O",
      ownerOmar: "Omar",
      ownerAbdo: "Abdulrahman",
      catFrontend: "Front-end",
      catBackend: "Back-end & Data",
      catWorkflow: "Workflow",
      skHtml: "Semantic structure, clean forms, and accessible LTR & RTL markup.",
      skCss: "Responsive Grid & Flexbox layouts, custom properties, and polished themes.",
      skJs: "Interactive UI, client-side state, filters, and API integration without bloat.",
      skReact: "Component-based screens, reusable UI patterns, and interactive front-end flows.",
      skPy: "Backend application logic, automation scripts, and small AI agent experiments.",
      skFlask: "Lightweight web routing, templates, and REST endpoints for Python web apps.",
      skMongo: "Flexible document storage for book catalogs, user data, and records.",
      skGit: "Branching, clean commit history, and collaborating on shared repositories.",

      eyebrowProjects: "03 · Projects",
      projectsTitle: "Live web apps in production.",
      projectsDesc: "Two live web applications built end to end: an Arabic bookstore and an Arabic ledger app for shop owners. Click any preview to inspect it fullscreen.",
      zoomLabel: "Expand preview",
      proj1Badge: "Live · Featured",
      proj1Host: "Railway",
      proj1Desc: "An online Arabic bookstore for teacher-written study books. Powered by a Python backend and MongoDB to organize and serve books cleanly, built together with Omar and deployed on Railway.",
      proj1Pt1: "Python backend handling catalog and store logic",
      proj1Pt2: "MongoDB database for books and storefront data",
      proj1Pt3: "Co-developed with Omar and hosted live on Railway",
      proj2Badge: "Live · Web App",
      proj2Host: "Arabic · RTL",
      proj2Title: "Daftar Al-Mutjar",
      proj2Desc: "A ledger web app for shop owners: record sales, purchases, and expenses, follow each account balance, and review the whole month at a glance in a clean right-to-left Arabic interface.",
      proj2Pt1: "Track sales, purchases, and daily shop expenses",
      proj2Pt2: "Follow individual account balances with monthly summaries",
      proj2Pt3: "Native Arabic RTL layout built with plain HTML, CSS, and JS",
      openLiveSite: "Open live site",
      openLiveApp: "Open live app",
      caseStudyBtn: "Case study",
      labTag: "Side Lab",
      labText: "Alongside live web apps, Abdulrahman builds small AI agents in Python as a hands-on learning project exploring tool calls and automation workflows.",
      labLink: "View GitHub",

      eyebrowTeam: "04 · Team",
      teamTitle: "People behind the builds.",
      teamDesc: "Combining clean front-end engineering and Python backends to ship real projects together.",
      abdoName: "Abdulrahman Hany",
      abdoRole: "Front-end and Python developer",
      abdoBio: "Builds responsive web interfaces with HTML, CSS, and JavaScript, pairs them with Python, Flask, and MongoDB backends, and explores small AI agents in Python.",
      abdoCredits: "Built: A Store · Daftar Al-Mutjar",
      teamContact: "Contact",
      omarName: "Omar",
      omarRole: "Front-end developer and partner on A Store",
      omarBio: "Builds the interface side of A Store with HTML, CSS, and JavaScript, and works in React for clean, component-based screens.",
      omarCredits: "Co-built: A Store",
      omarWorkLink: "See A Store live",

      eyebrowContact: "05 · Contact",
      contactTitle: "Let's talk about a project or idea.",
      contactDesc: "Reach out directly by email, explore our live repositories on GitHub, or compose a quick project message right here.",
      emailLabel: "Email",
      briefTitle: "Quick message",
      briefSub: "Opens directly in your email app—no waiting.",
      briefNameLabel: "Your name",
      briefNamePh: "e.g. Mohamed",
      briefTypeLabel: "Topic",
      topicWeb: "Web App",
      topicStore: "Online Store",
      topicRtl: "RTL Tool",
      topicCollab: "Collaboration",
      briefMsgLabel: "Message",
      briefMsgPh: "Tell us briefly what you want to build...",
      briefSend: "Open in email app",
      briefCopy: "Copy message",

      footerText: "Abdulrahman Hany & Omar. Built with plain HTML, CSS, and JavaScript.",
      backToTop: "Back to top",

      csProblemLabel: "Overview",
      csHighlightsLabel: "Key highlights",
      csBuiltByLabel: "Built by",
      csHostingLabel: "Deployment",
      closeBtn: "Close",
      copiedPrefix: "Copied: ",
      copyFail: "Copy unavailable — please copy manually.",
      briefIncomplete: "Add your name and a short message first.",
      briefOpening: "Opening your email app…",
      briefCopied: "Message copied to clipboard."
    },
    ar: {
      pageTitle: "عبدالرحمن هاني وعمر — مطورو ويب وبايثون",
      skip: "تخطي إلى المحتوى",
      brand: "عبدالرحمن وعمر",
      navAbout: "عنا",
      navSkills: "المهارات",
      navProjects: "المشاريع",
      navTeam: "الفريق",
      navContact: "تواصل",
      langBtn: "EN",
      langAria: "التبديل إلى اللغة الإنجليزية",

      heroStatus: "تطبيقان منشوران لايف · متاحون لمشاريع جديدة وتعاون",
      heroNameMain: "عبدالرحمن هاني",
      heroPartner: "وعمر",
      heroRole: "مطورو فرونت إند وبايثون بنبني تطبيقات ويب سريعة، أدوات عربية RTL، ووكلاء ذكاء اصطناعي عمليين.",
      heroCtaPrimary: "استكشف المشاريع اللايف",
      heroCtaTeam: "تعرّف على الفريق",
      heroCtaContact: "تواصل معنا",
      statApps: "تطبيقات لايف",
      statStack: "تقنيات أساسية",
      statLang: "واجهات عربي / إنجليزي",
      statDeploy: "Railway و GH Pages",

      eyebrowAbout: "01 · عنا",
      aboutTitle: "تطبيقات ويب عملية، من الواجهة لحد الباك إند.",
      aboutDesc: "بنحوّل الاحتياجات اليومية — شراء المذكرات والكتب الدراسية، متابعة حسابات المحل، أو أتمتة المهام — لبرامج شغالة ونظيفة.",
      aboutP1: 'أنا <strong>عبدالرحمن هاني</strong>، مطور فرونت إند وبايثون. في الواجهات بشتغل مباشرة بـ <strong>HTML و CSS و JavaScript</strong> عشان الصفحات تكون سريعة ومريحة على كل شاشة.',
      aboutP2: 'وفي الباك إند بشتغل بـ <strong>Python و Flask و MongoDB</strong>. وبالشراكة مع <strong>عمر</strong> — المتخصص في الفرونت إند وReact — بنينا ونشرنا <strong>A Store</strong>، متجر إلكتروني عربي لكتب ومذكرات المدرسين على Railway.',
      aboutP3: 'وبجانب المشاريع العملية زي <strong>دفتر المتجر</strong>، بجرّب وأبني <strong>وكلاء ذكاء اصطناعي صغيرين ببايثون</strong> كمشروع تعلّم لفهم الأدوات والـ workflows.',
      hl1Title: "واجهات فرونت إند و React",
      hl1Text: "تصميمات متجاوبة وسهلة الاستخدام بـ HTML و CSS و JavaScript ومكوّنات React.",
      hl2Title: "بايثون و Flask و MongoDB",
      hl2Text: "مسارات باك إند منظمة، تخزين بيانات مرن، ونشر فعلي على Railway.",
      hl3Title: "تطبيقات عربية RTL بالكامل",
      hl3Text: "واجهات مصممة من اليمين لليسار خصيصًا للطلاب وأصحاب المحلات.",
      step1Title: "نفهم المشكلة الأول",
      step1Text: "بنرسم خطوات الاستخدام الحقيقي — طلب كتاب أو تسجيل بيعة يومية — قبل ما نكتب كود.",
      step2Title: "نبني من أول الشاشة لقاعدة البيانات",
      step2Text: "بنربط واجهات سريعة ومناسبة للموبايل بباك إند بايثون و MongoDB.",
      step3Title: "ننشر ونطوّر باستمرار",
      step3Text: "رفع لايف على Railway أو GitHub Pages مع متابعة الشغل بـ Git وتحسينه من الاستخدام الفعلي.",

      eyebrowSkills: "02 · المهارات",
      skillsTitle: "الأدوات اللي بنبني بيها كل يوم.",
      skillsDesc: "مجموعة مركزة من تقنيات الفرونت إند، الباك إند، قواعد البيانات، وإدارة الكود بين عبدالرحمن وعمر.",
      filterAll: "الكل",
      filterFrontend: "فرونت إند",
      filterBackend: "باك إند وبيانات",
      filterWorkflow: "إدارة العمل",
      ownerBoth: "ع & ع",
      ownerOmar: "عمر",
      ownerAbdo: "عبدالرحمن",
      catFrontend: "فرونت إند",
      catBackend: "باك إند وبيانات",
      catWorkflow: "إدارة العمل",
      skHtml: "بنية دلالية نظيفة، نماذج مرتبة، ودعم كامل لاتجاه LTR و RTL.",
      skCss: "تخطيطات متجاوبة بـ Grid و Flexbox ومتغيرات منظمة وثيمات احترافية.",
      skJs: "تفاعلات سلسة، فلترة، حالة واجهة، وربط API بدون تعقيد أو ثقل.",
      skReact: "شاشات مبنية على مكوّنات قابلة لإعادة الاستخدام وتجربة فرونت إند تفاعلية.",
      skPy: "منطق الباك إند، سكريبتات الأتمتة، وتجارب وكلاء الذكاء الاصطناعي.",
      skFlask: "توجيه ويب خفيف، قوالب، ونقاط API سريعة لتطبيقات بايثون.",
      skMongo: "تخزين مستندات مرن لكتالوج الكتب، بيانات المستخدمين، والسجلات.",
      skGit: "إدارة الفروع، تاريخ تعديلات واضح، وتعاون منظم في المشاريع المشتركة.",

      eyebrowProjects: "03 · المشاريع",
      projectsTitle: "تطبيقات ويب شغّالة لايف.",
      projectsDesc: "تطبيقان منشوران بالكامل: متجر كتب دراسية عربي وتطبيق دفتر حسابات لأصحاب المحلات. اضغط على أي صورة لعرضها بالحجم الكامل.",
      zoomLabel: "تكبير الصورة",
      proj1Badge: "لايف · مشروع مميز",
      proj1Host: "Railway",
      proj1Desc: "متجر إلكتروني عربي لبيع كتب ومذكرات المدرسين. مبني بباك إند بايثون وقاعدة بيانات MongoDB، طوّرناه أنا وعمر ومنشور لايف على Railway.",
      proj1Pt1: "باك إند ببايثون لإدارة الكتالوج ومنطق المتجر",
      proj1Pt2: "قاعدة بيانات MongoDB للكتب وبيانات المتجر",
      proj1Pt3: "تطوير مشترك مع عمر واستضافة لايف على Railway",
      proj2Badge: "لايف · تطبيق ويب",
      proj2Host: "عربي · RTL",
      proj2Title: "دفتر المتجر",
      proj2Desc: "تطبيق دفتر حسابات لأصحاب المحلات: سجّل المبيعات والمشتريات والمصاريف، تابع رصيد كل حساب، وشوف ملخص الشهر كله في واجهة عربية نظيفة من اليمين لليسار.",
      proj2Pt1: "تسجيل المبيعات والمشتريات والمصاريف اليومية",
      proj2Pt2: "متابعة أرصدة الحسابات مع ملخص شهري واضح",
      proj2Pt3: "واجهة عربية RTL أصلية مبنية بـ HTML و CSS و JavaScript",
      openLiveSite: "فتح الموقع لايف",
      openLiveApp: "فتح التطبيق لايف",
      caseStudyBtn: "تفاصيل المشروع",
      labTag: "مختبر جانبي",
      labText: "بجانب تطبيقات الويب اللايف، عبدالرحمن بيبني وكلاء ذكاء اصطناعي صغيرين ببايثون كمشروع تعلّم لاستكشاف الأدوات وأتمتة المهام.",
      labLink: "عرض GitHub",

      eyebrowTeam: "04 · الفريق",
      teamTitle: "الناس ورا الشغل ده.",
      teamDesc: "بنجمع بين فرونت إند نظيف وباك إند بايثون عشان نطلع بمشاريع حقيقية شغّالة.",
      abdoName: "عبدالرحمن هاني",
      abdoRole: "مطور فرونت إند وبايثون",
      abdoBio: "بيبني واجهات ويب متجاوبة بـ HTML و CSS و JavaScript، ويربطها بباك إند Python و Flask و MongoDB، ويستكشف وكلاء الذكاء الاصطناعي ببايثون.",
      abdoCredits: "المشاريع: A Store · دفتر المتجر",
      teamContact: "تواصل",
      omarName: "عمر",
      omarRole: "مطور فرونت إند وشريك في A Store",
      omarBio: "بيبني واجهة A Store بـ HTML و CSS و JavaScript، وبيشتغل بـ React لعمل شاشات منظمة قائمة على المكوّنات.",
      omarCredits: "مشاركة في: A Store",
      omarWorkLink: "شوف A Store لايف",

      eyebrowContact: "05 · تواصل",
      contactTitle: "يلا نتكلم عن مشروعك أو فكرتك.",
      contactDesc: "ابعتلنا مباشرة على الإيميل، تصفّح مشاريعنا على GitHub، أو جهّز رسالة سريعة من هنا.",
      emailLabel: "البريد الإلكتروني",
      briefTitle: "رسالة سريعة",
      briefSub: "بتفتح مباشرة في تطبيق الإيميل عندك — بدون انتظار.",
      briefNameLabel: "اسمك",
      briefNamePh: "مثال: محمد",
      briefTypeLabel: "نوع الطلب",
      topicWeb: "تطبيق ويب",
      topicStore: "متجر إلكتروني",
      topicRtl: "أداة عربية RTL",
      topicCollab: "تعاون",
      briefMsgLabel: "الرسالة",
      briefMsgPh: "احكيلنا باختصار حابب تبني إيه...",
      briefSend: "فتح في تطبيق الإيميل",
      briefCopy: "نسخ الرسالة",

      footerText: "عبدالرحمن هاني وعمر. مبني بـ HTML و CSS و JavaScript فقط.",
      backToTop: "الرجوع للأعلى",

      csProblemLabel: "نظرة عامة",
      csHighlightsLabel: "أهم المميزات",
      csBuiltByLabel: "التطوير",
      csHostingLabel: "الاستضافة",
      closeBtn: "إغلاق",
      copiedPrefix: "تم النسخ: ",
      copyFail: "النسخ غير متاح — انسخ النص يدويًا.",
      briefIncomplete: "اكتب اسمك ورسالة قصيرة الأول.",
      briefOpening: "جارٍ فتح تطبيق الإيميل…",
      briefCopied: "تم نسخ الرسالة."
    }
  };

  const caseStudies = {
    astore: {
      url: "https://a-store-production.up.railway.app",
      tags: ["Python", "Flask", "MongoDB", "HTML", "CSS", "JavaScript", "Railway"],
      en: {
        badge: "Live · E-commerce",
        title: "A Store",
        overview: "An online Arabic bookstore built specifically for teacher-written study books. Students can browse organized study materials easily while the backend keeps catalog and store data structured in MongoDB.",
        highlights: [
          "Python & Flask backend handling catalog routes and storefront logic.",
          "MongoDB database storing book listings and structured store records.",
          "Responsive front-end built collaboratively with Omar for smooth mobile browsing.",
          "Deployed live on Railway for reliable public access."
        ],
        team: "Abdulrahman Hany & Omar",
        deploy: "Railway (Live)"
      },
      ar: {
        badge: "لايف · متجر إلكتروني",
        title: "A Store",
        overview: "متجر إلكتروني عربي مخصص لكتب ومذكرات المدرسين الدراسية. بيسهّل على الطلاب تصفح المذكرات بشكل منظم بينما يدير الباك إند البيانات داخل MongoDB.",
        highlights: [
          "باك إند بـ Python و Flask لإدارة الكتالوج ومنطق المتجر.",
          "قاعدة بيانات MongoDB لتخزين الكتب وسجلات المتجر بمرونة.",
          "واجهات متجاوبة بالتعاون مع عمر لتجربة مريحة على الموبايل.",
          "منشور وشغّال لايف على Railway."
        ],
        team: "عبدالرحمن هاني وعمر",
        deploy: "Railway (لايف)"
      }
    },
    daftar: {
      url: "https://alqnasarlby48-prog.github.io/daftar-almutjar/",
      tags: ["HTML", "CSS", "JavaScript", "Arabic RTL", "GitHub Pages"],
      en: {
        badge: "Live · Web Tool",
        title: "Daftar Al-Mutjar",
        overview: "A straightforward Arabic ledger app built for shop owners who need to keep track of daily sales, purchases, expenses, and individual balances without complicated accounting software.",
        highlights: [
          "Record sales, purchases, and expenses quickly from one clean dashboard.",
          "Follow each account balance and check the monthly overview at a glance.",
          "Designed natively in Arabic with full right-to-left (RTL) layout and typography.",
          "Lightweight vanilla HTML, CSS, and JavaScript hosted on GitHub Pages."
        ],
        team: "Abdulrahman Hany",
        deploy: "GitHub Pages (Live)"
      },
      ar: {
        badge: "لايف · أداة ويب",
        title: "دفتر المتجر",
        overview: "تطبيق دفتر حسابات عربي بسيط وعملي لأصحاب المحلات لتسجيل المبيعات والمشتريات والمصاريف اليومية ومتابعة الأرصدة بدون تعقيد برامج المحاسبة.",
        highlights: [
          "تسجيل المبيعات والمشتريات والمصاريف بسرعة من لوحة تحكم واحدة.",
          "متابعة رصيد كل حساب ومعرفة ملخص الشهر كله بنظرة سريعة.",
          "مصمم من الأساس باللغة العربية باتجاه RTL كامل.",
          "خفيف وسريع بـ HTML و CSS و JavaScript ومنشور على GitHub Pages."
        ],
        team: "عبدالرحمن هاني",
        deploy: "GitHub Pages (لايف)"
      }
    }
  };

  function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || i18n.en[key] || "";
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    root.lang = currentLang;
    root.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = t("pageTitle");

    if (langLabel) langLabel.textContent = t("langBtn");
    if (langToggle) langToggle.setAttribute("aria-label", t("langAria"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key);
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const value = t(key);
      if (value) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.getAttribute("data-i18n-ph");
      const value = t(key);
      if (value) el.setAttribute("placeholder", value);
    });

    updateSkillsCount();
    requestAnimationFrame(() => moveNavIndicator(activeSectionId));
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  /* ==========================================================================
     Toast Notification
     ========================================================================== */
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  /* ==========================================================================
     Header Scroll State & Reading Progress Bar
     ========================================================================== */
  function updateScrollUI() {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 12);
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      scrollProgress.style.width = pct.toFixed(1) + "%";
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ==========================================================================
     Ambient Cursor Spotlight (Desktop Only)
     ========================================================================== */
  if (bgSpotlight && finePointer && !reducedMotion) {
    let rafSpot = null;
    window.addEventListener("pointermove", (e) => {
      if (rafSpot) return;
      rafSpot = requestAnimationFrame(() => {
        bgSpotlight.style.setProperty("--px", e.clientX + "px");
        bgSpotlight.style.setProperty("--py", e.clientY + "px");
        bgSpotlight.classList.add("active");
        rafSpot = null;
      });
    }, { passive: true });
  }

  /* ==========================================================================
     Mobile Menu Toggle
     ========================================================================== */
  function setMenuOpen(isOpen) {
    if (!navToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("open", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenuOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    });
  }

  /* ==========================================================================
     Active Nav Link & Sliding Indicator Pill
     ========================================================================== */
  function moveNavIndicator(id) {
    if (!navIndicator || !navList) return;
    const activeLink = desktopLinks.find((link) => link.getAttribute("href") === "#" + id);
    if (!activeLink || window.innerWidth <= 760) {
      navIndicator.style.opacity = "0";
      return;
    }
    const listRect = navList.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const offset = linkRect.left - listRect.left;
    navIndicator.style.width = linkRect.width + "px";
    navIndicator.style.transform = `translateX(${offset}px)`;
    navIndicator.style.opacity = "1";
  }

  function setActiveLink(id) {
    activeSectionId = id;
    allNavLinks.forEach((link) => {
      const match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", match);
    });
    moveNavIndicator(id);
  }

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === "hero") {
              allNavLinks.forEach((l) => l.classList.remove("active"));
              if (navIndicator) navIndicator.style.opacity = "0";
            } else {
              setActiveLink(entry.target.id);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  window.addEventListener("resize", () => moveNavIndicator(activeSectionId));

  /* ==========================================================================
     Scroll Reveal Animation
     ========================================================================== */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ==========================================================================
     Interactive Tabbed Code Card (Hero)
     ========================================================================== */
  const codeTabs = Array.from(document.querySelectorAll(".code-tab"));
  const codePanels = Array.from(document.querySelectorAll(".profile-code"));
  const copyCodeBtn = document.getElementById("copyCodeBtn");

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((b) => {
        const active = b === tab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      codePanels.forEach((panel) => {
        const show = panel.dataset.panel === target;
        panel.hidden = !show;
        panel.classList.toggle("active", show);
      });
    });
  });

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", () => {
      const activePanel = codePanels.find((p) => !p.hidden);
      if (!activePanel) return;
      const lines = Array.from(activePanel.querySelectorAll(".code-line span:last-child"))
        .map((span) => span.textContent)
        .join("\n");
      copyText(lines);
    });
  }

  /* ==========================================================================
     Skills Category Filter
     ========================================================================== */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));
  const skillsCount = document.getElementById("skillsCount");

  function updateSkillsCount() {
    if (!skillsCount) return;
    const count = skillCards.filter((card) => !card.classList.contains("hidden")).length;
    if (currentLang === "ar") {
      skillsCount.textContent = count === 1 ? "مهارة واحدة" : `${count} مهارات`;
    } else {
      skillsCount.textContent = count === 1 ? "1 skill" : `${count} skills`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
        if (matches && !reducedMotion) {
          card.classList.remove("pop");
          void card.offsetWidth;
          card.classList.add("pop");
        }
      });
      updateSkillsCount();
    });
  });

  /* ==========================================================================
     Graceful Missing-Image Fallback (never hides real images when present)
     ========================================================================== */
  document.querySelectorAll(".media-zoom-trigger img").forEach((img) => {
    function showFallback() {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(".media-fallback")) return;
      img.style.display = "none";
      const file = img.getAttribute("data-fallback-label") || "screenshot.jpg";
      const box = document.createElement("div");
      box.className = "media-fallback";
      box.innerHTML =
        `<code>${file}</code>` +
        `<span>Keep this file next to index.html to display the screenshot</span>`;
      parent.appendChild(box);
    }

    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });

  /* ==========================================================================
     Modals: Fullscreen Screenshot Lightbox & Case-Study Drawer
     ========================================================================== */
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxUrl = document.getElementById("lightboxUrl");
  const lightboxImg = document.getElementById("lightboxImg");

  const caseStudyModal = document.getElementById("caseStudyModal");
  const csBadge = document.getElementById("csBadge");
  const csTitle = document.getElementById("csTitle");
  const csOverview = document.getElementById("csOverview");
  const csHighlights = document.getElementById("csHighlights");
  const csTeam = document.getElementById("csTeam");
  const csDeploy = document.getElementById("csDeploy");
  const csTags = document.getElementById("csTags");
  const csLiveLink = document.getElementById("csLiveLink");

  let lastFocusedEl = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = modal.querySelector("[data-close-modal].icon-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    [lightboxModal, caseStudyModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox-src") || "";
      const title = trigger.getAttribute("data-lightbox-title") || "Preview";
      const url = trigger.getAttribute("data-lightbox-url") || "#";
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxUrl) {
        lightboxUrl.textContent = url.replace(/^https?:\/\//, "");
        lightboxUrl.href = url;
      }
      if (lightboxImg) {
        lightboxImg.src = src;
        lightboxImg.alt = title + " screenshot";
      }
      openModal(lightboxModal);
    });
  });

  document.querySelectorAll("[data-case-study]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-case-study");
      const entry = caseStudies[id];
      if (!entry) return;
      const data = entry[currentLang] || entry.en;

      if (csBadge) csBadge.textContent = data.badge;
      if (csTitle) csTitle.textContent = data.title;
      if (csOverview) csOverview.textContent = data.overview;
      if (csTeam) csTeam.textContent = data.team;
      if (csDeploy) csDeploy.textContent = data.deploy;
      if (csLiveLink) csLiveLink.href = entry.url;

      if (csHighlights) {
        csHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
      }
      if (csTags) {
        csTags.innerHTML = entry.tags.map((tag) => `<li>${tag}</li>`).join("");
      }

      openModal(caseStudyModal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      closeAllModals();
    }
  });

  /* ==========================================================================
     Clipboard Copy Utility
     ========================================================================== */
  async function copyText(value) {
    if (!value) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      const preview = value.length > 42 ? value.slice(0, 42) + "…" : value;
      showToast(t("copiedPrefix") + preview);
    } catch (_) {
      showToast(t("copyFail"));
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.getAttribute("data-copy") || "");
    });
  });

  /* ==========================================================================
     Quick Message Composer (Honest mailto: + copy)
     ========================================================================== */
  const briefForm = document.getElementById("briefForm");
  const briefName = document.getElementById("briefName");
  const briefMessage = document.getElementById("briefMessage");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const topicPills = Array.from(document.querySelectorAll(".topic-pill"));
  let selectedTopic = "Web App";

  topicPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      topicPills.forEach((p) => p.classList.toggle("active", p === pill));
      selectedTopic = pill.getAttribute("data-topic") || "Web App";
    });
  });

  function buildBriefText() {
    const name = (briefName && briefName.value.trim()) || "";
    const msg = (briefMessage && briefMessage.value.trim()) || "";
    return {
      name,
      msg,
      subject: `[${selectedTopic}] Message from ${name}`,
      body: `Hi Abdulrahman & Omar,\n\nTopic: ${selectedTopic}\nFrom: ${name}\n\n${msg}`
    };
  }

  if (briefForm) {
    briefForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const brief = buildBriefText();
      if (!brief.name || !brief.msg) {
        showToast(t("briefIncomplete"));
        if (!brief.name && briefName) briefName.focus();
        else if (briefMessage) briefMessage.focus();
        return;
      }
      const mailto =
        "mailto:alqnasarlby48@gmail.com?subject=" +
        encodeURIComponent(brief.subject) +
        "&body=" +
        encodeURIComponent(brief.body);
      showToast(t("briefOpening"));
      window.location.href = mailto;
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", () => {
      const brief = buildBriefText();
      if (!brief.name || !brief.msg) {
        showToast(t("briefIncomplete"));
        return;
      }
      copyText(`${brief.subject}\n\n${brief.body}`);
    });
  }

  /* ==========================================================================
     Refined 3D Card Tilt (60fps tracking + smooth release)
     ========================================================================== */
  if (!reducedMotion && finePointer) {
    const tiltCards = document.querySelectorAll(
      ".project-card, .profile-card, .skill-card, .team-card, .highlight-card"
    );

    tiltCards.forEach((card) => {
      card.classList.add("tilt");

      const glare = document.createElement("span");
      glare.className = "tilt-glare";
      glare.setAttribute("aria-hidden", "true");
      card.appendChild(glare);

      let raf = null;

      card.addEventListener("pointerenter", () => {
        card.classList.add("is-tilting");
      });

      card.addEventListener("pointermove", (e) => {
        if (e.target.closest("input, textarea, button, a")) {
          // Keep interaction crisp on buttons/links
          card.style.setProperty("--mx", "50%");
          card.style.setProperty("--my", "50%");
        }
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const isLarge = card.classList.contains("project-card");
        const maxRotX = isLarge ? 3.5 : 7;
        const maxRotY = isLarge ? 4 : 8.5;
        const rx = (0.5 - py) * maxRotX;
        const ry = (px - 0.5) * maxRotY;

        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.transform =
            `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        });
      });

      card.addEventListener("pointerleave", () => {
        if (raf) cancelAnimationFrame(raf);
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    });
  }
})();
