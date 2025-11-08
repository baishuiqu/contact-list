<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="container">
    <nav style="margin: 20px 0;">
      <!-- 给导航链接添加样式类 -->
      <RouterLink to="/" class="router-link-custom" style="margin-right: 15px;">联系人列表</RouterLink>
    </nav>
    <RouterView />
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
</style>