import { createRouter, createWebHistory } from 'vue-router';

const HomeView = () => import('@/views/HomeView.vue');
const ProductListView = () => import('@/views/ProductListView.vue');
const ProductDetailView = () => import('@/views/ProductDetailView.vue');
const CartView = () => import('@/views/CartView.vue');
const CheckoutView = () => import('@/views/CheckoutView.vue');
const ProfileView = () => import('@/views/ProfileView.vue');
const OrdersView = () => import('@/views/OrdersView.vue');
const AuthView = () => import('@/views/AuthView.vue');

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/products', name: 'products', component: ProductListView },
    { path: '/products/:id', name: 'product-detail', component: ProductDetailView, props: true },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/checkout', name: 'checkout', component: CheckoutView },
    { path: '/profile', name: 'profile', component: ProfileView },
    { path: '/orders', name: 'orders', component: OrdersView },
    { path: '/auth', name: 'auth', component: AuthView }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;

