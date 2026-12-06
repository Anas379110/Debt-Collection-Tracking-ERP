<template>
  <AppShell>
    <div class="page-head"><h2>{{ $t("dashboard.title") }}</h2></div>
    <div v-if="d" class="stat-grid">
      <div class="stat"><div class="num">{{ d.outstanding_total }}</div><div class="lbl">{{ $t("dashboard.outstanding_total") }}</div></div>
      <div class="stat"><div class="num">{{ d.outstanding_overdue }}</div><div class="lbl">{{ $t("dashboard.outstanding_overdue") }}</div></div>
      <div class="stat"><div class="num">{{ d.collected_this_month }}</div><div class="lbl">{{ $t("dashboard.collected_this_month") }}</div></div>
      <div class="stat"><div class="num">{{ d.open_debts }}</div><div class="lbl">{{ $t("dashboard.open_debts") }}</div></div>
      <div class="stat"><div class="num">{{ d.overdue_debts }}</div><div class="lbl">{{ $t("dashboard.overdue_debts") }}</div></div>
      <div class="stat"><div class="num">{{ d.due_this_week }}</div><div class="lbl">{{ $t("dashboard.due_this_week") }}</div></div>
      <div class="stat"><div class="num">{{ d.active_plans }}</div><div class="lbl">{{ $t("dashboard.active_plans") }}</div></div>
      <div class="stat"><div class="num">{{ d.broken_plans }}</div><div class="lbl">{{ $t("dashboard.broken_plans") }}</div></div>
      <div class="stat"><div class="num">{{ d.open_alerts }}</div><div class="lbl">{{ $t("dashboard.open_alerts") }}</div></div>
      <div class="stat"><div class="num">{{ d.customers }}</div><div class="lbl">{{ $t("dashboard.customers") }}</div></div>
      <div class="stat"><div class="num">{{ d.agents }}</div><div class="lbl">{{ $t("dashboard.agents") }}</div></div>
    </div>
    <p v-else class="empty">{{ $t("common.loading") }}</p>
  </AppShell>
</template>

<script setup lang="ts">
const { request } = useApi();
const d = ref<any>(null);
onMounted(async () => { d.value = await request("/dashboard/"); });
</script>
