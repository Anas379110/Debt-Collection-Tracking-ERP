<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("customers.title") }}</h2>
      <button class="btn" @click="showForm = !showForm">{{ $t("customers.add") }}</button>
    </div>
    <div v-if="notice" class="flash ok">{{ notice }}</div>
    <form v-if="showForm" class="stack card" @submit.prevent="save">
      <div class="field"><label>{{ $t("common.name") }}</label><input v-model="form.name" required /></div>
      <div class="field"><label>{{ $t("common.phone") }}</label><input v-model="form.phone" /></div>
      <div class="field"><label>{{ $t("common.email") }}</label><input v-model="form.email" type="email" /></div>
      <div class="field"><label>{{ $t("common.address") }}</label><input v-model="form.address" /></div>
      <div class="field">
        <label>{{ $t("customers.agent") }}</label>
        <select v-model="form.agent">
          <option :value="null">—</option>
          <option v-for="a in agents" :key="a.id" :value="a.id">{{ a.name }}</option>
        </select>
      </div>
      <button class="btn" type="submit" :disabled="saving">{{ $t("common.save") }}</button>
    </form>
    <div class="table-wrap" v-if="rows.length">
      <table>
        <thead>
          <tr><th>{{ $t("common.name") }}</th><th>{{ $t("common.phone") }}</th><th>{{ $t("common.email") }}</th><th>{{ $t("customers.agent") }}</th><th>{{ $t("customers.open_debt") }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="c in rows" :key="c.id">
            <td>{{ c.name }}</td><td>{{ c.phone }}</td><td>{{ c.email }}</td>
            <td>{{ c.agent_name || "—" }}</td><td>{{ c.open_debt }}</td>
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
const agents = ref<any[]>([]);
const showForm = ref(false);
const saving = ref(false);
const notice = ref("");
const form = ref<any>({ name: "", phone: "", email: "", address: "", agent: null });

async function load() {
  rows.value = await request("/customers/");
  agents.value = await request("/agents/");
}
async function save() {
  saving.value = true;
  try {
    await request("/customers/", { method: "POST", body: JSON.stringify(form.value) });
    notice.value = t("customers.added");
    form.value = { name: "", phone: "", email: "", address: "", agent: null };
    showForm.value = false;
    await load();
  } finally { saving.value = false; }
}
onMounted(load);
</script>
