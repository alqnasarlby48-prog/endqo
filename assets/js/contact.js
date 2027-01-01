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
     4. Contact form (Web3Forms)
     ========================================================= */
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const statusEl = document.getElementById("form-status");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const accessKeyInput = form ? form.querySelector('input[name="access_key"]') : null;

  // Show the form result message.
  const setStatus = (msg, type) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.remove("is-success", "is-error");
    if (type) statusEl.classList.add(type);
    statusEl.hidden = !msg;
  };

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const isEn = document.documentElement.lang === "en";
      const keyVal = accessKeyInput ? accessKeyInput.value.trim() : "";

      if (!keyVal || keyVal === "PASTE_YOUR_ACCESS_KEY") {
        setStatus(
          isEn
            ? "Add your Web3Forms access key first so messages reach endqo28@gmail.com."
            : "أضف مفتاح Web3Forms (access_key) أولًا حتى تصل الرسائل إلى endqo28@gmail.com.",
          "is-error"
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = isEn ? "Sending..." : "جارٍ الإرسال...";
      }
      setStatus("", "");

      try {
        const formData = new FormData(form);
        const res = await fetch(form.action, { method: "POST", body: formData });
        const data = await res.json();

        if (res.ok && data.success) {
          form.reset();
          setStatus(
            isEn
              ? "Your message has been sent to endqo28@gmail.com. We will reply soon."
              : "تم إرسال رسالتك إلى endqo28@gmail.com، وسنرد عليك قريبًا.",
            "is-success"
          );
        } else {
          setStatus(
            data.message ||
              (isEn
                ? "The message could not be sent. Try again, or email us directly at endqo28@gmail.com."
                : "تعذر إرسال الرسالة. حاول مرة أخرى، أو راسلنا مباشرة على endqo28@gmail.com."),
            "is-error"
          );
        }
      } catch {
        setStatus(
          isEn
            ? "A connection problem occurred while sending. Check your internet connection, or email endqo28@gmail.com."
            : "حدثت مشكلة في الاتصال أثناء الإرسال. تأكد من اتصال الإنترنت، أو راسلنا على endqo28@gmail.com.",
          "is-error"
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = isEn ? "Send message" : "أرسل الرسالة";
        }
      }
    });
  }

  /* =========================================================
     5. Arabic / English toggle
     ========================================================= */
  const langToggle = document.getElementById("lang-toggle");
  const LANG_KEY = "endqo_lang";

  const I18N = {
    en: {
      pageTitle: "endqo | Contact",
      pageDesc: "Contact the endqo studio and tell us about your website idea or your next project.",
      home: "Home",
      projects: "Projects",
      team: "Team",
      contact: "Contact",
      skipContent: "Skip to content",
      contactTag: "Contact us",
      contactTitle: "Tell us about your idea",
      contactSub: "Write what is on your mind, and we will reply to you.",
      contactEmail: "Email",
      formName: "Name",
      formEmail: "Email",
      formType: "Project type",
      optLanding: "Landing page",
      optStore: "Online store",
      optDashboard: "Dashboard",
      optOther: "Something else",
      formMessage: "Message",
      formSend: "Send the message",
      formNote: "The message reaches us at endqo28@gmail.com",
      footerDesc: "A small studio that builds complete websites, frontend and backend together.",
      footerLinks: "Links",
      footerContact: "Contact",
      footerCopy: "© 2027 endqo — All rights reserved",
    },
  };

  const PLACEHOLDERS_EN = {
    name: "Your name",
    email: "example@mail.com",
    message: "What do you want the website to do?",
  };

  const originalTexts = new Map();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!originalTexts.has(key)) originalTexts.set(key, el.innerHTML);
  });

  const originalPlaceholders = {
    name: nameInput ? nameInput.placeholder : "",
    email: emailInput ? emailInput.placeholder : "",
    message: messageInput ? messageInput.placeholder : "",
  };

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

    if (nameInput) {
      nameInput.placeholder = isEn ? PLACEHOLDERS_EN.name : originalPlaceholders.name;
    }
    if (emailInput) {
      emailInput.placeholder = isEn ? PLACEHOLDERS_EN.email : originalPlaceholders.email;
    }
    if (messageInput) {
      messageInput.placeholder = isEn ? PLACEHOLDERS_EN.message : originalPlaceholders.message;
    }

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
