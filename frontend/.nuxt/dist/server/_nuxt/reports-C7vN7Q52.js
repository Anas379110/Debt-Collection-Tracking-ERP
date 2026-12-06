import { u as useApi, _ as _sfc_main$1 } from "./useApi-Ditsz4UU.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import "./nuxt-link-BZN4wsJg.js";
import "../server.mjs";
import "/tmp/debt-erp/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/debt-erp/frontend/node_modules/hookable/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/debt-erp/frontend/node_modules/defu/dist/defu.mjs";
import "/tmp/debt-erp/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/debt-erp/frontend/node_modules/@unhead/vue/dist/index.mjs";
import "./auth-DYZEGQz0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "reports",
  __ssrInlineRender: true,
  setup(__props) {
    const { download } = useApi();
    const rows = ref([]);
    function downloadCsv() {
      download("/reports/aging.csv", "debt-aging.csv");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("reports.title"))}</h2><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("reports.download_csv"))}</button></div>`);
            if (unref(rows).length) {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.customer"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.agent"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.b_0_30"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.b_31_60"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.b_61_90"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("reports.b_90p"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.total"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(rows), (r, i) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(r.customer)}</td><td${_scopeId}>${ssrInterpolate(r.agent || "—")}</td><td${_scopeId}>${ssrInterpolate(r["0-30"])}</td><td${_scopeId}>${ssrInterpolate(r["31-60"])}</td><td${_scopeId}>${ssrInterpolate(r["61-90"])}</td><td${_scopeId}>${ssrInterpolate(r["90+"])}</td><td${_scopeId}>${ssrInterpolate(r.total)}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.none"))}</p>`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("reports.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: downloadCsv
                }, toDisplayString(_ctx.$t("reports.download_csv")), 1)
              ]),
              unref(rows).length ? (openBlock(), createBlock("div", {
                key: 0,
                class: "table-wrap"
              }, [
                createVNode("table", null, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, toDisplayString(_ctx.$t("reports.customer")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("reports.agent")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("reports.b_0_30")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("reports.b_31_60")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("reports.b_61_90")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("reports.b_90p")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.total")), 1)
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (r, i) => {
                      return openBlock(), createBlock("tr", { key: i }, [
                        createVNode("td", null, toDisplayString(r.customer), 1),
                        createVNode("td", null, toDisplayString(r.agent || "—"), 1),
                        createVNode("td", null, toDisplayString(r["0-30"]), 1),
                        createVNode("td", null, toDisplayString(r["31-60"]), 1),
                        createVNode("td", null, toDisplayString(r["61-90"]), 1),
                        createVNode("td", null, toDisplayString(r["90+"]), 1),
                        createVNode("td", null, toDisplayString(r.total), 1)
                      ]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("p", {
                key: 1,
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reports.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=reports-C7vN7Q52.js.map
