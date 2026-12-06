<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("agents.title") }}</h2>
      <button class="btn" @click="showForm = !showForm">{{ $t("agents.add") }}</button>
    </div>
    <div v-if="notice" class="flash ok">{{ notice }}</div>
    <form v-if="showForm" class="stack card" @submit.prevent="save">
      <div class="field"><label>{{ $t("common.name") }}</label><input v-model="form.name" required /></div>
      <div class="field"><label>{{ $t("common.phone") }}</label><input v-model="form.phone" /></div>
      <button class="btn" type="submit" :disabled="saving">{{ $t("common.save") }}</button>
    </form>
    <div class="table-wrap" v-if="rows.length">
      <table>
        <thead><tr><th>{{ $t("common.name") }}</th><th>{{ $t("common.phone") }}</th><th>{{ $t("common.status") }}</th></tr></thead>
        <tbody>
          <tr v-for="a in rows" :key="a.id">
            <td>{{ a.name }}</td><td>{{ a.phone }}</td>
            <td>{{ a.is_active ? $t("agents.active") : "—" }}</td>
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
const showForm = ref(false);
const saving = ref(false);
const notice = ref("");
const form = ref({ name: "", phone: "" });

async function load() { rows.value = await request("/agents/"); }
async function save() {
  saving.value = true;
  try {
    await request("/agents/", { method: "POST", body: JSON.stringify(form.value) });
    notice.value = t("agents.added");
    form.value = { name: "", phone: "" };
    showForm.value = false;
    await load();
  } finally { saving.value = false; }
}
onMounted(load);
</script>
