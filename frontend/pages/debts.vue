<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("debts.title") }}</h2>
      <div class="head-actions">
        <input v-model="q" class="search" :placeholder="$t('common.search')" @input="load" />
        <button class="btn" @click="showForm = !showForm">{{ $t("debts.add") }}</button>
      </div>
    </div>
    <div v-if="notice" class="flash ok">{{ notice }}</div>
    <div v-if="formError" class="flash err">{{ formError }}</div>

    <form v-if="showForm" class="stack card" @submit.prevent="saveDebt">
      <div class="field">
        <label>{{ $t("debts.customer") }}</label>
        <select v-model="debtForm.customer" required>
          <option v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
      </div>
      <div class="field"><label>{{ $t("debts.principal") }}</label><input v-model="debtForm.principal" required inputmode="decimal" /></div>
      <div class="field"><label>{{ $t("debts.issue_date") }}</label><input v-model="debtForm.issue_date" type="date" required /></div>
      <div class="field"><label>{{ $t("debts.due_date") }}</label><input v-model="debtForm.due_date" type="date" required /></div>
      <div class="field"><label>{{ $t("common.notes") }}</label><input v-model="debtForm.notes" /></div>
      <button class="btn" type="submit" :disabled="saving">{{ $t("common.save") }}</button>
    </form>

    <div class="table-wrap" v-if="rows.length">
      <table>
        <thead>
          <tr>
            <th>{{ $t("debts.reference") }}</th><th>{{ $t("debts.customer") }}</th>
            <th>{{ $t("debts.principal") }}</th><th>{{ $t("debts.paid") }}</th>
            <th>{{ $t("debts.outstanding") }}</th><th>{{ $t("debts.due_date") }}</th>
            <th>{{ $t("debts.days_overdue") }}</th><th>{{ $t("common.status") }}</th><th></th>
          </tr>
        </thead>
        <tbody>
          <template v-for="d in rows" :key="d.id">
            <tr>
              <td>{{ d.reference }}</td><td>{{ d.customer_name }}</td>
              <td>{{ d.principal }}</td><td>{{ d.paid }}</td><td>{{ d.outstanding }}</td>
              <td>{{ d.due_date }}</td>
              <td><span v-if="d.days_overdue > 0" class="badge pending">{{ d.days_overdue }}</span><span v-else>0</span></td>
              <td>{{ $t("status." + d.status) }}</td>
              <td><button class="btn ghost" @click="openDetail(d.id)">{{ $t("debts.details") }}</button></td>
            </tr>
            <tr v-if="detail && detail.id === d.id">
              <td colspan="9">
                <div class="detail">
                  <h3>{{ $t("debts.payments") }}</h3>
                  <table v-if="detail.payments.length">
                    <thead><tr><th>{{ $t("common.amount") }}</th><th>{{ $t("debts.paid_on") }}</th><th>{{ $t("debts.method") }}</th><th>{{ $t("common.notes") }}</th></tr></thead>
                    <tbody>
                      <tr v-for="p in detail.payments" :key="p.id">
                        <td>{{ p.amount }}</td><td>{{ p.paid_on }}</td><td>{{ $t("method." + p.method) }}</td><td>{{ p.notes }}</td>
                      </tr>
                    </tbody>
                  </table>
                  <p v-else class="empty">{{ $t("common.none") }}</p>

                  <form class="inline-form" @submit.prevent="savePayment(d.id)">
                    <input v-model="payForm.amount" required inputmode="decimal" :placeholder="$t('common.amount')" />
                    <input v-model="payForm.paid_on" type="date" required />
                    <select v-model="payForm.method">
                      <option value="cash">{{ $t("method.cash") }}</option>
                      <option value="transfer">{{ $t("method.transfer") }}</option>
                      <option value="card">{{ $t("method.card") }}</option>
                      <option value="other">{{ $t("method.other") }}</option>
                    </select>
                    <input v-model="payForm.notes" :placeholder="$t('common.notes')" />
                    <button class="btn" type="submit" :disabled="saving">{{ $t("debts.add_payment") }}</button>
                  </form>

                  <h3>{{ $t("debts.plans") }}</h3>
                  <div v-for="pl in detail.plans" :key="pl.id" class="plan">
                    <p>
                      {{ pl.start_date }} · {{ pl.installments_count }} × ·
                      <strong>{{ $t("status." + pl.status) }}</strong>
                    </p>
                    <table v-if="pl.installments.length">
                      <thead><tr><th>#</th><th>{{ $t("debts.due_date") }}</th><th>{{ $t("common.amount") }}</th><th>{{ $t("common.status") }}</th></tr></thead>
                      <tbody>
                        <tr v-for="i in pl.installments" :key="i.id">
                          <td>{{ i.seq }}</td><td>{{ i.due_date }}</td><td>{{ i.amount }}</td><td>{{ $t("status." + i.status) }}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p v-if="!detail.plans.length" class="empty">{{ $t("common.none") }}</p>

                  <form class="inline-form" @submit.prevent="savePlan(d.id)">
                    <input v-model="planForm.start_date" type="date" required />
                    <input v-model="planForm.installments_count" type="number" min="1" max="60" required :placeholder="$t('debts.installments_count')" />
                    <input v-model="planForm.notes" :placeholder="$t('common.notes')" />
                    <button class="btn" type="submit" :disabled="saving">{{ $t("debts.create_plan") }}</button>
                  </form>

                  <button v-if="d.status !== 'written_off' && d.status !== 'settled'" class="btn danger" @click="writeOff(d.id)">
                    {{ $t("debts.write_off") }}
                  </button>
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <p v-else class="empty">{{ $t("common.none") }}</p>
  </AppShell>
</template>

<script setup lang="ts">
const { t } = useI18n();
const { request } = useApi();
const rows = ref<any[]>([]);
const customers = ref<any[]>([]);
const detail = ref<any>(null);
const q = ref("");
const showForm = ref(false);
const saving = ref(false);
const notice = ref("");
const formError = ref("");
const debtForm = ref<any>({ customer: null, principal: "", issue_date: "", due_date: "", notes: "" });
const payForm = ref<any>({ amount: "", paid_on: new Date().toISOString().slice(0, 10), method: "cash", notes: "" });
const planForm = ref<any>({ start_date: new Date().toISOString().slice(0, 10), installments_count: 3, notes: "" });

async function load() {
  const suffix = q.value ? `?search=${encodeURIComponent(q.value)}` : "";
  rows.value = await request("/debts/" + suffix);
  customers.value = await request("/customers/");
}
async function openDetail(id: number) {
  detail.value = detail.value?.id === id ? null : await request(`/debts/${id}/`);
}
async function saveDebt() {
  saving.value = true; formError.value = "";
  try {
    await request("/debts/", { method: "POST", body: JSON.stringify(debtForm.value) });
    notice.value = t("debts.added");
    showForm.value = false;
    debtForm.value = { customer: null, principal: "", issue_date: "", due_date: "", notes: "" };
    await load();
    setTimeout(() => (notice.value = ""), 4000);
  } catch (e: any) { formError.value = e?.message || "error"; }
  finally { saving.value = false; }
}
async function savePayment(id: number) {
  saving.value = true; formError.value = "";
  try {
    await request("/payments/", { method: "POST", body: JSON.stringify({ ...payForm.value, debt: id }) });
    notice.value = t("debts.payment_added");
    payForm.value = { amount: "", paid_on: new Date().toISOString().slice(0, 10), method: "cash", notes: "" };
    detail.value = await request(`/debts/${id}/`);
    await load();
    setTimeout(() => (notice.value = ""), 4000);
  } catch (e: any) { formError.value = e?.message || "error"; }
  finally { saving.value = false; }
}
async function savePlan(id: number) {
  saving.value = true; formError.value = "";
  try {
    await request(`/debts/${id}/plan/`, { method: "POST", body: JSON.stringify(planForm.value) });
    notice.value = t("debts.plan_created");
    detail.value = await request(`/debts/${id}/`);
    await load();
    setTimeout(() => (notice.value = ""), 4000);
  } catch (e: any) { formError.value = e?.message || "error"; }
  finally { saving.value = false; }
}
async function writeOff(id: number) {
  if (!confirm(t("debts.confirm_write_off"))) return;
  saving.value = true; formError.value = "";
  try {
    await request(`/debts/${id}/write_off/`, { method: "POST" });
    notice.value = t("debts.written_off");
    detail.value = await request(`/debts/${id}/`);
    await load();
    setTimeout(() => (notice.value = ""), 4000);
  } catch (e: any) { formError.value = e?.message || "error"; }
  finally { saving.value = false; }
}
onMounted(load);
</script>
