<script setup lang="ts">
import { ref } from "vue";

const year = ref("2026");
</script>

<template>
  <footer>
    <p>&copy; {{ year }}</p>
  </footer>
</template>

<style scoped>
footer p {
  text-align: center;
  font-family: sans-serif;
}
</style>
