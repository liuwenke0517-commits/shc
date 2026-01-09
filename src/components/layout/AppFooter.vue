<template>
  <footer class="footer">
    <div class="footer-inner glass-card">
      <div class="footer-left">
        <div class="logo">SHC</div>
        <div>
          <div class="footer-title">SHC 在线商城</div>
          <div class="footer-sub">为你精选数码科技、潮流服饰与生活好物</div>
        </div>
      </div>

      <div class="footer-right">
        <span class="footer-link">帮助中心</span>
        <span class="footer-link">售后服务</span>
        <span class="footer-link">隐私政策</span>
      </div>
    </div>
  </footer>
</template>

<script setup></script>

<style scoped lang="scss">
.footer {
  padding: 0 16px 18px;
}

.footer-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: radial-gradient(circle at top left, #f97316, #db2777);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fefce8;
}

.footer-title {
  font-weight: 600;
  color: #e5e7eb;
}

.footer-sub {
  margin-top: 2px;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.footer-link {
  cursor: pointer;
}

@media (max-width: 768px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

