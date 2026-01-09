<template>
  <header class="header">
    <div class="header-inner glass-card">
      <div class="brand" @click="goHome">
        <div class="brand-icon">
          <span>◎</span>
        </div>
        <div>
          <div class="brand-title">SHC 在线商城</div>
          <div class="brand-sub">Smart Hyper Commerce</div>
        </div>
      </div>

      <div class="header-search">
        <input
          v-model.trim="keyword"
          class="input-field"
          type="text"
          placeholder="搜索商品，如「耳机」「显示器」「运动鞋」"
          @keyup.enter="doSearch"
        />
      </div>

      <nav class="header-actions">
        <RouterLink class="nav-link" to="/products"> 全部商品 </RouterLink>

        <RouterLink class="nav-link" to="/orders"> 订单 </RouterLink>

        <RouterLink class="nav-link" to="/profile">
          <span class="avatar">
            <span v-if="isLoggedIn">{{ initials }}</span>
            <span v-else>登录</span>
          </span>
        </RouterLink>

        <RouterLink class="cart-pill" to="/cart">
          <span class="cart-icon">🛒</span>
          <span class="cart-text">购物车</span>
          <span v-if="itemCount" class="cart-badge">{{ itemCount }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useCartStore } from '@/store/cart';
import { useUserStore } from '@/store/user';

const router = useRouter();
const cartStore = useCartStore();
const userStore = useUserStore();

const keyword = ref('');

const itemCount = computed(() => cartStore.itemCount);
const isLoggedIn = computed(() => userStore.isLoggedIn);
const initials = computed(() => {
  if (!userStore.profile) return '';
  return userStore.profile.name?.slice(0, 1)?.toUpperCase() ?? '';
});

function goHome() {
  router.push('/');
}

function doSearch() {
  router.push({ name: 'products', query: { q: keyword.value || undefined } });
}
</script>

<style scoped lang="scss">
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  padding: 12px 16px 4px;
}

.header-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 10px 18px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.brand-icon {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.8), rgba(15, 23, 42, 0.95));
  box-shadow: 0 0 18px rgba(59, 130, 246, 0.85);
  font-size: 18px;
}

.brand-title {
  font-weight: 600;
  font-size: 15px;
}

.brand-sub {
  font-size: 11px;
  color: var(--text-muted);
}

.header-search {
  flex: 1;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-link {
  font-size: 13px;
  color: var(--text-muted);
  padding: 6px 10px;
  border-radius: 999px;
  transition:
    color 0.12s ease,
    background 0.12s ease;
}

.nav-link.router-link-active {
  color: #e5e7eb;
  background: rgba(15, 23, 42, 0.9);
}

.avatar {
  min-width: 32px;
  height: 32px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  background: radial-gradient(circle at top left, rgba(248, 250, 252, 0.14), rgba(15, 23, 42, 0.95));
  border: 1px solid rgba(148, 163, 184, 0.6);
  font-size: 13px;
}

.cart-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 999px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #ecfdf5;
  font-size: 13px;
  font-weight: 600;
}

.cart-icon {
  font-size: 16px;
}

.cart-badge {
  min-width: 18px;
  height: 18px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.95);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
}

@media (max-width: 768px) {
  .header-inner {
    padding-inline: 12px;
    gap: 10px;
  }

  .brand-sub {
    display: none;
  }

  .header-actions {
    gap: 8px;
  }

  .header-search {
    display: none;
  }
}
</style>

