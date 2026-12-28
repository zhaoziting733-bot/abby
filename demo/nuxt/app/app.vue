<script setup lang="ts">
const events = useState<string[]>("events");
</script>
<template>
  <div>
    <nav>
      <NuxtLink to="/">Offer page</NuxtLink> |
      <NuxtLink to="/away">Away page</NuxtLink>
    </nav>
    <NuxtPage keepalive />
    <p>Events: {{ events.join(" / ") || "none" }}</p>
  </div>
</template>
