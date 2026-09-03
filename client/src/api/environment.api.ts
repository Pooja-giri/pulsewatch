import api from "./client";
import type {
  CreateEnvironmentPayload,
  Environment,
  UpdateEnvironmentPayload,
} from "../types";

export const getEnvironmentsApi = async (): Promise<Environment[]> => {
  const response = await api.get("/environments");

  return response.data.data;
};

export const getEnvironmentApi = async (
  id: string
): Promise<Environment> => {
  const response = await api.get(`/environments/${id}`);

  return response.data.data;
};

export const createEnvironmentApi = async (
  payload: CreateEnvironmentPayload
): Promise<Environment> => {
  const response = await api.post("/environments", payload);

  return response.data.data;
};

export const updateEnvironmentApi = async (
  id: string,
  payload: UpdateEnvironmentPayload
): Promise<Environment> => {
  const response = await api.patch(
    `/environments/${id}`,
    payload
  );

  return response.data.data;
};

export const deleteEnvironmentApi = async (id: string) => {
  const response = await api.delete(`/environments/${id}`);

  return response.data;
};