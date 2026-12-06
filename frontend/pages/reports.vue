<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("reports.title") }}</h2>
      <button class="btn" @click="downloadCsv">{{ $t("reports.download_csv") }}</button>
    </div>
    <div class="table-wrap" v-if="rows.length">
      <table>
        <thead>
          <tr>
            <th>{{ $t("reports.customer") }}</th><th>{{ $t("reports.agent") }}</th>
            <th>{{ $t("reports.b_0_30") }}</th><th>{{ $t("reports.b_31_60") }}</th>
            <th>{{ $t("reports.b_61_90") }}</th><th>{{ $t("reports.b_90p") }}</th><th>{{ $t("common.total") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rows" :key="i">
            <td>{{ r.customer }}</td><td>{{ r.agent || "—" }}</td>
            <td>{{ r["0-30"] }}</td><td>{{ r["31-60"] }}</td>
            <td>{{ r["61-90"] }}</td><td>{{ r["90+"] }}</td><td>{{ r.total }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="empty">{{ $t("common.none") }}</p>
  </AppShell>
</template>

<script setup lang="ts">
const { request, download } = useApi();
const rows = ref<any[]>([]);
function downloadCsv() { download("/reports/aging.csv", "debt-aging.csv"); }
onMounted(async () => { rows.value = await request("/reports/aging/"); });
</script>
