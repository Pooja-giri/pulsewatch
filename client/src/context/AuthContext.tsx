import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  loginApi,
  meApi,
  registerApi,
} from "../api/auth.api";

import type {
  AuthResponse,
  Organization,
  OrganizationRole,
  User,
} from "../types";

interface AuthContextValue {
  user: User | null;
  organization: Organization | null;
  role: OrganizationRole | null;
  loading: boolean;

  login: (
    email: string,
    password: string
  ) => Promise<void>;

  register: (
    name: string,
    email: string,
    password: string,
    organizationName: string
  ) => Promise<void>;

  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] =
    useState<Organization | null>(null);

  const [role, setRole] =
    useState<OrganizationRole | null>(null);

  const [loading, setLoading] = useState(() => {
    return !!localStorage.getItem("pulsewatch_token");
  });

  const saveAuth = (data: AuthResponse) => {
    localStorage.setItem("pulsewatch_token", data.token);
    localStorage.setItem(
      "pulsewatch_user",
      JSON.stringify(data.user)
    );
    localStorage.setItem(
      "pulsewatch_organization",
      JSON.stringify(data.organization)
    );
    localStorage.setItem("pulsewatch_role", data.role);

    setUser(data.user);
    setOrganization(data.organization);
    setRole(data.role);
  };

  useEffect(() => {
    const token = localStorage.getItem("pulsewatch_token");

    if (!token) {
      return;
    }

    let isMounted = true;

    meApi()
      .then((data) => {
        if (isMounted) {
          setUser(data.user);
          setOrganization(data.organization);
          setRole(data.role);
        }
      })
      .catch(() => {
        if (isMounted) {
          localStorage.clear();
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (
    email: string,
    password: string
  ) => {
    const data = await loginApi({
      email,
      password,
    });

    saveAuth(data);
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    organizationName: string
  ) => {
    const data = await registerApi({
      name,
      email,
      password,
      organizationName,
    });

    saveAuth(data);
  };

  const logout = () => {
    localStorage.removeItem("pulsewatch_token");
    localStorage.removeItem("pulsewatch_user");
    localStorage.removeItem("pulsewatch_organization");
    localStorage.removeItem("pulsewatch_role");

    setUser(null);
    setOrganization(null);
    setRole(null);

    window.location.replace("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        role,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}