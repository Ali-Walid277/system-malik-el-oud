import api from "../../../services/api";

export const loginUser = async (credentials) => {
  const { data } = await api.post("/auth/login", credentials);

  return data;
};

export const getCurrentUser = async () => {
  const { data } = await api.get("/auth/me");

  return data;
};
