import { u as useApi, _ as _sfc_main$1 } from "./useApi-Ditsz4UU.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, withDirectives, isRef, vModelText, openBlock, createBlock, createCommentVNode, withModifiers, Fragment, renderList, vModelSelect, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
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
  __name: "debts",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { request } = useApi();
    const rows = ref([]);
    const customers = ref([]);
    const detail = ref(null);
    const q = ref("");
    const showForm = ref(false);
    const saving = ref(false);
    const notice = ref("");
    const formError = ref("");
    const debtForm = ref({ customer: null, principal: "", issue_date: "", due_date: "", notes: "" });
    const payForm = ref({ amount: "", paid_on: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), method: "cash", notes: "" });
    const planForm = ref({ start_date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), installments_count: 3, notes: "" });
    async function load() {
      const suffix = q.value ? `?search=${encodeURIComponent(q.value)}` : "";
      rows.value = await request("/debts/" + suffix);
      customers.value = await request("/customers/");
    }
    async function openDetail(id) {
      detail.value = detail.value?.id === id ? null : await request(`/debts/${id}/`);
    }
    async function saveDebt() {
      saving.value = true;
      formError.value = "";
      try {
        await request("/debts/", { method: "POST", body: JSON.stringify(debtForm.value) });
        notice.value = t("debts.added");
        showForm.value = false;
        debtForm.value = { customer: null, principal: "", issue_date: "", due_date: "", notes: "" };
        await load();
        setTimeout(() => notice.value = "", 4e3);
      } catch (e) {
        formError.value = e?.message || "error";
      } finally {
        saving.value = false;
      }
    }
    async function savePayment(id) {
      saving.value = true;
      formError.value = "";
      try {
        await request("/payments/", { method: "POST", body: JSON.stringify({ ...payForm.value, debt: id }) });
        notice.value = t("debts.payment_added");
        payForm.value = { amount: "", paid_on: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), method: "cash", notes: "" };
        detail.value = await request(`/debts/${id}/`);
        await load();
        setTimeout(() => notice.value = "", 4e3);
      } catch (e) {
        formError.value = e?.message || "error";
      } finally {
        saving.value = false;
      }
    }
    async function savePlan(id) {
      saving.value = true;
      formError.value = "";
      try {
        await request(`/debts/${id}/plan/`, { method: "POST", body: JSON.stringify(planForm.value) });
        notice.value = t("debts.plan_created");
        detail.value = await request(`/debts/${id}/`);
        await load();
        setTimeout(() => notice.value = "", 4e3);
      } catch (e) {
        formError.value = e?.message || "error";
      } finally {
        saving.value = false;
      }
    }
    async function writeOff(id) {
      if (!confirm(t("debts.confirm_write_off"))) return;
      saving.value = true;
      formError.value = "";
      try {
        await request(`/debts/${id}/write_off/`, { method: "POST" });
        notice.value = t("debts.written_off");
        detail.value = await request(`/debts/${id}/`);
        await load();
        setTimeout(() => notice.value = "", 4e3);
      } catch (e) {
        formError.value = e?.message || "error";
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("debts.title"))}</h2><div class="head-actions"${_scopeId}><input${ssrRenderAttr("value", unref(q))} class="search"${ssrRenderAttr("placeholder", _ctx.$t("common.search"))}${_scopeId}><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("debts.add"))}</button></div></div>`);
            if (unref(notice)) {
              _push2(`<div class="flash ok"${_scopeId}>${ssrInterpolate(unref(notice))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(formError)) {
              _push2(`<div class="flash err"${_scopeId}>${ssrInterpolate(unref(formError))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(showForm)) {
              _push2(`<form class="stack card"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("debts.customer"))}</label><select required${_scopeId}><!--[-->`);
              ssrRenderList(unref(customers), (c) => {
                _push2(`<option${ssrRenderAttr("value", c.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(debtForm).customer) ? ssrLooseContain(unref(debtForm).customer, c.id) : ssrLooseEqual(unref(debtForm).customer, c.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(c.name)}</option>`);
              });
              _push2(`<!--]--></select></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("debts.principal"))}</label><input${ssrRenderAttr("value", unref(debtForm).principal)} required inputmode="decimal"${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("debts.issue_date"))}</label><input${ssrRenderAttr("value", unref(debtForm).issue_date)} type="date" required${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("debts.due_date"))}</label><input${ssrRenderAttr("value", unref(debtForm).due_date)} type="date" required${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("common.notes"))}</label><input${ssrRenderAttr("value", unref(debtForm).notes)}${_scopeId}></div><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("common.save"))}</button></form>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(rows).length) {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.reference"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.customer"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.principal"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.paid"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.outstanding"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.due_date"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.days_overdue"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th><th${_scopeId}></th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(rows), (d) => {
                _push2(`<!--[--><tr${_scopeId}><td${_scopeId}>${ssrInterpolate(d.reference)}</td><td${_scopeId}>${ssrInterpolate(d.customer_name)}</td><td${_scopeId}>${ssrInterpolate(d.principal)}</td><td${_scopeId}>${ssrInterpolate(d.paid)}</td><td${_scopeId}>${ssrInterpolate(d.outstanding)}</td><td${_scopeId}>${ssrInterpolate(d.due_date)}</td><td${_scopeId}>`);
                if (d.days_overdue > 0) {
                  _push2(`<span class="badge pending"${_scopeId}>${ssrInterpolate(d.days_overdue)}</span>`);
                } else {
                  _push2(`<span${_scopeId}>0</span>`);
                }
                _push2(`</td><td${_scopeId}>${ssrInterpolate(_ctx.$t("status." + d.status))}</td><td${_scopeId}><button class="btn ghost"${_scopeId}>${ssrInterpolate(_ctx.$t("debts.details"))}</button></td></tr>`);
                if (unref(detail) && unref(detail).id === d.id) {
                  _push2(`<tr${_scopeId}><td colspan="9"${_scopeId}><div class="detail"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("debts.payments"))}</h3>`);
                  if (unref(detail).payments.length) {
                    _push2(`<table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.amount"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.paid_on"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.method"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.notes"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
                    ssrRenderList(unref(detail).payments, (p) => {
                      _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(p.amount)}</td><td${_scopeId}>${ssrInterpolate(p.paid_on)}</td><td${_scopeId}>${ssrInterpolate(_ctx.$t("method." + p.method))}</td><td${_scopeId}>${ssrInterpolate(p.notes)}</td></tr>`);
                    });
                    _push2(`<!--]--></tbody></table>`);
                  } else {
                    _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.none"))}</p>`);
                  }
                  _push2(`<form class="inline-form"${_scopeId}><input${ssrRenderAttr("value", unref(payForm).amount)} required inputmode="decimal"${ssrRenderAttr("placeholder", _ctx.$t("common.amount"))}${_scopeId}><input${ssrRenderAttr("value", unref(payForm).paid_on)} type="date" required${_scopeId}><select${_scopeId}><option value="cash"${ssrIncludeBooleanAttr(Array.isArray(unref(payForm).method) ? ssrLooseContain(unref(payForm).method, "cash") : ssrLooseEqual(unref(payForm).method, "cash")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("method.cash"))}</option><option value="transfer"${ssrIncludeBooleanAttr(Array.isArray(unref(payForm).method) ? ssrLooseContain(unref(payForm).method, "transfer") : ssrLooseEqual(unref(payForm).method, "transfer")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("method.transfer"))}</option><option value="card"${ssrIncludeBooleanAttr(Array.isArray(unref(payForm).method) ? ssrLooseContain(unref(payForm).method, "card") : ssrLooseEqual(unref(payForm).method, "card")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("method.card"))}</option><option value="other"${ssrIncludeBooleanAttr(Array.isArray(unref(payForm).method) ? ssrLooseContain(unref(payForm).method, "other") : ssrLooseEqual(unref(payForm).method, "other")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("method.other"))}</option></select><input${ssrRenderAttr("value", unref(payForm).notes)}${ssrRenderAttr("placeholder", _ctx.$t("common.notes"))}${_scopeId}><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("debts.add_payment"))}</button></form><h3${_scopeId}>${ssrInterpolate(_ctx.$t("debts.plans"))}</h3><!--[-->`);
                  ssrRenderList(unref(detail).plans, (pl) => {
                    _push2(`<div class="plan"${_scopeId}><p${_scopeId}>${ssrInterpolate(pl.start_date)} · ${ssrInterpolate(pl.installments_count)} × · <strong${_scopeId}>${ssrInterpolate(_ctx.$t("status." + pl.status))}</strong></p>`);
                    if (pl.installments.length) {
                      _push2(`<table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>#</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("debts.due_date"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.amount"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("common.status"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
                      ssrRenderList(pl.installments, (i) => {
                        _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(i.seq)}</td><td${_scopeId}>${ssrInterpolate(i.due_date)}</td><td${_scopeId}>${ssrInterpolate(i.amount)}</td><td${_scopeId}>${ssrInterpolate(_ctx.$t("status." + i.status))}</td></tr>`);
                      });
                      _push2(`<!--]--></tbody></table>`);
                    } else {
                      _push2(`<!---->`);
                    }
                    _push2(`</div>`);
                  });
                  _push2(`<!--]-->`);
                  if (!unref(detail).plans.length) {
                    _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.none"))}</p>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`<form class="inline-form"${_scopeId}><input${ssrRenderAttr("value", unref(planForm).start_date)} type="date" required${_scopeId}><input${ssrRenderAttr("value", unref(planForm).installments_count)} type="number" min="1" max="60" required${ssrRenderAttr("placeholder", _ctx.$t("debts.installments_count"))}${_scopeId}><input${ssrRenderAttr("value", unref(planForm).notes)}${ssrRenderAttr("placeholder", _ctx.$t("common.notes"))}${_scopeId}><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("debts.create_plan"))}</button></form>`);
                  if (d.status !== "written_off" && d.status !== "settled") {
                    _push2(`<button class="btn danger"${_scopeId}>${ssrInterpolate(_ctx.$t("debts.write_off"))}</button>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div></td></tr>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<!--]-->`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("common.none"))}</p>`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("debts.title")), 1),
                createVNode("div", { class: "head-actions" }, [
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => isRef(q) ? q.value = $event : null,
                    class: "search",
                    placeholder: _ctx.$t("common.search"),
                    onInput: load
                  }, null, 40, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(q)]
                  ]),
                  createVNode("button", {
                    class: "btn",
                    onClick: ($event) => showForm.value = !unref(showForm)
                  }, toDisplayString(_ctx.$t("debts.add")), 9, ["onClick"])
                ])
              ]),
              unref(notice) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flash ok"
              }, toDisplayString(unref(notice)), 1)) : createCommentVNode("", true),
              unref(formError) ? (openBlock(), createBlock("div", {
                key: 1,
                class: "flash err"
              }, toDisplayString(unref(formError)), 1)) : createCommentVNode("", true),
              unref(showForm) ? (openBlock(), createBlock("form", {
                key: 2,
                class: "stack card",
                onSubmit: withModifiers(saveDebt, ["prevent"])
              }, [
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("debts.customer")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(debtForm).customer = $event,
                    required: ""
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(customers), (c) => {
                      return openBlock(), createBlock("option", {
                        key: c.id,
                        value: c.id
                      }, toDisplayString(c.name), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(debtForm).customer]
                  ])
                ]),
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("debts.principal")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(debtForm).principal = $event,
                    required: "",
                    inputmode: "decimal"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(debtForm).principal]
                  ])
                ]),
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("debts.issue_date")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(debtForm).issue_date = $event,
                    type: "date",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(debtForm).issue_date]
                  ])
                ]),
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("debts.due_date")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(debtForm).due_date = $event,
                    type: "date",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(debtForm).due_date]
                  ])
                ]),
                createVNode("div", { class: "field" }, [
                  createVNode("label", null, toDisplayString(_ctx.$t("common.notes")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(debtForm).notes = $event
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(debtForm).notes]
                  ])
                ]),
                createVNode("button", {
                  class: "btn",
                  type: "submit",
                  disabled: unref(saving)
                }, toDisplayString(_ctx.$t("common.save")), 9, ["disabled"])
              ], 32)) : createCommentVNode("", true),
              unref(rows).length ? (openBlock(), createBlock("div", {
                key: 3,
                class: "table-wrap"
              }, [
                createVNode("table", null, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.reference")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.customer")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.principal")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.paid")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.outstanding")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.due_date")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("debts.days_overdue")), 1),
                      createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1),
                      createVNode("th")
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(rows), (d) => {
                      return openBlock(), createBlock(Fragment, {
                        key: d.id
                      }, [
                        createVNode("tr", null, [
                          createVNode("td", null, toDisplayString(d.reference), 1),
                          createVNode("td", null, toDisplayString(d.customer_name), 1),
                          createVNode("td", null, toDisplayString(d.principal), 1),
                          createVNode("td", null, toDisplayString(d.paid), 1),
                          createVNode("td", null, toDisplayString(d.outstanding), 1),
                          createVNode("td", null, toDisplayString(d.due_date), 1),
                          createVNode("td", null, [
                            d.days_overdue > 0 ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "badge pending"
                            }, toDisplayString(d.days_overdue), 1)) : (openBlock(), createBlock("span", { key: 1 }, "0"))
                          ]),
                          createVNode("td", null, toDisplayString(_ctx.$t("status." + d.status)), 1),
                          createVNode("td", null, [
                            createVNode("button", {
                              class: "btn ghost",
                              onClick: ($event) => openDetail(d.id)
                            }, toDisplayString(_ctx.$t("debts.details")), 9, ["onClick"])
                          ])
                        ]),
                        unref(detail) && unref(detail).id === d.id ? (openBlock(), createBlock("tr", { key: 0 }, [
                          createVNode("td", { colspan: "9" }, [
                            createVNode("div", { class: "detail" }, [
                              createVNode("h3", null, toDisplayString(_ctx.$t("debts.payments")), 1),
                              unref(detail).payments.length ? (openBlock(), createBlock("table", { key: 0 }, [
                                createVNode("thead", null, [
                                  createVNode("tr", null, [
                                    createVNode("th", null, toDisplayString(_ctx.$t("common.amount")), 1),
                                    createVNode("th", null, toDisplayString(_ctx.$t("debts.paid_on")), 1),
                                    createVNode("th", null, toDisplayString(_ctx.$t("debts.method")), 1),
                                    createVNode("th", null, toDisplayString(_ctx.$t("common.notes")), 1)
                                  ])
                                ]),
                                createVNode("tbody", null, [
                                  (openBlock(true), createBlock(Fragment, null, renderList(unref(detail).payments, (p) => {
                                    return openBlock(), createBlock("tr", {
                                      key: p.id
                                    }, [
                                      createVNode("td", null, toDisplayString(p.amount), 1),
                                      createVNode("td", null, toDisplayString(p.paid_on), 1),
                                      createVNode("td", null, toDisplayString(_ctx.$t("method." + p.method)), 1),
                                      createVNode("td", null, toDisplayString(p.notes), 1)
                                    ]);
                                  }), 128))
                                ])
                              ])) : (openBlock(), createBlock("p", {
                                key: 1,
                                class: "empty"
                              }, toDisplayString(_ctx.$t("common.none")), 1)),
                              createVNode("form", {
                                class: "inline-form",
                                onSubmit: withModifiers(($event) => savePayment(d.id), ["prevent"])
                              }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(payForm).amount = $event,
                                  required: "",
                                  inputmode: "decimal",
                                  placeholder: _ctx.$t("common.amount")
                                }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                                  [vModelText, unref(payForm).amount]
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(payForm).paid_on = $event,
                                  type: "date",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, unref(payForm).paid_on]
                                ]),
                                withDirectives(createVNode("select", {
                                  "onUpdate:modelValue": ($event) => unref(payForm).method = $event
                                }, [
                                  createVNode("option", { value: "cash" }, toDisplayString(_ctx.$t("method.cash")), 1),
                                  createVNode("option", { value: "transfer" }, toDisplayString(_ctx.$t("method.transfer")), 1),
                                  createVNode("option", { value: "card" }, toDisplayString(_ctx.$t("method.card")), 1),
                                  createVNode("option", { value: "other" }, toDisplayString(_ctx.$t("method.other")), 1)
                                ], 8, ["onUpdate:modelValue"]), [
                                  [vModelSelect, unref(payForm).method]
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(payForm).notes = $event,
                                  placeholder: _ctx.$t("common.notes")
                                }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                                  [vModelText, unref(payForm).notes]
                                ]),
                                createVNode("button", {
                                  class: "btn",
                                  type: "submit",
                                  disabled: unref(saving)
                                }, toDisplayString(_ctx.$t("debts.add_payment")), 9, ["disabled"])
                              ], 40, ["onSubmit"]),
                              createVNode("h3", null, toDisplayString(_ctx.$t("debts.plans")), 1),
                              (openBlock(true), createBlock(Fragment, null, renderList(unref(detail).plans, (pl) => {
                                return openBlock(), createBlock("div", {
                                  key: pl.id,
                                  class: "plan"
                                }, [
                                  createVNode("p", null, [
                                    createTextVNode(toDisplayString(pl.start_date) + " · " + toDisplayString(pl.installments_count) + " × · ", 1),
                                    createVNode("strong", null, toDisplayString(_ctx.$t("status." + pl.status)), 1)
                                  ]),
                                  pl.installments.length ? (openBlock(), createBlock("table", { key: 0 }, [
                                    createVNode("thead", null, [
                                      createVNode("tr", null, [
                                        createVNode("th", null, "#"),
                                        createVNode("th", null, toDisplayString(_ctx.$t("debts.due_date")), 1),
                                        createVNode("th", null, toDisplayString(_ctx.$t("common.amount")), 1),
                                        createVNode("th", null, toDisplayString(_ctx.$t("common.status")), 1)
                                      ])
                                    ]),
                                    createVNode("tbody", null, [
                                      (openBlock(true), createBlock(Fragment, null, renderList(pl.installments, (i) => {
                                        return openBlock(), createBlock("tr", {
                                          key: i.id
                                        }, [
                                          createVNode("td", null, toDisplayString(i.seq), 1),
                                          createVNode("td", null, toDisplayString(i.due_date), 1),
                                          createVNode("td", null, toDisplayString(i.amount), 1),
                                          createVNode("td", null, toDisplayString(_ctx.$t("status." + i.status)), 1)
                                        ]);
                                      }), 128))
                                    ])
                                  ])) : createCommentVNode("", true)
                                ]);
                              }), 128)),
                              !unref(detail).plans.length ? (openBlock(), createBlock("p", {
                                key: 2,
                                class: "empty"
                              }, toDisplayString(_ctx.$t("common.none")), 1)) : createCommentVNode("", true),
                              createVNode("form", {
                                class: "inline-form",
                                onSubmit: withModifiers(($event) => savePlan(d.id), ["prevent"])
                              }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(planForm).start_date = $event,
                                  type: "date",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, unref(planForm).start_date]
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(planForm).installments_count = $event,
                                  type: "number",
                                  min: "1",
                                  max: "60",
                                  required: "",
                                  placeholder: _ctx.$t("debts.installments_count")
                                }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                                  [vModelText, unref(planForm).installments_count]
                                ]),
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(planForm).notes = $event,
                                  placeholder: _ctx.$t("common.notes")
                                }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                                  [vModelText, unref(planForm).notes]
                                ]),
                                createVNode("button", {
                                  class: "btn",
                                  type: "submit",
                                  disabled: unref(saving)
                                }, toDisplayString(_ctx.$t("debts.create_plan")), 9, ["disabled"])
                              ], 40, ["onSubmit"]),
                              d.status !== "written_off" && d.status !== "settled" ? (openBlock(), createBlock("button", {
                                key: 3,
                                class: "btn danger",
                                onClick: ($event) => writeOff(d.id)
                              }, toDisplayString(_ctx.$t("debts.write_off")), 9, ["onClick"])) : createCommentVNode("", true)
                            ])
                          ])
                        ])) : createCommentVNode("", true)
                      ], 64);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("p", {
                key: 4,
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/debts.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=debts-D3Z8BQmm.js.map
