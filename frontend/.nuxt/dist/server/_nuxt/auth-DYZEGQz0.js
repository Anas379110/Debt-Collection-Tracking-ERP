import { l as defineStore } from "../server.mjs";
const useAuthStore = defineStore("auth", {
  state: () => ({
    access: "",
    refresh: "",
    loaded: false
  }),
  getters: {
    isAuthenticated: (s) => Boolean(s.access)
  },
  actions: {
    load() {
      if (this.loaded) return;
      this.loaded = true;
    },
    setTokens(access, refresh) {
      this.access = access;
      this.refresh = refresh;
    },
    clear() {
      this.access = "";
      this.refresh = "";
    }
  }
});
export {
  useAuthStore as u
};
//# sourceMappingURL=auth-DYZEGQz0.js.map
