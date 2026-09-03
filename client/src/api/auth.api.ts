import api from "./client";
import type { AuthResponse } from "../types";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  organizationName: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const registerApi = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  const response = await api.post("/auth/register", payload);

  return response.data.data;
};

export const loginApi = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const response = await api.post("/auth/login", payload);

  return response.data.data;
};

export const meApi = async () => {
  const response = await api.get("/auth/me");

  return response.data.data;
};