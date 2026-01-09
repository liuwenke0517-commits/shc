import { defineStore } from 'pinia';

const STORAGE_KEY = 'shc_cart';

function loadInitialCart() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Failed to load cart from storage', e);
    return [];
  }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadInitialCart()
  }),
  getters: {
    itemCount(state) {
      return state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    totalAmount(state) {
      return state.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    }
  },
  actions: {
    persist() {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    },
    addItem(product, quantity = 1) {
      const existing = this.items.find((it) => it.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          cover: product.cover,
          price: product.price,
          quantity
        });
      }
      this.persist();
    },
    updateQuantity(id, quantity) {
      const item = this.items.find((it) => it.id === id);
      if (!item) return;
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeItem(id);
      } else {
        this.persist();
      }
    },
    removeItem(id) {
      this.items = this.items.filter((it) => it.id !== id);
      this.persist();
    },
    clear() {
      this.items = [];
      this.persist();
    }
  }
});

