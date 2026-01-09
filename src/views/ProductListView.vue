<template>
  <section class="page glass-card">
    <div class="page-header">
      <div class="page-title-block">
        <h1>全部商品</h1>
        <p>
          精选 {{ filtered.length }} 件商品
          <span v-if="q" class="text-muted">（搜索：{{ q }}）</span>
        </p>
      </div>
      <div class="page-actions">
        <input
          v-model.trim="keyword"
          class="input-field"
          placeholder="搜索商品"
          @keyup.enter="applySearch"
        />
      </div>
    </div>

    <div class="filters">
      <button
        v-for="c in categories"
        :key="c"
        class="chip"
        :class="{ 'is-active': activeCategory === c }"
        @click="toggleCategory(c)"
      >
        {{ c === 'all' ? '全部类别' : c }}
      </button>
    </div>

    <div class="grid-products">
      <ProductCard
        v-for="item in filtered"
        :key="item.id"
        :product="item"
      />
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { mockProducts } from '@/mocks/products';
import ProductCard from '@/components/product/ProductCard.vue';

const route = useRoute();
const router = useRouter();

const keyword = ref(route.query.q || '');
const activeCategory = ref('all');

const categories = ['all', ...Array.from(new Set(mockProducts.map((p) => p.category)))];

const q = computed(() => route.query.q || '');

const filtered = computed(() => {
  let list = [...mockProducts];
  if (q.value) {
    const kw = String(q.value).toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(kw) || p.desc.toLowerCase().includes(kw));
  }
  if (activeCategory.value !== 'all') {
    list = list.filter((p) => p.category === activeCategory.value);
  }
  return list;
});

function applySearch() {
  router.replace({
    name: 'products',
    query: { ...route.query, q: keyword.value || undefined }
  });
}

function toggleCategory(c) {
  activeCategory.value = c;
}

watch(
  () => route.query.q,
  (val) => {
    keyword.value = val || '';
  }
);
</script>

<style scoped lang="scss">
.page {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>

