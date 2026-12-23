import { create } from "zustand";

const getStoredAuth = () => {
  const storage = localStorage.getItem("accessToken")
    ? localStorage
    : sessionStorage;

  const token = storage.getItem("accessToken");
  const user = storage.getItem("user");

  return {
    token,
    user: user ? JSON.parse(user) : null,
    isAuthenticated: Boolean(token),
  };
};

const useAuthStore = create((set) => ({
  ...getStoredAuth(),

  setAuth: (token, user, rememberMe) => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("user");

    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("accessToken", token);
    storage.setItem("user", JSON.stringify(user));

    set({
      token,
      user,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("user");

    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
  },
}));

export default useAuthStore;
