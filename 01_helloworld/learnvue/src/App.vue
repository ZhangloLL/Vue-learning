<template>
  <div class="app-container">
    <h1>Vue3响应式教学</h1>
    <Person />
    <hr>
    <Student></Student>
  </div>
</template>

<script setup>
  import Person from './components/Person.vue'
  import Student from './components/Student.vue';
</script>

<style scoped>
  .app-container{
    font-family: sans-serif;
    padding: 20px;
    text-align: center;
  }
</style>
