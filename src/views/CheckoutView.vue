<template>
  <section class="page glass-card">
    <div class="page-header">
      <div class="page-title-block">
        <h1>订单结算</h1>
        <p>确认收货信息和支付方式，完成本次购买</p>
      </div>
    </div>

    <div class="layout-two-col">
      <div class="left">
        <div class="block">
          <h2>收货信息</h2>
          <div class="form">
            <label>
              收货人
              <input v-model="form.name" class="input-field" placeholder="姓名" />
            </label>
            <label>
              手机号
              <input v-model="form.phone" class="input-field" placeholder="用于接收物流通知" />
            </label>
            <label>
              收货地址
              <input v-model="form.address" class="input-field" placeholder="省市区 + 详细地址" />
            </label>
          </div>
        </div>

        <div class="block">
          <h2>支付方式</h2>
          <div class="pay-list">
            <button
              v-for="p in pays"
              :key="p.value"
              class="chip"
              :class="{ 'is-active': form.payMethod === p.value }"
              @click="form.payMethod = p.value"
            >
              {{ p.label }}
            </button>
          </div>
        </div>
      </div>

      <div class="right">
        <div class="block">
          <h2>订单摘要</h2>
          <div v-if="!itemCount" class="text-muted small">
            当前购物车为空，请先选择商品。
          </div>
          <div v-else class="summary">
            <div
              v-for="item in items"
              :key="item.id"
              class="summary-row"
            >
              <div class="name">
                {{ item.name }}
                <span class="text-muted">x{{ item.quantity }}</span>
              </div>
              <div>¥{{ item.price * item.quantity }}</div>
            </div>
            <div class="summary-row total">
              <div>商品金额</div>
              <div>¥{{ totalAmount }}</div>
            </div>
            <div class="summary-row">
              <div>运费</div>
              <div>¥0</div>
            </div>
            <div class="summary-row final">
              <div>应付总额</div>
              <div>¥{{ totalAmount }}</div>
            </div>
          </div>
          <button
            class="btn-primary submit"
            :disabled="!canSubmit"
            @click="placeOrder"
          >
            提交订单
          </button>
          <p v-if="message" class="small text-muted">
            {{ message }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '@/store/cart';

const cartStore = useCartStore();
const router = useRouter();

const items = computed(() => cartStore.items);
const itemCount = computed(() => cartStore.itemCount);
const totalAmount = computed(() => cartStore.totalAmount);

const form = reactive({
  name: '',
  phone: '',
  address: '',
  payMethod: 'alipay'
});

const pays = [
  { value: 'alipay', label: '支付宝' },
  { value: 'wechat', label: '微信支付' },
  { value: 'card', label: '银行卡' }
];

const message = ref('');

const canSubmit = computed(() => {
  return (
    itemCount.value > 0 &&
    form.name.trim() &&
    form.phone.trim() &&
    form.address.trim()
  );
});

function placeOrder() {
  if (!canSubmit.value) {
    message.value = '请完善收货信息后再提交订单。';
    return;
  }
  cartStore.clear();
  message.value = '订单已生成（示例），你可以在“我的订单”中查看。';
  router.push('/orders');
}
</script>

<style scoped lang="scss">
.page {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.block {
  padding: 12px 0;
  border-bottom: 1px solid rgba(148, 163, 184, 0.3);
}

.block:last-child {
  border-bottom: none;
}

.block h2 {
  margin: 0 0 8px;
  font-size: 16px;
}

.form {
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

.pay-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.summary {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
}

.summary-row.total {
  margin-top: 4px;
}

.summary-row.final {
  margin-top: 4px;
  font-weight: 600;
}

.name {
  max-width: 260px;
}

.small {
  font-size: 12px;
}

.submit {
  margin-top: 12px;
  width: 100%;
}
</style>

