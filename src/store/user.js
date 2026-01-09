import { defineStore } from 'pinia';

const STORAGE_KEY = 'shc_user';

function loadInitialUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('Failed to load user from storage', e);
    return null;
  }
}

export const useUserStore = defineStore('user', {
  state: () => ({
    profile: loadInitialUser()
  }),
  getters: {
    isLoggedIn(state) {
      return !!state.profile;
    }
  },
  actions: {
    persist() {
      if (typeof window === 'undefined') return;
      if (this.profile) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.profile));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    },
    login({ email, name }) {
      this.profile = {
        id: 'u-' + Date.now(),
        name: name || email.split('@')[0],
        email
      };
      this.persist();
    },
    logout() {
      this.profile = null;
      this.persist();
    }
  }
});

