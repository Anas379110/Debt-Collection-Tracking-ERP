import { u as useApi, _ as _sfc_main$1 } from "./useApi-Ditsz4UU.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderList } from "vue/server-renderer";
import { a as useI18n } from "../server.mjs";
import "./nuxt-link-BZN4wsJg.js";
import "/tmp/debt-erp/frontend/node_modules/defu/dist/defu.mjs";
import "./auth-DYZEGQz0.js";
import "/tmp/debt-erp/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/debt-erp/frontend/node_modules/hookable/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/debt-erp/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "alerts",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { request } = useApi();
    const rows = ref([]);
    const busy = ref(false);
    const notice = ref("");
    async function load() {
      rows.value = await request("/alerts/?ordering=-created_at");
    }
    async function dismiss(id) {
      await request(`/alerts/${id}/dismiss/`, { method: "POST" });
      notice.value = t("alerts.dismissed");
      await load();
      setTimeout(() => notice.value = "", 4e3);
    }
    async function generate() {
      busy.value = true;
      try {
        await request("/alerts/generate/", { method: "POST" });
        notice.value = t("alerts.generated");
        await load();
        setTimeout(() => notice.value = "", 4e3);
      } finally {
        busy.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("alerts.title"))}</h2><button class="btn"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("alerts.generate"))}</button></div>`);
            if (unref(notice)) {
              _push2(`<div class="flash ok"${_scopeId}>${ssrInterpolate(unref(notice))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(rows).length) {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("alerts.message"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.reference"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("alerts.due_date"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th><th${_scopeId}></th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(rows), (a) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(a.message)}</td><td${_scopeId}>${ssrInterpolate(a.debt_reference || "—")}</td><td${_scopeId}>${ssrInterpolate(a.due_date || "—")}</td><td${_scopeId}>${ssrInterpolate(_ctx.$t("status." + a.status))}</td><td${_scopeId}>`);
                if (a.status === "open") {
                  _push2(`<button class="btn ghost"${_scopeId}>${ssrInterpolate(_ctx.$t("alerts.dismiss"))}</button>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.none"))}</p>`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("alerts.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: generate,
                  disabled: unref(busy)
                }, toDisplayString(_ctx.$t("alerts.generate")), 9, ["disabled"])
              ]),
              unref(notice) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flash ok"
              }, toDisplayString(unref(notice)), 1)) : createCommentVNode("", true),
              unref(rows).length ? (openBlock(), createBlock("div", {
                key: 1,
                class: "table-wrap"
              }, [
                createVNode("table", null, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, toDisplayString(_ctx.$t("alerts.message")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.reference")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("alerts.due_date")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1),
                      createVNode("th")
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (a) => {
                      return openBlock(), createBlock("tr", {
                        key: a.id
                      }, [
                        createVNode("td", null, toDisplayString(a.message), 1),
                        createVNode("td", null, toDisplayString(a.debt_reference || "—"), 1),
                        createVNode("td", null, toDisplayString(a.due_date || "—"), 1),
                        createVNode("td", null, toDisplayString(_ctx.$t("status." + a.status)), 1),
                        createVNode("td", null, [
                          a.status === "open" ? (openBlock(), createBlock("button", {
                            key: 0,
                            class: "btn ghost",
                            onClick: ($event) => dismiss(a.id)
                          }, toDisplayString(_ctx.$t("alerts.dismiss")), 9, ["onClick"])) : createCommentVNode("", true)
                        ])
                      ]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("p", {
                key: 2,
                class: "empty"
              }, toDisplayString(_ctx.$t("common.none")), 1))
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/alerts.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=alerts-CVroLBPA.js.map
