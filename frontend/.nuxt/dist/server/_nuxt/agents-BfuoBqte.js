import { u as useApi, _ as _sfc_main$1 } from "./useApi-Ditsz4UU.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, vModelText, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderList } from "vue/server-renderer";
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
  __name: "agents",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { request } = useApi();
    const rows = ref([]);
    const showForm = ref(false);
    const saving = ref(false);
    const notice = ref("");
    const form = ref({ name: "", phone: "" });
    async function load() {
      rows.value = await request("/agents/");
    }
    async function save() {
      saving.value = true;
      try {
        await request("/agents/", { method: "POST", body: JSON.stringify(form.value) });
        notice.value = t("agents.added");
        form.value = { name: "", phone: "" };
        showForm.value = false;
        await load();
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("agents.title"))}</h2><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("agents.add"))}</button></div>`);
            if (unref(notice)) {
              _push2(`<div class="flash ok"${_scopeId}>${ssrInterpolate(unref(notice))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(showForm)) {
              _push2(`<form class="stack card"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("common.name"))}</label><input${ssrRenderAttr("value", unref(form).name)} required${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("common.phone"))}</label><input${ssrRenderAttr("value", unref(form).phone)}${_scopeId}></div><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("common.save"))}</button></form>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(rows).length) {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.name"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.phone"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(rows), (a) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(a.name)}</td><td${_scopeId}>${ssrInterpolate(a.phone)}</td><td${_scopeId}>${ssrInterpolate(a.is_active ? _ctx.$t("agents.active") : "—")}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.none"))}</p>`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("agents.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: ($event) => showForm.value = !unref(showForm)
                }, toDisplayString(_ctx.$t("agents.add")), 9, ["onClick"])
              ]),
              unref(notice) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flash ok"
              }, toDisplayString(unref(notice)), 1)) : createCommentVNode("", true),
              unref(showForm) ? (openBlock(), createBlock("form", {
                key: 1,
                class: "stack card",
                onSubmit: withModifiers(save, ["prevent"])
              }, [
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("common.name")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).name = $event,
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).name]
                  ])
                ]),
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("common.phone")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).phone = $event
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).phone]
                  ])
                ]),
                createVNode("button", {
                  class: "btn",
                  type: "submit",
                  disabled: unref(saving)
                }, toDisplayString(_ctx.$t("common.save")), 9, ["disabled"])
              ], 32)) : createCommentVNode("", true),
              unref(rows).length ? (openBlock(), createBlock("div", {
                key: 2,
                class: "table-wrap"
              }, [
                createVNode("table", null, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, toDisplayString(_ctx.$t("common.name")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.phone")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1)
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (a) => {
                      return openBlock(), createBlock("tr", {
                        key: a.id
                      }, [
                        createVNode("td", null, toDisplayString(a.name), 1),
                        createVNode("td", null, toDisplayString(a.phone), 1),
                        createVNode("td", null, toDisplayString(a.is_active ? _ctx.$t("agents.active") : "—"), 1)
                      ]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("p", {
                key: 3,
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/agents.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=agents-BfuoBqte.js.map
