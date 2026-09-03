import {
  Activity,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Server,
  Users,
  type LucideIcon,
} from "lucide-react";

import { useEffect, useState } from "react";

import { getOrganizationApi } from "../api/organization.api";
import { getEnvironmentsApi } from "../api/environment.api";

import type {
  Environment,
  Organization,
} from "../types";

function StatCard({
  title,
  value,
  icon: Icon,
  description,
}: {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Icon size={20} />
        </div>

        <ArrowUpRight
          size={17}
          className="text-slate-300"
        />
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {title}
      </p>

      <p className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const [organization, setOrganization] =
    useState<Organization | null>(null);

  const [environments, setEnvironments] =
    useState<Environment[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [org, envs] = await Promise.all([
          getOrganizationApi(),
          getEnvironmentsApi(),
        ]);

        setOrganization(org);
        setEnvironments(envs);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const activeEnvironments =
    environments.filter((env) => env.isActive).length;

  const monitorCount =
    environments.reduce(
      (total, env) =>
        total + (env._count?.monitors || 0),
      0
    );

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-xl bg-white border border-slate-200"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Overview
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Good evening, welcome back.
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Here's what's happening across{" "}
          {organization?.name}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total monitors"
          value={monitorCount}
          icon={Activity}
          description="Configured API monitors"
        />

        <StatCard
          title="Active environments"
          value={activeEnvironments}
          icon={Server}
          description={`of ${environments.length} environments`}
        />

        <StatCard
          title="Team members"
          value={organization?._count?.members || 0}
          icon={Users}
          description="Workspace members"
        />

        <StatCard
          title="Open incidents"
          value={organization?._count?.incidents || 0}
          icon={CheckCircle2}
          description="Requires attention"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-semibold text-slate-900">
                Environments
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Your monitoring environments
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {environments.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <Building2
                  size={28}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 text-sm font-medium text-slate-700">
                  No environments yet
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Create your first environment to get
                  started.
                </p>
              </div>
            ) : (
              environments.map((environment) => (
                <div
                  key={environment.id}
                  className="flex items-center justify-between px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                      <Server
                        size={17}
                        className="text-slate-500"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {environment.name}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        {environment.baseUrl ||
                          environment.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-500">
                      {environment._count?.monitors || 0}{" "}
                      monitors
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        environment.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {environment.isActive
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Monitoring health
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Current platform status
          </p>

          <div className="mt-8 flex flex-col items-center justify-center">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[14px] border-emerald-100">
              <div className="text-center">
                <p className="text-3xl font-bold text-slate-900">
                  100%
                </p>

                <p className="text-xs text-slate-400">
                  available
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-emerald-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              All systems operational
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-slate-50 p-4 text-xs leading-5 text-slate-500">
            Monitoring analytics will become available
            when monitors and checks are configured.
          </div>
        </div>
      </div>
    </div>
  );
}