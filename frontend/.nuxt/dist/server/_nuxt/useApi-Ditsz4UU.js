import { _ as __nuxt_component_0 } from "./nuxt-link-BZN4wsJg.js";
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { b as useRoute, a as useI18n, c as useRuntimeConfig, n as navigateTo } from "../server.mjs";
import { u as useAuthStore } from "./auth-DYZEGQz0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppShell",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const { locale, locales, setLocale } = useI18n();
    useAuthStore();
    const otherLocaleLabel = computed(() => {
      const other = locales.value.find((l) => l.code !== locale.value);
      return other ? other.name : "English";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "shell" }, _attrs))}><aside class="sidebar"><div class="brand-block"><h1>${ssrInterpolate(_ctx.$t("app.name"))}</h1><p>${ssrInterpolate(_ctx.$t("app.tagline"))}</p></div><nav>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: { active: unref(route).path === "/" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("nav.dashboard"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("nav.dashboard")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/debts",
        class: { active: unref(route).path === "/debts" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("nav.debts"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("nav.debts")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/customers",
        class: { active: unref(route).path === "/customers" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("nav.customers"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("nav.customers")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/agents",
        class: { active: unref(route).path === "/agents" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("nav.agents"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("nav.agents")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/alerts",
        class: { active: unref(route).path === "/alerts" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("nav.alerts"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("nav.alerts")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/reports",
        class: { active: unref(route).path === "/reports" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("nav.reports"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("nav.reports")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav><div class="sidebar-foot"><button class="lang-switch">${ssrInterpolate(unref(otherLocaleLabel))}</button><button class="lang-switch">${ssrInterpolate(_ctx.$t("nav.logout"))}</button></div></aside><main class="main">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppShell.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
function useApi() {
  const config = useRuntimeConfig();
  const auth = useAuthStore();
  const base = config.public.apiBase;
  async function refreshTokens() {
    if (!auth.refresh) return false;
    try {
      const resp = await fetch(`${base}/auth/token/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: auth.refresh })
      });
      if (!resp.ok) return false;
      const data = await resp.json();
      auth.setTokens(data.access, auth.refresh);
      return true;
    } catch {
      return false;
    }
  }
  async function raw(path, options = {}, retry = true) {
    const headers = { ...options.headers || {} };
    if (auth.access) headers.Authorization = `Bearer ${auth.access}`;
    if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    const resp = await fetch(`${base}${path}`, { ...options, headers });
    if (resp.status === 401 && retry && auth.refresh) {
      const ok = await refreshTokens();
      if (ok) return raw(path, options, false);
      auth.clear();
      await navigateTo("/login");
    }
    return resp;
  }
  async function request(path, options = {}) {
    const resp = await raw(path, options);
    if (!resp.ok) throw new ApiError(resp.status, await resp.text());
    return resp.json();
  }
  async function download(path, filename) {
    const resp = await raw(path);
    if (!resp.ok) throw new ApiError(resp.status, "download failed");
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    const a = (void 0).createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
  return { request, download };
}
export {
  _sfc_main as _,
  useApi as u
};
//# sourceMappingURL=useApi-Ditsz4UU.js.map
