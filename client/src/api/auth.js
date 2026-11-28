import { request } from "./client.js";

export const registerUser = (body) =>
  request("/auth/register", { method: "POST", body });

export const loginUser = (body) =>
  request("/auth/login", { method: "POST", body });

export const getMe = (token) => request("/auth/me", { token });