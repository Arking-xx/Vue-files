<script setup lang="ts">
import { ref } from "vue";

const href = ref<string | undefined>("https://scrimba.com");
</script>

<template>
  <footer>
    Created by
    <a v-bind:href="href">
      <span>Professor Pickle</span>
    </a>
    &copy; 2026
  </footer>
</template>

<style scoped>
footer {
  position: fixed;
  margin: 0 auto;
  bottom: 0;
  text-align: center;
  color: #ccd6d9;
  padding-bottom: 20px;
}

span {
  font-family: cursive;
}
</style>
