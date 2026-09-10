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
        <p className="text-sm font-semibold tracking-wide text-[#06B6D4]">
          Workspace
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#F8FAFC]">
          Settings
        </h1>

        <p className="mt-2 text-sm text-[#94A3B8]">
          Manage your PulseWatch workspace information.
        </p>
      </div>

      <div className="max-w-3xl space-y-5">
        <div className="rounded-xl border border-[#263449] bg-[#172033]">
          <div className="flex items-center gap-3 border-b border-[#263449] px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6366F1]/15 text-[#818CF8]">
              <Building2 size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-[#F8FAFC]">
                Organization
              </h2>

              <p className="text-xs text-[#94A3B8]">
                Workspace information
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#94A3B8]">
                Name
              </p>

              <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                {organization?.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#94A3B8]">
                Slug
              </p>

              <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                {organization?.slug}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#94A3B8]">
                Your role
              </p>

              <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                {role}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#263449] bg-[#172033]">
          <div className="flex items-center gap-3 border-b border-[#263449] px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#4ADE80]">
              <ShieldCheck size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-[#F8FAFC]">
                Security
              </h2>

              <p className="text-xs text-[#94A3B8]">
                Authentication and access
              </p>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between rounded-lg border border-[#263449] bg-[#111827] p-4">
              <div>
                <p className="text-sm font-medium text-[#F8FAFC]">
                  JWT authentication
                </p>

                <p className="mt-1 text-xs text-[#94A3B8]">
                  Your session is protected using a
                  signed access token.
                </p>
              </div>

              <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/15 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
                Enabled
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}