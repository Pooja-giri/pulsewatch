import {
  Building2,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const {
    organization,
    role,
  } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Workspace
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your PulseWatch workspace information.
        </p>
      </div>

      <div className="max-w-3xl space-y-5">
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Building2 size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Organization
              </h2>

              <p className="text-xs text-slate-500">
                Workspace information
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Name
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900">
                {organization?.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Slug
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900">
                {organization?.slug}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Your role
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900">
                {role}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Security
              </h2>

              <p className="text-xs text-slate-500">
                Authentication and access
              </p>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  JWT authentication
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Your session is protected using a
                  signed access token.
                </p>
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Enabled
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}