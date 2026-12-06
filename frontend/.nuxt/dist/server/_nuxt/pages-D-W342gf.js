import { u as useApi, _ as _sfc_main$1 } from "./useApi-Ditsz4UU.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const d = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.title"))}</h2></div>`);
            if (unref(d)) {
              _push2(`<div class="stat-grid"${_scopeId}><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).outstanding_total)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.outstanding_total"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).outstanding_overdue)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.outstanding_overdue"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).collected_this_month)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.collected_this_month"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).open_debts)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.open_debts"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).overdue_debts)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.overdue_debts"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).due_this_week)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.due_this_week"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).active_plans)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.active_plans"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).broken_plans)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.broken_plans"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).open_alerts)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.open_alerts"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).customers)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.customers"))}</div></div><div class="stat"${_scopeId}><div class="num"${_scopeId}>${ssrInterpolate(unref(d).agents)}</div><div class="lbl"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.agents"))}</div></div></div>`);
            } else {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loading"))}</p>`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("dashboard.title")), 1)
              ]),
              unref(d) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "stat-grid"
              }, [
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).outstanding_total), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.outstanding_total")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).outstanding_overdue), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.outstanding_overdue")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).collected_this_month), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.collected_this_month")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).open_debts), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.open_debts")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).overdue_debts), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.overdue_debts")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).due_this_week), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.due_this_week")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).active_plans), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.active_plans")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).broken_plans), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.broken_plans")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).open_alerts), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.open_alerts")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).customers), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.customers")), 1)
                ]),
                createVNode("div", { class: "stat" }, [
                  createVNode("div", { class: "num" }, toDisplayString(unref(d).agents), 1),
                  createVNode("div", { class: "lbl" }, toDisplayString(_ctx.$t("dashboard.agents")), 1)
                ])
              ])) : (openBlock(), createBlock("p", {
                key: 1,
                class: "empty"
              }, toDisplayString(_ctx.$t("common.loading")), 1))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=pages-D-W342gf.js.map
