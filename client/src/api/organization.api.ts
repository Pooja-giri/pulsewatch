import api from "./client";
import type {
  Organization,
  OrganizationMember,
  OrganizationRole,
} from "../types";

export const getOrganizationApi = async (): Promise<Organization> => {
  const response = await api.get("/organization");

  return response.data.data;
};

export const getMembersApi = async (): Promise<OrganizationMember[]> => {
  const response = await api.get("/organization/members");

  return response.data.data;
};

export const addMemberApi = async (
  email: string,
  role: Exclude<OrganizationRole, "OWNER">
) => {
  const response = await api.post("/organization/members", {
    email,
    role,
  });

  return response.data.data;
};

export const updateMemberRoleApi = async (
  userId: string,
  role: Exclude<OrganizationRole, "OWNER">
) => {
  const response = await api.patch(
    `/organization/members/${userId}/role`,
    {
      role,
    }
  );

  return response.data.data;
};

export const removeMemberApi = async (userId: string) => {
  const response = await api.delete(
    `/organization/members/${userId}`
  );

  return response.data;
};