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
        <p className="text-sm font-medium text-indigo-600">
          Configuration
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Environments
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Organize your API monitoring by environment.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Plus size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Add environment
              </h2>

              <p className="text-xs text-slate-500">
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

        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">
              Your environments
            </h2>

            <p className="mt-1 text-xs text-slate-500">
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
                  className="h-16 animate-pulse rounded-lg bg-slate-100"
                />
              ))}
            </div>
          ) : environments.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <Server
                size={30}
                className="mx-auto text-slate-300"
              />

              <p className="mt-3 text-sm font-semibold text-slate-700">
                No environments
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Create one using the form.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {environments.map((environment) => (
                <div
                  key={environment.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                      <Server
                        size={18}
                        className="text-slate-500"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {environment.name}
                        </p>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            environment.isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {environment.isActive
                            ? "ACTIVE"
                            : "INACTIVE"}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs text-slate-400">
                        {environment.baseUrl ||
                          environment.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-xs text-slate-500 sm:block">
                      {environment._count?.monitors ||
                        0}{" "}
                      monitors
                    </span>

                    <button
                      onClick={() =>
                        removeEnvironment(environment)
                      }
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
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