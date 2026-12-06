import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import "/tmp/debt-erp/frontend/node_modules/hookable/dist/index.mjs";
import { a as useI18n } from "../server.mjs";
import { u as useAuthStore } from "./auth-DYZEGQz0.js";
import "/tmp/debt-erp/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/debt-erp/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/debt-erp/frontend/node_modules/defu/dist/defu.mjs";
import "/tmp/debt-erp/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale, locales, setLocale } = useI18n();
    useAuthStore();
    const username = ref("");
    const password = ref("");
    const loading = ref(false);
    const error = ref(false);
    const otherLocaleLabel = computed(() => {
      const other = locales.value.find((l) => l.code !== locale.value);
      return other ? other.name : "English";
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "login-page" }, _attrs))}><div class="login-card"><h1>${ssrInterpolate(_ctx.$t("app.name"))}</h1><p class="sub">${ssrInterpolate(_ctx.$t("auth.title"))}</p>`);
      if (unref(error)) {
        _push(`<div class="flash err">${ssrInterpolate(_ctx.$t("auth.error"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="stack"><div class="field"><label for="username">${ssrInterpolate(_ctx.$t("auth.username"))}</label><input id="username"${ssrRenderAttr("value", unref(username))} required autocomplete="username"></div><div class="field"><label for="password">${ssrInterpolate(_ctx.$t("auth.password"))}</label><input id="password"${ssrRenderAttr("value", unref(password))} type="password" required autocomplete="current-password"></div><button class="btn block" type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? _ctx.$t("common.loading") : _ctx.$t("auth.submit"))}</button><button class="btn ghost block" type="button">${ssrInterpolate(unref(otherLocaleLabel))}</button></form></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=login-QxdR6pyW.js.map
