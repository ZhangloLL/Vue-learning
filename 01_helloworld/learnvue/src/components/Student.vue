<template>
    <div class="students">
        <!-- v-model双向绑定 -->
        姓：<input type="text" name="" id="" v-model="firstName">
        <br>名：<input type="text" name="" id="" v-model="lastName">
        <br>全名：<span>{{ firstName }}-{{ lastName }}</span>
    </div>
</template>

<script setup lang="ts">
    import {ref} from 'vue'

    let firstName = ref("zhang")
    let lastName = ref("san")
</script>

<style>
</style>