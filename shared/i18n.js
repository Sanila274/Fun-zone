// Tiny shared language helper. English is the default; Chinese is a switch away.
(function () {
  const KEY = "funzone-lang";
  let lang = "en";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "zh") lang = saved;
  } catch (e) {}

  let dict = { en: {}, zh: {} };
  const listeners = [];

  function t(key) {
    return (dict[lang] && dict[lang][key]) || dict.en[key] || key;
  }

  function apply() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
    const titleKey = document.querySelector("title")?.dataset.i18n;
    if (titleKey) document.title = t(titleKey);
    document.querySelectorAll(".lang-switch button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
  }

  function setLang(next) {
    lang = next;
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {}
    apply();
    listeners.forEach((fn) => fn(lang));
  }

  window.I18N = {
    init(d) {
      dict = d;
      document.querySelectorAll(".lang-switch button").forEach((b) => {
        b.addEventListener("click", () => setLang(b.dataset.lang));
      });
      apply();
    },
    t,
    get lang() {
      return lang;
    },
    onChange(fn) {
      listeners.push(fn);
    },
  };
})();
