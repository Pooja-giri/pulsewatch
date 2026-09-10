import {
  Activity,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe,
  Plus,
  Server,
  Users,
  type LucideIcon,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getOrganizationApi } from "../api/organization.api";
import { getEnvironmentsApi } from "../api/environment.api";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";

import type {
  Environment,
  Organization,
} from "../types";

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  accent = "indigo",
  onClick,
}: {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description: string;
  accent?: "indigo" | "cyan" | "emerald" | "amber";
  onClick?: () => void;
}) {
  const accentStyles = {
    indigo: "bg-[#6366F1]/15 text-[#818CF8] group-hover:bg-[#6366F1]/25 group-hover:text-[#A5B4FC]",
    cyan: "bg-[#06B6D4]/15 text-[#22D3EE] group-hover:bg-[#06B6D4]/25 group-hover:text-[#67E8F9]",
    emerald: "bg-[#22C55E]/15 text-[#4ADE80] group-hover:bg-[#22C55E]/25 group-hover:text-[#86EFAC]",
    amber: "bg-[#F59E0B]/15 text-[#FBBF24] group-hover:bg-[#F59E0B]/25 group-hover:text-[#FDE68A]",
  };

  const borderHoverStyles = {
    indigo: "hover:border-[#6366F1]/50",
    cyan: "hover:border-[#06B6D4]/50",
    emerald: "hover:border-[#22C55E]/50",
    amber: "hover:border-[#F59E0B]/50",
  };

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`group cursor-pointer rounded-xl border border-[#263449] bg-[#172033] p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1b253b] hover:shadow-lg ${borderHoverStyles[accent]}`}
    >
      <div className="flex items-start justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg transition ${accentStyles[accent]}`}>
          <Icon size={20} />
        </div>

        <div className="flex items-center gap-1 text-[#94A3B8]/50 group-hover:text-[#F8FAFC] transition">
          <span className="text-[11px] font-medium opacity-0 group-hover:opacity-100 transition">View</span>
          <ArrowUpRight
            size={17}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </div>
      </div>

      <p className="mt-5 text-sm font-medium text-[#94A3B8] group-hover:text-[#F8FAFC] transition">
        {title}
      </p>

      <p className="mt-1 text-3xl font-bold text-[#F8FAFC]">
        {value}
      </p>

      <p className="mt-2 text-xs text-[#94A3B8]/70">
        {description}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [organization, setOrganization] =
    useState<Organization | null>(null);

  const [environments, setEnvironments] =
    useState<Environment[]>([]);

  const [loading, setLoading] = useState(true);

  // Interactive Modals state
  const [monitorsModalOpen, setMonitorsModalOpen] = useState(false);
  const [incidentsModalOpen, setIncidentsModalOpen] = useState(false);
  const [healthModalOpen, setHealthModalOpen] = useState(false);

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
        <div className="h-8 w-56 animate-pulse rounded bg-[#172033]" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-xl bg-[#172033] border border-[#263449]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8">
        <div>
          <p className="text-sm font-semibold tracking-wide text-[#06B6D4]">
            Overview
          </p>

          <h1 className="mt-1 text-2xl font-bold text-[#F8FAFC]">
            Good evening, welcome back.
          </h1>

          <p className="mt-2 text-sm text-[#94A3B8]">
            Here's what's happening across{" "}
            <span className="text-[#F8FAFC] font-medium">{organization?.name}</span>.
          </p>
        </div>

        {/* Interactive Clickable Stat Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total monitors"
            value={monitorCount}
            icon={Activity}
            description="Configured API monitors"
            accent="indigo"
            onClick={() => setMonitorsModalOpen(true)}
          />

          <StatCard
            title="Active environments"
            value={activeEnvironments}
            icon={Server}
            description={`of ${environments.length} environments`}
            accent="cyan"
            onClick={() => navigate("/environments")}
          />

          <StatCard
            title="Team members"
            value={organization?._count?.members || 0}
            icon={Users}
            description="Workspace members"
            accent="indigo"
            onClick={() => navigate("/team")}
          />

          <StatCard
            title="Open incidents"
            value={organization?._count?.incidents || 0}
            icon={CheckCircle2}
            description="Requires attention"
            accent="emerald"
            onClick={() => setIncidentsModalOpen(true)}
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          {/* Clickable Environments Overview Card */}
          <div className="xl:col-span-2 rounded-xl border border-[#263449] bg-[#172033] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-[#263449] px-5 py-4 bg-[#111827]/40">
              <div>
                <h2 className="font-semibold text-[#F8FAFC]">
                  Environments
                </h2>

                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Your monitoring environments
                </p>
              </div>

              <button
                onClick={() => navigate("/environments")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-[#06B6D4] hover:border-[#06B6D4]/40 hover:bg-[#06B6D4]/10 hover:text-[#22D3EE] transition"
              >
                <Plus size={14} />
                <span>Add Environment</span>
              </button>
            </div>

            <div className="divide-y divide-[#263449] flex-1">
              {environments.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <Building2
                    size={28}
                    className="mx-auto text-[#94A3B8]/40"
                  />

                  <p className="mt-3 text-sm font-medium text-[#F8FAFC]">
                    No environments yet
                  </p>

                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Create your first environment to get started.
                  </p>

                  <div className="mt-4">
                    <Button
                      variant="primary"
                      onClick={() => navigate("/environments")}
                      className="text-xs"
                    >
                      <Plus size={15} className="mr-1" />
                      Create Environment
                    </Button>
                  </div>
                </div>
              ) : (
                environments.map((environment) => (
                  <div
                    key={environment.id}
                    onClick={() => navigate("/environments")}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") navigate("/environments");
                    }}
                    className="flex cursor-pointer items-center justify-between px-5 py-4 transition hover:bg-[#111827]/70 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#111827] text-[#06B6D4] group-hover:border-[#06B6D4]/50 transition">
                        <Server
                          size={17}
                        />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#06B6D4] transition">
                          {environment.name}
                        </p>

                        <p className="mt-0.5 text-xs text-[#94A3B8]">
                          {environment.baseUrl ||
                            environment.slug}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-xs text-[#94A3B8]">
                        {environment._count?.monitors || 0}{" "}
                        monitors
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium border ${
                          environment.isActive
                            ? "bg-[#22C55E]/15 text-[#4ADE80] border-[#22C55E]/30"
                            : "bg-[#111827] text-[#94A3B8] border-[#263449]"
                        }`}
                      >
                        {environment.isActive
                          ? "Active"
                          : "Inactive"}
                      </span>

                      <ArrowUpRight size={15} className="text-[#94A3B8]/30 group-hover:text-[#06B6D4] transition" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Clickable Monitoring Health Card */}
          <div
            onClick={() => setHealthModalOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") setHealthModalOpen(true);
            }}
            className="group cursor-pointer rounded-xl border border-[#263449] bg-[#172033] p-5 transition hover:border-[#22C55E]/50 hover:bg-[#1b253b] hover:shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-[#F8FAFC] group-hover:text-[#22C55E] transition">
                    Monitoring health
                  </h2>

                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    Current platform status
                  </p>
                </div>

                <span className="flex items-center gap-1 text-xs font-medium text-[#94A3B8]/60 group-hover:text-[#22C55E] transition">
                  Details <ArrowUpRight size={14} />
                </span>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[14px] border-[#22C55E]/20 bg-[#111827] group-hover:border-[#22C55E]/40 transition">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-[#F8FAFC]">
                      100%
                    </p>

                    <p className="text-xs text-[#94A3B8]">
                      available
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm text-[#22C55E] font-medium">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-xs shadow-[#22C55E] animate-pulse" />
                  All systems operational
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-[#263449] bg-[#111827] p-3 text-center text-xs text-[#94A3B8] group-hover:text-[#F8FAFC] transition">
              Click to view detailed probe metrics & latency
            </div>
          </div>
        </div>
      </div>

      {/* Monitors Overview Modal */}
      <Modal
        isOpen={monitorsModalOpen}
        onClose={() => setMonitorsModalOpen(false)}
        title="Monitors Overview"
        description="Active probe metrics, target protocols, and monitoring configurations."
        maxWidth="lg"
        footer={
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => setMonitorsModalOpen(false)}
            >
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setMonitorsModalOpen(false);
                navigate("/environments");
              }}
            >
              Configure in Environments
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#263449] bg-[#111827] p-3 text-center">
              <p className="text-xs text-[#94A3B8]">Total Monitors</p>
              <p className="text-2xl font-bold text-[#F8FAFC] mt-1">{monitorCount}</p>
            </div>
            <div className="rounded-lg border border-[#263449] bg-[#111827] p-3 text-center">
              <p className="text-xs text-[#94A3B8]">Probe Interval</p>
              <p className="text-2xl font-bold text-[#06B6D4] mt-1">30s</p>
            </div>
            <div className="rounded-lg border border-[#263449] bg-[#111827] p-3 text-center">
              <p className="text-xs text-[#94A3B8]">Target SLA</p>
              <p className="text-2xl font-bold text-[#22C55E] mt-1">99.9%</p>
            </div>
          </div>

          <div className="rounded-lg border border-[#263449] bg-[#111827] p-4 text-xs space-y-2">
            <div className="flex items-center justify-between text-[#F8FAFC] font-semibold">
              <span className="flex items-center gap-2">
                <Globe size={15} className="text-[#06B6D4]" /> HTTP / REST APIs
              </span>
              <span className="text-[#22C55E]">Ready</span>
            </div>
            <p className="text-[#94A3B8]">
              Automated status code assertion, header validation, and payload verification.
            </p>
          </div>
        </div>
      </Modal>

      {/* Incidents & SLA Modal */}
      <Modal
        isOpen={incidentsModalOpen}
        onClose={() => setIncidentsModalOpen(false)}
        title="Incident & SLA Status"
        description="Real-time incident response log and platform availability."
        maxWidth="md"
        footer={
          <Button
            variant="primary"
            onClick={() => setIncidentsModalOpen(false)}
          >
            Acknowledge
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 p-4">
            <CheckCircle2 size={24} className="text-[#22C55E] shrink-0" />
            <div>
              <p className="text-sm font-bold text-[#F8FAFC]">Zero Active Incidents</p>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                All monitoring probes are healthy and responding within threshold parameters.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3.5 space-y-2.5 text-xs text-[#94A3B8]">
            <div className="flex items-center justify-between">
              <span>Avg Resolution Time</span>
              <span className="font-semibold text-[#F8FAFC]">&lt; 3 mins</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Automated Alerting</span>
              <span className="font-semibold text-[#22C55E]">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Health Checks in Last 24h</span>
              <span className="font-semibold text-[#F8FAFC]">1,440 checks</span>
            </div>
          </div>
        </div>
      </Modal>

      {/* Health Metrics Modal */}
      <Modal
        isOpen={healthModalOpen}
        onClose={() => setHealthModalOpen(false)}
        title="Monitoring Health & Edge Metrics"
        description="Multi-region probe status and live latency breakdown."
        maxWidth="lg"
        footer={
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => setHealthModalOpen(false)}
            >
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setHealthModalOpen(false);
                navigate("/environments");
              }}
            >
              View Environments
            </Button>
          </div>
        }
      >
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg border border-[#263449] bg-[#111827] p-3">
              <p className="text-[#94A3B8]">Global Availability</p>
              <p className="text-xl font-bold text-[#22C55E] mt-1">100.0%</p>
            </div>
            <div className="rounded-lg border border-[#263449] bg-[#111827] p-3">
              <p className="text-[#94A3B8]">Average Latency</p>
              <p className="text-xl font-bold text-[#06B6D4] mt-1">38 ms</p>
            </div>
            <div className="rounded-lg border border-[#263449] bg-[#111827] p-3">
              <p className="text-[#94A3B8]">SSL Validity</p>
              <p className="text-xl font-bold text-[#818CF8] mt-1">Valid</p>
            </div>
          </div>

          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3.5 space-y-3">
            <p className="font-semibold text-[#F8FAFC]">Edge Probes Status</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#F8FAFC]">
                  <Globe size={14} className="text-[#06B6D4]" /> US East (N. Virginia)
                </span>
                <span className="font-semibold text-[#22C55E]">Operational • 24ms</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#F8FAFC]">
                  <Globe size={14} className="text-[#06B6D4]" /> EU Central (Frankfurt)
                </span>
                <span className="font-semibold text-[#22C55E]">Operational • 42ms</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#F8FAFC]">
                  <Globe size={14} className="text-[#06B6D4]" /> AP South (Mumbai)
                </span>
                <span className="font-semibold text-[#22C55E]">Operational • 18ms</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}