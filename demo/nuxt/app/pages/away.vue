<script setup lang="ts">
import { abby } from "~/abby";
import { probe } from "~/probe";
const cached = computed(() => probe.read?.() ?? "pending");
const child = useState<string>("child", () => "absent");
const client = abby.useAbbyClient();
const message = ref("unchanged");
function change() {
  client.updateLocalVariant("banner", "B");
  client.updateRemoteConfig("amount", 99);
  message.value = "B selected";
}
</script>
<template>
  <main>
    <h1>Away</h1>
    <p>Hidden offer {{ cached }}</p>
    <button @click="change">Switch to B</button>
    <p>{{ message }}</p>
    <p>Hidden child {{ child }}</p>
    <button @click="probe.act?.()">Invoke hidden child</button>
  </main>
</template>
