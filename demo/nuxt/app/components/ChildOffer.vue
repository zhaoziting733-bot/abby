<script setup lang="ts">
import { abby } from "~/abby";
import { probe } from "~/probe";
const { variant, onAct } = abby.useAbby("banner");
const child = useState<string>("child", () => "absent");
if (import.meta.client) probe.act = onAct;
watchEffect(() => {
  child.value = variant.value ?? "pending";
});
onScopeDispose(() => {
  probe.act = undefined;
  child.value = "absent";
});
</script>
<template>
  <button @click="onAct">Child {{ variant }}</button>
</template>
