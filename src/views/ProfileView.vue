<template>
  <section class="page glass-card">
    <div class="page-header">
      <div class="page-title-block">
        <h1>个人中心</h1>
        <p v-if="isLoggedIn">欢迎回来，{{ profile?.name }}</p>
        <p v-else>登录后可管理个人信息、收货地址与订单</p>
      </div>
      <div class="page-actions">
        <RouterLink v-if="!isLoggedIn" class="btn-primary" to="/auth">
          去登录 / 注册
        </RouterLink>
        <button v-else class="btn-outline" @click="logout">
          退出登录
        </button>
      </div>
    </div>

    <div v-if="!isLoggedIn" class="empty">
      <p>当前为未登录状态。</p>
      <RouterLink class="btn-primary" to="/auth"> 立即登录 </RouterLink>
    </div>

    <div v-else class="content">
      <div class="card">
        <h2>账号信息</h2>
        <p>昵称：{{ profile.name }}</p>
        <p>邮箱：{{ profile.email }}</p>
      </div>
      <div class="card">
        <h2>常用功能</h2>
        <ul>
          <li>
            <RouterLink to="/orders">查看历史订单</RouterLink>
          </li>
          <li>管理收货地址（示例页面，未接真实后端）</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useUserStore } from '@/store/user';

const userStore = useUserStore();

const profile = computed(() => userStore.profile);
const isLoggedIn = computed(() => userStore.isLoggedIn);

function logout() {
  userStore.logout();
}
</script>

<style scoped lang="scss">
.page {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.empty {
  padding: 30px 0;
  text-align: center;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
}

.content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 14px;
}

.card {
  padding: 12px 14px;
  border-radius: 14px;
  background: radial-gradient(circle at top left, rgba(148, 163, 184, 0.18), rgba(15, 23, 42, 0.98));
  border: 1px solid rgba(148, 163, 184, 0.5);
  font-size: 13px;
}

.card h2 {
  margin: 0 0 8px;
  font-size: 16px;
}

ul {
  padding-left: 18px;
  margin: 4px 0 0;
}
</style>

