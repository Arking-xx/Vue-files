<script setup lang="ts">
import src from "@/assets/tabby-cat.avif";
</script>

<template>
  <main>
    <section>
      <p>First, solve the problem. Then, write the code.</p>
      <span>John Johnson</span>
      <img :src alt="" />
    </section>
    <button>Another!</button>
  </main>
</template>

<style scoped>
main {
  background: #ccd6d9;
  max-width: 90%;
  border-radius: 0 15px 0 15px;
  padding: 35px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

main section {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 25px;
}
main p {
  font-weight: bold;
  font-style: italic;
  font-size: 2rem;
}

main p::after {
  content: '""';
}

main span {
  align-self: end;
  color: #406473;
}

main span::before {
  content: "- ";
}
</style>
