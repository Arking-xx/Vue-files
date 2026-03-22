<script setup lang="ts">
import { ref } from "vue";
const name = ref("Riri");
</script>

<template>
  <main>
    <h1>Hello, {{ name }}</h1>
    <p>I'm about to learn<a href="">Vue.js</a>!</p>
  </main>
</template>

<style scoped>
main h1,
p {
  font-family: sans-serif;
  margin: 0;
}

h1 {
  text-align: center;
}
a {
  padding-left: 5px;
  color: green;
}
</style>
