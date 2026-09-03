export type OrganizationRole =
  | "OWNER"
  | "ADMIN"
  | "ENGINEER"
  | "VIEWER";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string | null;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  _count?: {
    members: number;
    monitors: number;
    environments: number;
    incidents: number;
  };
}

export interface AuthResponse {
  token: string;
  user: User;
  organization: Organization;
  role: OrganizationRole;
}

export interface OrganizationMember {
  id: string;
  role: OrganizationRole;
  user: User;
  createdAt: string;
  updatedAt: string;
}

export interface Environment {
  id: string;
  name: string;
  slug: string;
  baseUrl?: string | null;
  description?: string | null;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    monitors: number;
  };
}

export interface CreateEnvironmentPayload {
  name: string;
  slug?: string;
  baseUrl?: string;
  description?: string;
}

export interface UpdateEnvironmentPayload {
  name?: string;
  slug?: string;
  baseUrl?: string;
  description?: string;
  isActive?: boolean;
}