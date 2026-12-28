<script setup lang="ts">
import { abby } from "~/abby";
const { variant, onAct } = abby.useAbby("banner");
import { probe } from "~/probe";
if (import.meta.client) probe.read = () => variant.value;
const flag = abby.useFeatureFlag("offer");
const price = abby.useRemoteConfig("amount");
const visits = ref(0);
onActivated(() => visits.value++);
</script>
<template>
  <main>
    <h1>Offer</h1>
    <p>Flags {{ flag }}. Amount {{ price }}. Visits {{ visits }}.</p>
    <button @click="onAct">Choose {{ variant ?? "pending" }}</button>
    <ChildOffer v-if="variant === 'B'" />
  </main>
</template>
