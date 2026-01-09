<template>
  <section class="page glass-card">
    <div class="page-header">
      <div class="page-title-block">
        <h1>我的订单</h1>
        <p>这里展示示例订单列表，可对接真实后端 API</p>
      </div>
    </div>

    <div class="orders">
      <div
        v-for="order in orders"
        :key="order.id"
        class="order-card"
      >
        <div class="order-head">
          <div>
            <div class="id">订单号：{{ order.id }}</div>
            <div class="time text-muted">{{ order.time }}</div>
          </div>
          <div class="status">
            {{ order.status }}
          </div>
        </div>
        <div class="order-body">
          <div
            v-for="item in order.items"
            :key="item.name"
            class="row"
          >
            <div class="name">
              {{ item.name }}
              <span class="text-muted">x{{ item.qty }}</span>
            </div>
            <div>¥{{ item.amount }}</div>
          </div>
        </div>
        <div class="order-foot">
          <div>实付金额：¥{{ order.total }}</div>
          <button class="btn-outline btn-xs">
            查看详情
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const orders = [
  {
    id: 'SHC202501010001',
    time: '2025-01-01 10:21',
    status: '已完成',
    total: 1298,
    items: [
      { name: 'SHC Pro 无线降噪耳机', qty: 1, amount: 899 },
      { name: '智能恒温保温杯', qty: 1, amount: 399 }
    ]
  },
  {
    id: 'SHC202501051203',
    time: '2025-01-05 19:46',
    status: '配送中',
    total: 1899,
    items: [{ name: '27 英寸 4K 高色域显示器', qty: 1, amount: 1899 }]
  }
];
</script>

<style scoped lang="scss">
.page {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.orders {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-card {
  border-radius: 14px;
  padding: 10px 12px;
  background: radial-gradient(circle at top left, rgba(148, 163, 184, 0.2), rgba(15, 23, 42, 0.96));
  border: 1px solid rgba(148, 163, 184, 0.5);
  font-size: 13px;
}

.order-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.id {
  font-weight: 500;
}

.status {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(22, 163, 74, 0.15);
  color: #bbf7d0;
  font-size: 12px;
}

.order-body {
  margin-top: 8px;
}

.row {
  display: flex;
  justify-content: space-between;
}

.name {
  max-width: 280px;
}

.order-foot {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-xs {
  padding: 4px 10px;
  font-size: 11px;
}
</style>

