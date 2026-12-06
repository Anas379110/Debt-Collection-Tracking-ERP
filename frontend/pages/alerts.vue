<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("alerts.title") }}</h2>
      <button class="btn" @click="generate" :disabled="busy">{{ $t("alerts.generate") }}</button>
    </div>
    <div v-if="notice" class="flash ok">{{ notice }}</div>
    <div class="table-wrap" v-if="rows.length">
      <table>
        <thead>
          <tr><th>{{ $t("alerts.message") }}</th><th>{{ $t("debts.reference") }}</th><th>{{ $t("alerts.due_date") }}</th><th>{{ $t("common.status") }}</th><th></th></tr>
        </thead>
        <tbody>
          <tr v-for="a in rows" :key="a.id">
            <td>{{ a.message }}</td>
            <td>{{ a.debt_reference || "—" }}</td>
            <td>{{ a.due_date || "—" }}</td>
            <td>{{ $t("status." + a.status) }}</td>
            <td>
              <button v-if="a.status === 'open'" class="btn ghost" @click="dismiss(a.id)">{{ $t("alerts.dismiss") }}</button>
            </td>
          </tr>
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
const busy = ref(false);
const notice = ref("");

async function load() { rows.value = await request("/alerts/?ordering=-created_at"); }
async function dismiss(id: number) {
  await request(`/alerts/${id}/dismiss/`, { method: "POST" });
  notice.value = t("alerts.dismissed");
  await load();
  setTimeout(() => (notice.value = ""), 4000);
}
async function generate() {
  busy.value = true;
  try {
    await request("/alerts/generate/", { method: "POST" });
    notice.value = t("alerts.generated");
    await load();
    setTimeout(() => (notice.value = ""), 4000);
  } finally { busy.value = false; }
}
onMounted(load);
</script>
