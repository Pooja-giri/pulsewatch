import {
  Activity,
  Bell,
  BookOpen,
  Building2,
  ChevronDown,
  Globe,
  LayoutDashboard,
  LogOut,
  Monitor,
  Server,
  Settings,
  Shield,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Modal from "../ui/Modal";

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
  const { user, organization, role, logout } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [platformMenuOpen, setPlatformMenuOpen] = useState(false);
  const [healthModalOpen, setHealthModalOpen] = useState(false);
  const [docsModalOpen, setDocsModalOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  // Close popup menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setPlatformMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {open && (
        <button
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-20 rounded-lg border border-[#263449] bg-[#172033] p-2 text-[#F8FAFC] shadow-sm lg:hidden"
      >
        <Activity size={20} />
      </button>

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[#263449] bg-[#111827] transition-transform lg:translate-x-0 ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#263449] px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6366F1] text-white shadow-sm shadow-[#6366F1]/30">
              <Activity size={19} />
            </div>

            <span className="font-bold text-[#F8FAFC] tracking-tight">
              PulseWatch
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="text-[#94A3B8] hover:text-[#F8FAFC] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Workspace Card */}
        <div className="border-b border-[#263449] p-4">
          <NavLink
            to="/settings"
            onClick={() => setOpen(false)}
            className="block rounded-xl border border-[#263449] bg-[#172033] p-3 transition hover:border-[#6366F1]/50 hover:bg-[#1b253b] group"
          >
            <div className="flex items-center justify-between">
              <p className="truncate text-sm font-semibold text-[#F8FAFC] group-hover:text-[#06B6D4] transition">
                {organization?.name}
              </p>
              <ChevronDown size={14} className="text-[#94A3B8]/60 group-hover:text-[#06B6D4] transition -rotate-90" />
            </div>

            <p className="mt-1 text-xs text-[#94A3B8]">
              {organization?.slug}
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-[#22C55E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] shadow-xs shadow-[#22C55E]" />
              Workspace active
            </div>
          </NavLink>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 space-y-1 p-3">
          {navigation.map((item) => {
            const Icon = item.icon;

            if (item.disabled) {
              return (
                <div
                  key={item.label}
                  className="flex cursor-not-allowed items-center justify-between rounded-lg px-3 py-2.5 text-sm text-[#94A3B8]/40"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.label}
                  </div>

                  <span className="rounded border border-[#263449] bg-[#172033] px-1.5 py-0.5 text-[10px] text-[#94A3B8]/60">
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
                      ? "border border-[#6366F1]/30 bg-[#6366F1]/15 text-[#818CF8]"
                      : "text-[#94A3B8] hover:bg-[#172033] hover:text-[#F8FAFC]"
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Interactive Bottom Platform Widget & Popover Menu */}
        <div className="relative border-t border-[#263449] p-3" ref={menuRef}>
          {platformMenuOpen && (
            <div className="absolute bottom-full left-3 right-3 mb-2 rounded-xl border border-[#263449] bg-[#172033] shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-150">
              {/* Platform Info Header */}
              <div className="border-b border-[#263449] bg-[#111827] p-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6366F1] text-xs font-bold text-white shadow-xs">
                      PW
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#F8FAFC]">PulseWatch SaaS</p>
                      <p className="text-[10px] text-[#94A3B8]">v1.2.0 • Developer Cloud</p>
                    </div>
                  </div>

                  <span className="flex items-center gap-1 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/15 px-2 py-0.5 text-[10px] font-semibold text-[#4ADE80]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Live
                  </span>
                </div>
              </div>

              {/* Menu Links */}
              <div className="p-1.5 space-y-0.5 text-xs">
                <button
                  onClick={() => {
                    setPlatformMenuOpen(false);
                    setOpen(false);
                    navigate("/settings");
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[#F8FAFC] hover:bg-[#111827] hover:text-[#06B6D4] transition"
                >
                  <Settings size={14} className="text-[#94A3B8]" />
                  <span>Workspace Settings</span>
                </button>

                <button
                  onClick={() => {
                    setPlatformMenuOpen(false);
                    setOpen(false);
                    navigate("/environments");
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[#F8FAFC] hover:bg-[#111827] hover:text-[#06B6D4] transition"
                >
                  <Server size={14} className="text-[#94A3B8]" />
                  <span>API Environments</span>
                </button>

                <button
                  onClick={() => {
                    setPlatformMenuOpen(false);
                    setOpen(false);
                    navigate("/team");
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[#F8FAFC] hover:bg-[#111827] hover:text-[#06B6D4] transition"
                >
                  <Users size={14} className="text-[#94A3B8]" />
                  <span>Team & Access</span>
                </button>

                <button
                  onClick={() => {
                    setPlatformMenuOpen(false);
                    setHealthModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[#F8FAFC] hover:bg-[#111827] hover:text-[#22C55E] transition"
                >
                  <Activity size={14} className="text-[#22C55E]" />
                  <span>Platform Probe Health</span>
                </button>

                <button
                  onClick={() => {
                    setPlatformMenuOpen(false);
                    setDocsModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[#F8FAFC] hover:bg-[#111827] hover:text-[#06B6D4] transition"
                >
                  <BookOpen size={14} className="text-[#94A3B8]" />
                  <span>Developer Docs</span>
                </button>
              </div>

              {/* User Session and Sign Out */}
              <div className="border-t border-[#263449] bg-[#111827]/60 p-2">
                <div className="px-2 py-1 flex items-center justify-between text-[11px]">
                  <span className="truncate text-[#94A3B8]">{user?.name}</span>
                  <span className="rounded bg-[#6366F1]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#818CF8]">
                    {role}
                  </span>
                </div>

                <button
                  onClick={() => {
                    setPlatformMenuOpen(false);
                    logout();
                    navigate("/login");
                  }}
                  className="mt-1 flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444]/15 transition"
                >
                  <LogOut size={13} />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}

          {/* Trigger Button */}
          <button
            type="button"
            onClick={() => setPlatformMenuOpen(!platformMenuOpen)}
            className={`flex w-full items-center gap-3 rounded-xl p-2 transition group ${
              platformMenuOpen
                ? "bg-[#172033] border border-[#6366F1]/50 shadow-md"
                : "hover:bg-[#172033] border border-transparent"
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#6366F1]/30 bg-[#6366F1]/20 text-sm font-bold text-[#818CF8] group-hover:border-[#6366F1] transition">
              PW
            </div>

            <div className="min-w-0 text-left">
              <p className="truncate text-xs font-semibold text-[#F8FAFC] group-hover:text-[#06B6D4] transition">
                PulseWatch
              </p>

              <p className="truncate text-[11px] text-[#94A3B8]">
                API Monitoring
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`ml-auto text-[#94A3B8] group-hover:text-[#F8FAFC] transition-transform duration-200 ${
                platformMenuOpen ? "rotate-180 text-[#06B6D4]" : ""
              }`}
            />
          </button>
        </div>
      </aside>

      {/* Platform Probe Health Modal */}
      <Modal
        isOpen={healthModalOpen}
        onClose={() => setHealthModalOpen(false)}
        title="PulseWatch Platform Health"
        description="Global edge verification cluster and uptime SLA status."
        maxWidth="md"
        footer={
          <button
            onClick={() => setHealthModalOpen(false)}
            className="rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition"
          >
            Close
          </button>
        }
      >
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 p-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="font-bold text-[#F8FAFC]">All Probes Operational</span>
            </div>
            <span className="font-semibold text-[#22C55E]">100% SLA</span>
          </div>

          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3 space-y-2 text-[#94A3B8]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#F8FAFC]">
                <Globe size={13} className="text-[#06B6D4]" /> US East Node
              </span>
              <span className="text-[#22C55E]">Healthy • 24ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#F8FAFC]">
                <Globe size={13} className="text-[#06B6D4]" /> EU Central Node
              </span>
              <span className="text-[#22C55E]">Healthy • 42ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#F8FAFC]">
                <Globe size={13} className="text-[#06B6D4]" /> AP South Node
              </span>
              <span className="text-[#22C55E]">Healthy • 18ms</span>
            </div>
          </div>
        </div>
      </Modal>

      {/* Developer Docs Modal */}
      <Modal
        isOpen={docsModalOpen}
        onClose={() => setDocsModalOpen(false)}
        title="Developer Documentation & SDKs"
        description="Quick guide to configure endpoints and team permissions."
        maxWidth="md"
        footer={
          <button
            onClick={() => setDocsModalOpen(false)}
            className="rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition"
          >
            Done
          </button>
        }
      >
        <div className="space-y-3 text-xs text-[#94A3B8]">
          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3">
            <div className="flex items-center gap-2 font-semibold text-[#F8FAFC] mb-1">
              <Sparkles size={15} className="text-[#06B6D4]" />
              <span>Monitoring APIs</span>
            </div>
            <p>
              Set up HTTP probes to track uptime, HTTP status assertions, latency thresholds, and SSL certificate expirations.
            </p>
          </div>

          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3">
            <div className="flex items-center gap-2 font-semibold text-[#F8FAFC] mb-1">
              <Shield size={15} className="text-[#22C55E]" />
              <span>Role Permissions</span>
            </div>
            <p>
              Owners & Admins can manage environments and team members. Engineers and Viewers can inspect telemetry.
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}