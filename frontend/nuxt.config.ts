export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  devtools: { enabled: false },

  modules: ["@pinia/nuxt", "@nuxtjs/i18n"],

  i18n: {
    locales: [
      { code: "ar", iso: "ar-SY", name: "العربية", dir: "rtl", file: "ar.json" },
      { code: "en", iso: "en-US", name: "English", dir: "ltr", file: "en.json" },
    ],
    langDir: "locales/",
    defaultLocale: "ar",
    strategy: "no_prefix",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "debterp_i18n",
      redirectOn: "root",
    },
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "نظام تتبع تحصيل الديون — Debt Collection & Recovery ERP",
      meta: [
        { property: "og:type", content: "website" },
        { property: "og:title", content: "نظام تتبع تحصيل الديون — Debt Collection & Recovery ERP" },
        { property: "og:description", content: "نظام تتبع تحصيل الديون: ديون وخطط سداد وأقساط وتنبيهات تأخر وتقارير أعمار الديون — بالعربية والإنجليزية." },
        { property: "og:image", content: "https://debt-collection-tracking-erp.vercel.app/og.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://debt-collection-tracking-erp.vercel.app/og.png" },
        { name: "theme-color", content: "#16324F" },
        { name: "description", content: "نظام تتبع تحصيل الديون: ديون وخطط سداد وأقساط وتنبيهات تأخر وتقارير أعمار الديون — بالعربية والإنجليزية." },
        { name: "mobile-web-app-capable", content: "yes" },
      ],
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1",
    },
  },
});
