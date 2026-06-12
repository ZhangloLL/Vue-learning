<script setup>
// 这里写 JavaScript 逻辑，比如定义一个变量
const message = 'Hello World!'
</script>

<template>
  <!-- 这里写 HTML 模板 -->
  <div class="hello-container">
    <h1>{{ message }}</h1>
  </div>
</template>

<style scoped>
/* 这里写 CSS 样式 */
.hello-container {
  text-align: center;
  margin-top: 100px;
  color: #42b983; /* Vue 官方标志性的绿色 */
  font-family: Arial, sans-serif;
}
</style>