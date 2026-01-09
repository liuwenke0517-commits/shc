<template>
  <section class="page glass-card">
    <div class="page-header">
      <div class="page-title-block">
        <h1>登录 / 注册</h1>
        <p>使用邮箱快速体验商城完整功能（示例，本地模拟登录）</p>
      </div>
    </div>

    <div class="auth-card">
      <div class="left">
        <h2>欢迎来到 SHC</h2>
        <p class="text-muted small">
          当前为本地示例，不接入真实后端。只需输入邮箱即可快速完成登录。
        </p>
        <form class="form" @submit.prevent="submit">
          <label>
            邮箱
            <input v-model="email" class="input-field" placeholder="you@example.com" />
          </label>
          <label>
            昵称（可选）
            <input v-model="name" class="input-field" placeholder="用于在站内展示的名称" />
          </label>
          <button class="btn-primary submit-btn" type="submit">
            立即进入
          </button>
          <p v-if="error" class="small text-danger">
            {{ error }}
          </p>
        </form>
      </div>
      <div class="right">
        <div class="tip-card">
          <div class="title">登录后你可以</div>
          <ul>
            <li>将心仪商品加入购物车并结算</li>
            <li>查看示例订单与个人信息</li>
            <li>体验完整的商城前端流程</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/store/user';

const email = ref('');
const name = ref('');
const error = ref('');

const router = useRouter();
const userStore = useUserStore();

function submit() {
  if (!email.value.includes('@')) {
    error.value = '请输入合法的邮箱地址。';
    return;
  }
  error.value = '';
  userStore.login({ email: email.value, name: name.value });
  router.push('/profile');
}
</script>

<style scoped lang="scss">
.page {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.auth-card {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1.1fr);
  gap: 20px;
  padding: 18px 16px 16px;
  border-radius: 18px;
  background: radial-gradient(circle at top left, rgba(37, 99, 235, 0.25), rgba(15, 23, 42, 0.98));
  border: 1px solid rgba(148, 163, 184, 0.6);
}

.left h2 {
  margin: 0 0 6px;
  font-size: 18px;
}

.small {
  font-size: 12px;
}

.form {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.submit-btn {
  margin-top: 4px;
}

.right {
  display: flex;
  align-items: stretch;
}

.tip-card {
  border-radius: 14px;
  padding: 12px 14px;
  background: radial-gradient(circle at top left, rgba(15, 118, 110, 0.35), rgba(15, 23, 42, 0.96));
  border: 1px solid rgba(45, 212, 191, 0.8);
  font-size: 13px;
}

.tip-card .title {
  font-weight: 600;
  margin-bottom: 6px;
}

ul {
  padding-left: 18px;
  margin: 0;
}

@media (max-width: 960px) {
  .auth-card {
    grid-template-columns: 1fr;
  }
}
</style>

