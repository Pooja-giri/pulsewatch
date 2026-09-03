import {
  Activity,
  Bell,
  Building2,
  ChevronDown,
  LayoutDashboard,
  Monitor,
  Settings,
  Users,
  X,
} from "lucide-react";

import {
  NavLink,
} from "react-router-dom";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const navigation = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Monitors",
    path: "/monitors",
    icon: Monitor,
    disabled: true,
  },
  {
    label: "Alerts",
    path: "/alerts",
    icon: Bell,
    disabled: true,
  },
  {
    label: "Environments",
    path: "/environments",
    icon: Building2,
  },
  {
    label: "Team",
    path: "/team",
    icon: Users,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const { organization } = useAuth();

  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <button
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-20 rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm lg:hidden"
      >
        <Activity size={20} />
      </button>

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Activity size={19} />
            </div>

            <span className="font-bold text-slate-900">
              PulseWatch
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="truncate text-sm font-semibold text-slate-900">
              {organization?.name}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {organization?.slug}
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Workspace active
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navigation.map((item) => {
            const Icon = item.icon;

            if (item.disabled) {
              return (
                <div
                  key={item.label}
                  className="flex cursor-not-allowed items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-300"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.label}
                  </div>

                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">
                    Soon
                  </span>
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              PW
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                PulseWatch
              </p>

              <p className="truncate text-xs text-slate-500">
                API Monitoring
              </p>
            </div>

            <ChevronDown
              size={16}
              className="ml-auto text-slate-400"
            />
          </div>
        </div>
      </aside>
    </>
  );
}