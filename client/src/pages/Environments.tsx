import {
  Plus,
  Server,
  Trash2,
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  createEnvironmentApi,
  deleteEnvironmentApi,
  getEnvironmentsApi,
} from "../api/environment.api";

import type { Environment } from "../types";

import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function Environments() {
  const [environments, setEnvironments] =
    useState<Environment[]>([]);

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const [name, setName] = useState("");
  const [baseUrl, setBaseUrl] = useState("");

  const [error, setError] = useState("");

  const loadEnvironments = async (showLoading = false) => {
    if (showLoading) {
      setLoading(true);
    }

    try {
      const data = await getEnvironmentsApi();

      setEnvironments(data);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to load environments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    getEnvironmentsApi()
      .then((data) => {
        if (isMounted) {
          setEnvironments(data);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          const axiosErr = err as { response?: { data?: { message?: string } } };
          setError(
            axiosErr.response?.data?.message ||
              "Unable to load environments."
          );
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

  const createEnvironment = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Environment name is required.");
      return;
    }

    try {
      setCreating(true);
      setError("");

      await createEnvironmentApi({
        name,
        baseUrl,
      });

      setName("");
      setBaseUrl("");

      await loadEnvironments(true);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to create environment."
      );
    } finally {
      setCreating(false);
    }
  };

  const removeEnvironment = async (
    environment: Environment
  ) => {
    const confirmed = window.confirm(
      `Delete "${environment.name}"?`
    );

    if (!confirmed) return;

    try {
      await deleteEnvironmentApi(environment.id);

      await loadEnvironments(true);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to delete environment."
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold tracking-wide text-[#06B6D4]">
          Configuration
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#F8FAFC]">
          Environments
        </h1>

        <p className="mt-2 text-sm text-[#94A3B8]">
          Organize your API monitoring by environment.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#F87171]">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-[#263449] bg-[#172033] p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6366F1]/15 text-[#818CF8]">
              <Plus size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-[#F8FAFC]">
                Add environment
              </h2>

              <p className="text-xs text-[#94A3B8]">
                Create a new API environment
              </p>
            </div>
          </div>

          <form
            onSubmit={createEnvironment}
            className="space-y-4"
          >
            <Input
              label="Name"
              placeholder="Production"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <Input
              label="Base URL"
              placeholder="https://api.example.com"
              value={baseUrl}
              onChange={(e) =>
                setBaseUrl(e.target.value)
              }
            />

            <Button
              type="submit"
              loading={creating}
              className="w-full"
            >
              Create environment
            </Button>
          </form>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-[#263449] bg-[#172033]">
          <div className="border-b border-[#263449] px-5 py-4">
            <h2 className="font-semibold text-[#F8FAFC]">
              Your environments
            </h2>

            <p className="mt-1 text-xs text-[#94A3B8]">
              {environments.length} environment
              {environments.length === 1
                ? ""
                : "s"}
            </p>
          </div>

          {loading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-lg border border-[#263449] bg-[#111827]"
                />
              ))}
            </div>
          ) : environments.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <Server
                size={30}
                className="mx-auto text-[#94A3B8]/40"
              />

              <p className="mt-3 text-sm font-semibold text-[#F8FAFC]">
                No environments
              </p>

              <p className="mt-1 text-xs text-[#94A3B8]">
                Create one using the form.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#263449]">
              {environments.map((environment) => (
                <div
                  key={environment.id}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-[#111827]/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#111827] text-[#06B6D4]">
                      <Server
                        size={18}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-semibold text-[#F8FAFC]">
                          {environment.name}
                        </p>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                            environment.isActive
                              ? "bg-[#22C55E]/15 text-[#4ADE80] border-[#22C55E]/30"
                              : "bg-[#111827] text-[#94A3B8] border-[#263449]"
                          }`}
                        >
                          {environment.isActive
                            ? "ACTIVE"
                            : "INACTIVE"}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs text-[#94A3B8]">
                        {environment.baseUrl ||
                          environment.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-xs text-[#94A3B8] sm:block">
                      {environment._count?.monitors ||
                        0}{" "}
                      monitors
                    </span>

                    <button
                      onClick={() =>
                        removeEnvironment(environment)
                      }
                      className="rounded-lg p-2 text-[#94A3B8] hover:bg-[#EF4444]/15 hover:text-[#EF4444] transition"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}