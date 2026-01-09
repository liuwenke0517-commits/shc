<template>
  <section class="home">
    <div class="layout-two-col">
      <div class="hero glass-card">
        <div class="hero-left">
          <div class="badge badge-soft">
            <span>新用户专享</span>
            <span>¥20 优惠券包</span>
          </div>
          <h1>发现下一个让你心动的好物</h1>
          <p>
            从数码科技到生活方式，在 SHC 你可以一站式选购精心甄选的品质商品。享受顺滑的购物体验与极具设计感的界面。
          </p>
          <div class="hero-actions">
            <RouterLink to="/products" class="btn-primary">
              立即逛逛
            </RouterLink>
            <button class="btn-outline" @click="scrollToHot">
              查看热门推荐
            </button>
          </div>
          <div class="hero-metrics">
            <div>
              <div class="num">50k+</div>
              <div class="label">月度活跃用户</div>
            </div>
            <div>
              <div class="num">98%</div>
              <div class="label">好评率</div>
            </div>
            <div>
              <div class="num">24h</div>
              <div class="label">极速发货</div>
            </div>
          </div>
        </div>
        <div class="hero-right">
          <div class="hero-card hero-card-main">
            <div class="hero-tag">今日主推</div>
            <div class="hero-main-title">SHC Pro 无线降噪耳机</div>
            <div class="hero-main-sub">限时立减 ¥300 · 支持 24 分期免息</div>
            <div class="hero-main-price">
              <span class="price">¥899</span>
              <span class="price-original">¥1199</span>
            </div>
            <button class="btn-primary btn-hero" @click="goEarphone">
              加入购物车
            </button>
          </div>
          <div class="hero-card hero-card-mini">
            <div>正在热卖</div>
            <div class="mini-number">2,184</div>
            <div class="mini-sub">人在浏览你感兴趣的商品</div>
          </div>
        </div>
      </div>

      <div class="home-side glass-card">
        <div class="side-header">
          <div>
            <h2>快捷入口</h2>
            <p>快速跳转到常用功能</p>
          </div>
        </div>
        <div class="quick-links">
          <RouterLink to="/products" class="quick-item">
            <span class="icon">🛍️</span>
            <div>
              <div class="title">全部商品</div>
              <div class="sub">按品类筛选、搜索</div>
            </div>
          </RouterLink>
          <RouterLink to="/cart" class="quick-item">
            <span class="icon">🧺</span>
            <div>
              <div class="title">购物车</div>
              <div class="sub">查看已加入商品</div>
            </div>
          </RouterLink>
          <RouterLink to="/orders" class="quick-item">
            <span class="icon">📦</span>
            <div>
              <div class="title">我的订单</div>
              <div class="sub">追踪物流与售后</div>
            </div>
          </RouterLink>
          <RouterLink to="/profile" class="quick-item">
            <span class="icon">👤</span>
            <div>
              <div class="title">个人中心</div>
              <div class="sub">管理地址与账号</div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <section ref="hotSection" class="home-hot glass-card">
      <div class="page-header">
        <div class="page-title-block">
          <h1>热门推荐</h1>
          <p>根据近期购买与浏览数据智能生成，为你推荐更适合的好物</p>
        </div>
        <div class="page-actions">
          <button class="chip is-active">全部</button>
          <button class="chip">数码科技</button>
          <button class="chip">生活方式</button>
        </div>
      </div>
      <div class="grid-products">
        <ProductCard
          v-for="item in products"
          :key="item.id"
          :product="item"
        />
      </div>
    </section>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { mockProducts } from '@/mocks/products';
import { useCartStore } from '@/store/cart';
import ProductCard from '@/components/product/ProductCard.vue';

const hotSection = ref(null);
const products = mockProducts;
const cartStore = useCartStore();

function scrollToHot() {
  if (hotSection.value) {
    hotSection.value.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function goEarphone() {
  const target = products.find((p) => p.id === 'p-101');
  if (target) {
    cartStore.addItem(target, 1);
  }
}
</script>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.hero {
  padding: 20px 22px;
  display: grid;
  grid-template-columns: 1.5fr 1.1fr;
  gap: 18px;
}

.hero-left h1 {
  margin: 12px 0 8px;
  font-size: 28px;
}

.hero-left p {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
}

.hero-actions {
  margin-top: 16px;
  display: flex;
  gap: 10px;
}

.hero-metrics {
  margin-top: 18px;
  display: flex;
  gap: 22px;
  font-size: 12px;
}

.hero-metrics .num {
  font-size: 18px;
  font-weight: 600;
}

.hero-metrics .label {
  color: var(--text-muted);
}

.hero-right {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.hero-card {
  border-radius: 16px;
  padding: 14px 16px;
  background: radial-gradient(circle at top left, rgba(15, 23, 42, 0.1), rgba(0, 0, 0, 0.8));
  border: 1px solid rgba(148, 163, 184, 0.35);
}

.hero-card-main .hero-tag {
  font-size: 12px;
  color: #bfdbfe;
  margin-bottom: 6px;
}

.hero-main-title {
  font-size: 17px;
  font-weight: 600;
}

.hero-main-sub {
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.hero-main-price {
  margin-top: 10px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.btn-hero {
  margin-top: 12px;
  width: 100%;
}

.hero-card-mini {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
}

.hero-card-mini .mini-number {
  font-size: 20px;
  font-weight: 600;
}

.hero-card-mini .mini-sub {
  color: var(--text-muted);
}

.home-side {
  padding: 16px;
}

.home-side h2 {
  margin: 0;
  font-size: 18px;
}

.home-side p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--text-muted);
}

.quick-links {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.quick-item {
  border-radius: 14px;
  padding: 10px 12px;
  background: radial-gradient(circle at top left, rgba(148, 163, 184, 0.2), rgba(15, 23, 42, 0.95));
  border: 1px solid rgba(148, 163, 184, 0.35);
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 12px;
}

.quick-item .icon {
  font-size: 18px;
}

.quick-item .title {
  font-weight: 500;
}

.quick-item .sub {
  color: var(--text-muted);
}

.home-hot {
  padding: 16px 18px 18px;
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>

