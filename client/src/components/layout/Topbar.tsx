import {
  Bell,
  BookOpen,
  Building2,
  ChevronRight,
  Command,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Server,
  Settings,
  Shield,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getEnvironmentsApi } from "../../api/environment.api";
import type { Environment } from "../../types";
import Modal from "../ui/Modal";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: "success" | "info" | "warning";
}

const initialNotifications: NotificationItem[] = [
  {
    id: "1",
    title: "All systems operational",
    message: "Global edge monitoring probes reporting normal uptime.",
    time: "10m ago",
    unread: true,
    type: "success",
  },
  {
    id: "2",
    title: "Workspace active",
    message: "PulseWatch developer observability is active.",
    time: "1h ago",
    unread: true,
    type: "info",
  },
  {
    id: "3",
    title: "Security authenticated",
    message: "Signed JWT session verified and encrypted.",
    time: "2h ago",
    unread: false,
    type: "info",
  },
];

interface SearchResultItem {
  id: string;
  title: string;
  subtitle?: string;
  category: "Navigation" | "Environments" | "Quick Actions";
  icon: typeof LayoutDashboard;
  action: () => void;
}

export default function Topbar() {
  const { user, organization, role, logout } = useAuth();
  const navigate = useNavigate();

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [environments, setEnvironments] = useState<Environment[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Notification and profile state
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [docsModalOpen, setDocsModalOpen] = useState(false);

  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Load environments for dynamic search
  useEffect(() => {
    getEnvironmentsApi()
      .then((data) => setEnvironments(data || []))
      .catch(() => {});
  }, []);

  // Global keyboard shortcut (Ctrl+K / Cmd+K)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        searchInputRef.current?.blur();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Outside click listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Compute searchable items
  const searchResults = useMemo<SearchResultItem[]>(() => {
    const q = searchQuery.toLowerCase().trim();

    const staticItems: SearchResultItem[] = [
      {
        id: "nav-overview",
        title: "Overview / Dashboard",
        subtitle: "View API monitoring metrics, SLA, and operational health",
        category: "Navigation",
        icon: LayoutDashboard,
        action: () => navigate("/dashboard"),
      },
      {
        id: "nav-environments",
        title: "Environments",
        subtitle: "Manage staging, production, and custom API endpoints",
        category: "Navigation",
        icon: Server,
        action: () => navigate("/environments"),
      },
      {
        id: "nav-team",
        title: "Team Members",
        subtitle: "Workspace collaborators, permissions, and roles",
        category: "Navigation",
        icon: Users,
        action: () => navigate("/team"),
      },
      {
        id: "nav-settings",
        title: "Settings",
        subtitle: "Organization name, slug, and authentication details",
        category: "Navigation",
        icon: Settings,
        action: () => navigate("/settings"),
      },
      {
        id: "action-add-env",
        title: "Create Environment",
        subtitle: "Add a new endpoint or API environment",
        category: "Quick Actions",
        icon: Plus,
        action: () => navigate("/environments"),
      },
      {
        id: "action-add-member",
        title: "Invite Team Member",
        subtitle: "Add an engineer or admin to this workspace",
        category: "Quick Actions",
        icon: Users,
        action: () => navigate("/team"),
      },
      {
        id: "action-docs",
        title: "Documentation & Guides",
        subtitle: "Quick start, probe metrics, and security overview",
        category: "Quick Actions",
        icon: BookOpen,
        action: () => setDocsModalOpen(true),
      },
      {
        id: "action-logout",
        title: "Sign Out",
        subtitle: "End current session and return to login page",
        category: "Quick Actions",
        icon: LogOut,
        action: () => {
          logout();
        },
      },
    ];

    const environmentItems: SearchResultItem[] = environments.map((env) => ({
      id: `env-${env.id}`,
      title: env.name,
      subtitle: env.baseUrl || env.slug || "Configured API environment",
      category: "Environments",
      icon: Server,
      action: () => navigate("/environments"),
    }));

    const allItems = [...staticItems, ...environmentItems];

    if (!q) {
      return allItems;
    }

    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery, environments, navigate, logout]);

  // Handle keyboard navigation in search
  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (!searchOpen || searchResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + searchResults.length) % searchResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = searchResults[selectedIndex];
      if (selected) {
        selected.action();
        setSearchOpen(false);
        setSearchQuery("");
      }
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#263449] bg-[#0B1120]/90 px-4 backdrop-blur sm:px-6 lg:px-8">
        {/* Working Search Bar & Command Palette */}
        <div className="ml-12 flex max-w-lg flex-1 lg:ml-0" ref={searchContainerRef}>
          <div className="relative w-full max-w-md">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <input
              ref={searchInputRef}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
                setSelectedIndex(0);
              }}
              onFocus={() => {
                setSearchOpen(true);
                getEnvironmentsApi()
                  .then((data) => setEnvironments(data || []))
                  .catch(() => {});
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search monitors, environments... (Ctrl+K)"
              className="w-full rounded-lg border border-[#263449] bg-[#172033] py-2 pl-9 pr-16 text-sm text-[#F8FAFC] outline-none placeholder:text-[#94A3B8]/60 focus:border-[#6366F1] focus:bg-[#111827] focus:ring-1 focus:ring-[#6366F1] transition"
            />

            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  className="rounded p-0.5 text-[#94A3B8] hover:text-[#F8FAFC] transition"
                >
                  <X size={14} />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-[#263449] bg-[#111827] px-1.5 py-0.5 text-[10px] font-medium text-[#94A3B8]">
                  <Command size={10} /> K
                </kbd>
              )}
            </div>

            {/* Live Search Results Dropdown */}
            {searchOpen && (
              <div className="absolute left-0 top-full mt-2 w-full min-w-[320px] sm:min-w-[440px] rounded-xl border border-[#263449] bg-[#172033] shadow-2xl z-50 overflow-hidden">
                <div className="max-h-80 overflow-y-auto divide-y divide-[#263449]/60 p-1.5">
                  {searchResults.length === 0 ? (
                    <div className="py-8 text-center text-xs text-[#94A3B8]">
                      <Search size={22} className="mx-auto text-[#94A3B8]/40 mb-2" />
                      No matches found for "<span className="text-[#F8FAFC]">{searchQuery}</span>"
                    </div>
                  ) : (
                    searchResults.map((item, index) => {
                      const Icon = item.icon;
                      const isSelected = index === selectedIndex;

                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            item.action();
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          onMouseEnter={() => setSelectedIndex(index)}
                          className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-xs transition ${
                            isSelected
                              ? "bg-[#111827] text-[#06B6D4] border border-[#263449]"
                              : "text-[#F8FAFC] hover:bg-[#111827]/70"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#263449] ${
                                isSelected
                                  ? "bg-[#06B6D4]/20 text-[#06B6D4] border-[#06B6D4]/40"
                                  : "bg-[#111827] text-[#94A3B8]"
                              }`}
                            >
                              <Icon size={15} />
                            </div>

                            <div className="min-w-0">
                              <p className="truncate font-semibold text-[#F8FAFC]">
                                {item.title}
                              </p>
                              {item.subtitle && (
                                <p className="truncate text-[11px] text-[#94A3B8]">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 ml-3">
                            <span className="rounded border border-[#263449] bg-[#111827] px-2 py-0.5 text-[10px] font-medium text-[#94A3B8]">
                              {item.category}
                            </span>
                            <ChevronRight size={13} className="text-[#94A3B8]/40" />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-[#263449] bg-[#111827] px-3 py-2 text-[11px] text-[#94A3B8]">
                  <span>Navigate with <kbd className="rounded border border-[#263449] bg-[#172033] px-1 py-0.5 text-[10px]">↑</kbd> <kbd className="rounded border border-[#263449] bg-[#172033] px-1 py-0.5 text-[10px]">↓</kbd></span>
                  <span>Select with <kbd className="rounded border border-[#263449] bg-[#172033] px-1.5 py-0.5 text-[10px]">↵</kbd></span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="ml-4 flex items-center gap-3">
          {/* Notification Bell Dropdown */}
          <div className="relative" ref={notificationsRef}>
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              className={`relative rounded-lg p-2 transition ${
                notificationsOpen
                  ? "bg-[#172033] text-[#F8FAFC]"
                  : "text-[#94A3B8] hover:bg-[#172033] hover:text-[#F8FAFC]"
              }`}
            >
              <Bell size={19} />

              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EF4444] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EF4444]" />
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-[#263449] bg-[#172033] shadow-2xl z-50 overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#263449] px-4 py-3 bg-[#111827]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#F8FAFC]">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="rounded-full bg-[#6366F1]/20 px-2 py-0.5 text-[11px] font-bold text-[#818CF8] border border-[#6366F1]/30">
                        {unreadCount} new
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-xs text-[#06B6D4] hover:text-[#22D3EE] font-medium transition"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#263449]">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-xs text-[#94A3B8]">
                      No notifications at this time.
                    </div>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((n) =>
                              n.id === item.id ? { ...n, unread: false } : n
                            )
                          );
                        }}
                        className={`p-4 transition cursor-pointer hover:bg-[#111827]/60 ${
                          item.unread ? "bg-[#6366F1]/5" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-2 w-2 rounded-full shrink-0 ${
                                item.type === "success"
                                  ? "bg-[#22C55E]"
                                  : item.type === "warning"
                                  ? "bg-[#F59E0B]"
                                  : "bg-[#06B6D4]"
                              }`}
                            />
                            <p
                              className={`text-xs font-semibold ${
                                item.unread ? "text-[#F8FAFC]" : "text-[#94A3B8]"
                              }`}
                            >
                              {item.title}
                            </p>
                          </div>
                          <span className="text-[10px] text-[#94A3B8]/60 shrink-0">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#94A3B8] pl-4">
                          {item.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {notifications.length > 0 && (
                  <div className="border-t border-[#263449] bg-[#111827] px-4 py-2 text-center">
                    <button
                      onClick={clearNotifications}
                      className="text-[11px] text-[#94A3B8] hover:text-[#EF4444] transition"
                    >
                      Clear all notifications
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hidden h-7 w-px bg-[#263449] sm:block" />

          {/* Profile Dropdown Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-3 rounded-lg p-1.5 transition hover:bg-[#172033] focus:outline-none"
            >
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-[#F8FAFC] leading-none">
                  {user?.name}
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#94A3B8]">
                  {role}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6366F1]/40 bg-[#6366F1]/20 text-sm font-bold text-[#818CF8] shadow-sm transition hover:border-[#6366F1] hover:bg-[#6366F1]/30">
                {user?.name
                  ?.split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase() || "PW"}
              </div>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#263449] bg-[#172033] shadow-2xl z-50 overflow-hidden">
                {/* User Info Header */}
                <div className="border-b border-[#263449] bg-[#111827] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#6366F1]/40 bg-[#6366F1]/20 text-sm font-bold text-[#818CF8]">
                      {user?.name
                        ?.split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#F8FAFC]">
                        {user?.name}
                      </p>
                      <p className="truncate text-xs text-[#94A3B8]">
                        {user?.email}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#263449]/60 pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <Building2 size={13} className="text-[#06B6D4]" />
                      <span className="truncate text-xs text-[#94A3B8]">
                        {organization?.name}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#6366F1]/30 bg-[#6366F1]/15 px-2 py-0.5 text-[10px] font-semibold text-[#818CF8]">
                      {role}
                    </span>
                  </div>
                </div>

                {/* Dropdown Options */}
                <div className="p-2 space-y-0.5">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/settings");
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F8FAFC] transition hover:bg-[#111827] hover:text-[#06B6D4]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Settings size={15} className="text-[#94A3B8]" />
                      <span>Workspace Settings</span>
                    </div>
                    <ChevronRight size={13} className="text-[#94A3B8]/50" />
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/team");
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F8FAFC] transition hover:bg-[#111827] hover:text-[#06B6D4]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Users size={15} className="text-[#94A3B8]" />
                      <span>Team Members</span>
                    </div>
                    <ChevronRight size={13} className="text-[#94A3B8]/50" />
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/environments");
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F8FAFC] transition hover:bg-[#111827] hover:text-[#06B6D4]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Server size={15} className="text-[#94A3B8]" />
                      <span>API Environments</span>
                    </div>
                    <ChevronRight size={13} className="text-[#94A3B8]/50" />
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      setDocsModalOpen(true);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F8FAFC] transition hover:bg-[#111827] hover:text-[#06B6D4]"
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen size={15} className="text-[#94A3B8]" />
                      <span>Documentation & Guides</span>
                    </div>
                    <ExternalLink size={12} className="text-[#94A3B8]/50" />
                  </button>
                </div>

                {/* Sign Out Option */}
                <div className="border-t border-[#263449] p-2 bg-[#111827]/40">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                      navigate("/login");
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#EF4444] transition hover:bg-[#EF4444]/10"
                  >
                    <LogOut size={15} />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Documentation & Help Modal */}
      <Modal
        isOpen={docsModalOpen}
        onClose={() => setDocsModalOpen(false)}
        title="PulseWatch Quick Documentation"
        description="Developer guides and quick start instructions for API monitoring."
        maxWidth="lg"
        footer={
          <button
            onClick={() => setDocsModalOpen(false)}
            className="rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition"
          >
            Close Guide
          </button>
        }
      >
        <div className="space-y-4 text-xs text-[#94A3B8] leading-relaxed">
          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3.5">
            <div className="flex items-center gap-2 font-semibold text-[#F8FAFC] text-sm mb-1">
              <Sparkles size={16} className="text-[#06B6D4]" />
              <h3>Getting Started</h3>
            </div>
            <p>
              1. Navigate to <strong>Environments</strong> and add your staging/production endpoints.
            </p>
            <p className="mt-1">
              2. Invite collaborators in <strong>Team</strong> with specific access permissions (Admin, Engineer, Viewer).
            </p>
          </div>

          <div className="rounded-lg border border-[#263449] bg-[#111827] p-3.5">
            <div className="flex items-center gap-2 font-semibold text-[#F8FAFC] text-sm mb-1">
              <Shield size={16} className="text-[#22C55E]" />
              <h3>Security & Verification</h3>
            </div>
            <p>
              All monitoring requests execute over secure, encrypted channels with automatic status code and latency logging.
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}