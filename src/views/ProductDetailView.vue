<template>
  <section class="page glass-card" v-if="product">
    <div class="detail-layout">
      <div class="media">
        <img :src="product.cover" :alt="product.name" />
      </div>
      <div class="content">
        <div class="badge badge-soft mb-8">
          {{ product.category }}
        </div>
        <h1>{{ product.name }}</h1>
        <p class="desc">
          {{ product.desc }}
        </p>
        <div class="price-block">
          <div>
            <div class="price">¥{{ product.price }}</div>
            <div v-if="product.originalPrice" class="price-original">
              ¥{{ product.originalPrice }}
            </div>
          </div>
          <div class="save" v-if="product.originalPrice">
            预计为你节省 ¥{{ product.originalPrice - product.price }}
          </div>
        </div>

        <div class="actions">
          <div class="qty">
            <span>数量</span>
            <input v-model.number="quantity" type="number" min="1" />
          </div>
          <button class="btn-primary" @click="addToCart">
            加入购物车
          </button>
          <button class="btn-outline" @click="goCheckout">
            立即购买
          </button>
        </div>
      </div>
    </div>
  </section>
  <section v-else class="page glass-card">
    <p>未找到该商品。</p>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { mockProducts } from '@/mocks/products';
import { useCartStore } from '@/store/cart';

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();

const id = computed(() => route.params.id);
const product = computed(() => mockProducts.find((p) => p.id === id.value));

const quantity = ref(1);

function addToCart() {
  if (!product.value) return;
  cartStore.addItem(product.value, quantity.value || 1);
}

function goCheckout() {
  addToCart();
  router.push('/checkout');
}
</script>

<style scoped lang="scss">
.page {
  padding: 18px;
}

.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.3fr);
  gap: 22px;
}

.media img {
  width: 100%;
  border-radius: 18px;
  object-fit: cover;
}

.content h1 {
  margin: 0 0 8px;
  font-size: 22px;
}

.desc {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
}

.price-block {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.save {
  font-size: 12px;
  color: #bbf7d0;
}

.actions {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.qty {
  display: flex;
  align-items: center;
  gap: 6px;
}

.qty input {
  width: 70px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.7);
  padding: 6px 10px;
  background: rgba(15, 23, 42, 0.9);
  color: var(--text-main);
}

@media (max-width: 960px) {
  .detail-layout {
    grid-template-columns: 1fr;
  }
}
</style>

