<template>
  <div class="person-card">
    <h2>使用 ref 定义基本类型</h2>
    <p>姓名：{{ name }}</p>
    <p>年龄：{{ age }}</p>
    <button @click="changeByRef">修改(ref)</button>

    <hr />

    <h2>使用 reactive 定义对象</h2>
    <p>姓名：{{ person.name }}</p>
    <p>年龄：{{ person.age }}</p>
    <button @click="changeByReactive">修改(reactive)</button>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// 1. 使用 ref 定义基本类型数据
// 特点：在 JS 逻辑中修改数据时，必须加 `.value`；在模板中直接使用，无需 `.value`
const name = ref('张三')
const age = ref(18)

const changeByRef = () => {
  name.value = '李四'
  age.value += 1
}

// 2. 使用 reactive 定义对象类型数据
// 特点：直接修改对象内部的属性即可，不需要 `.value`
const person = reactive({
  name: '王五',
  age: 20
})

const changeByReactive = () => {
  person.name = '赵六'
  person.age += 1
}
</script>

<style scoped>
.person-card {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  max-width: 400px;
  margin: 0 auto;
}
button {
  margin: 5px;
  padding: 5px 10px;
  cursor: pointer;
}
hr {
  border: 0;
  border-top: 1px dashed #ccc;
  margin: 15px 0;
}
</style>