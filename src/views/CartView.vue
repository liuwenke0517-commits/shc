<template>
  <section class="page glass-card">
    <div class="page-header">
      <div class="page-title-block">
        <h1>购物车</h1>
        <p>
          共 {{ itemCount }} 件商品，小计
          <span class="price">¥{{ totalAmount }}</span>
        </p>
      </div>
      <div class="page-actions">
        <button v-if="itemCount" class="btn-outline" @click="clearCart">
          清空购物车
        </button>
        <button v-if="itemCount" class="btn-primary" @click="goCheckout">
          去结算
        </button>
      </div>
    </div>

    <div v-if="!itemCount" class="empty">
      <p>购物车还是空的，去挑几件喜欢的吧～</p>
      <RouterLink to="/products" class="btn-primary">
        逛逛商品
      </RouterLink>
    </div>

    <div v-else class="list">
      <div
        v-for="item in items"
        :key="item.id"
        class="cart-item"
      >
        <img :src="item.cover" :alt="item.name" />
        <div class="info">
          <div class="name">{{ item.name }}</div>
          <div class="meta">单价 ¥{{ item.price }}</div>
          <div class="controls">
            <span>数量：</span>
            <input
              v-model.number="localQty[item.id]"
              type="number"
              min="1"
              @change="onChangeQty(item.id)"
            />
            <button class="btn-outline btn-xs" @click="remove(item.id)">移除</button>
          </div>
        </div>
        <div class="sum">¥{{ item.price * item.quantity }}</div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, watchEffect } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useCartStore } from '@/store/cart';

const cartStore = useCartStore();
const router = useRouter();

const items = computed(() => cartStore.items);
const itemCount = computed(() => cartStore.itemCount);
const totalAmount = computed(() => cartStore.totalAmount);

const localQty = reactive({});

watchEffect(() => {
  items.value.forEach((it) => {
    localQty[it.id] = it.quantity;
  });
});

function onChangeQty(id) {
  const v = Number(localQty[id]) || 1;
  cartStore.updateQuantity(id, v);
}

function remove(id) {
  cartStore.removeItem(id);
}

function clearCart() {
  cartStore.clear();
}

function goCheckout() {
  router.push('/checkout');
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
  padding: 32px 0;
  text-align: center;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cart-item {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr) 80px;
  gap: 14px;
  align-items: center;
  padding: 10px 12px;
  border-radius: 14px;
  background: radial-gradient(circle at top left, rgba(15, 23, 42, 0.7), rgba(2, 6, 23, 0.95));
  border: 1px solid rgba(30, 64, 175, 0.6);
}

.cart-item img {
  width: 100%;
  border-radius: 10px;
}

.info .name {
  font-size: 14px;
}

.info .meta {
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.controls {
  margin-top: 8px;
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 12px;
}

.controls input {
  width: 70px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.7);
  padding: 5px 8px;
  background: rgba(15, 23, 42, 0.9);
  color: var(--text-main);
}

.btn-xs {
  padding: 4px 10px;
  font-size: 11px;
}

.sum {
  text-align: right;
  font-weight: 600;
}

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 80px minmax(0, 1fr);
    grid-template-rows: auto auto;
  }

  .sum {
    grid-column: 2 / -1;
  }
}
</style>

