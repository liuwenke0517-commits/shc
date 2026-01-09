<template>
  <article class="product-card glass-card">
    <div class="thumb">
      <img :src="product.cover" :alt="product.name" loading="lazy" />
      <span v-if="product.tag" class="badge badge-accent tag">{{ product.tag }}</span>
    </div>
    <div class="body">
      <h3 class="title" @click="goDetail">
        {{ product.name }}
      </h3>
      <p class="desc">
        {{ product.desc }}
      </p>
      <div class="meta">
        <span class="category">{{ product.category }}</span>
      </div>
      <div class="footer">
        <div class="prices">
          <span class="price">￥{{ product.price }}</span>
          <span v-if="product.originalPrice" class="price-original">￥{{ product.originalPrice }}</span>
        </div>
        <button class="btn-primary btn-sm" @click="addToCart">
          加入购物车
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useCartStore } from '@/store/cart';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const router = useRouter();
const cartStore = useCartStore();

function addToCart() {
  cartStore.addItem(props.product, 1);
}

function goDetail() {
  router.push({ name: 'product-detail', params: { id: props.product.id } });
}
</script>

<style scoped lang="scss">
.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.thumb {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.tag {
  position: absolute;
  left: 12px;
  top: 12px;
}

.body {
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.title {
  margin: 0;
  font-size: 15px;
  cursor: pointer;
}

.desc {
  margin: 0;
  font-size: 12px;
  color: var(--text-muted);
  height: 32px;
  overflow: hidden;
}

.meta {
  font-size: 11px;
  color: var(--text-muted);
}

.footer {
  margin-top: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.prices {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
  box-shadow: 0 8px 18px rgba(34, 197, 94, 0.55);
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.product-card:hover img {
  transform: scale(1.05);
}
</style>

