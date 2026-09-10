import {
  Mail,
  UserPlus,
  Trash2,
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  addMemberApi,
  getMembersApi,
  removeMemberApi,
  updateMemberRoleApi,
} from "../api/organization.api";

import type {
  OrganizationMember,
  OrganizationRole,
} from "../types";

import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";

export default function Team() {
  const { role: currentRole } = useAuth();

  const [members, setMembers] =
    useState<OrganizationMember[]>([]);

  const [email, setEmail] = useState("");
  const [memberRole, setMemberRole] =
    useState<Exclude<OrganizationRole, "OWNER">>(
      "ENGINEER"
    );

  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const canManage =
    currentRole === "OWNER" ||
    currentRole === "ADMIN";

  const loadMembers = async (showLoading = false) => {
    if (showLoading) {
      setLoading(true);
    }

    try {
      const data = await getMembersApi();

      setMembers(data);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to load team members."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    getMembersApi()
      .then((data) => {
        if (isMounted) {
          setMembers(data);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          const axiosErr = err as { response?: { data?: { message?: string } } };
          setError(
            axiosErr.response?.data?.message ||
              "Unable to load team members."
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

  const addMember = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setAdding(true);
      setError("");

      await addMemberApi(
        email,
        memberRole
      );

      setEmail("");

      await loadMembers(true);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to add member."
      );
    } finally {
      setAdding(false);
    }
  };

  const changeRole = async (
    userId: string,
    role: Exclude<OrganizationRole, "OWNER">
  ) => {
    try {
      await updateMemberRoleApi(userId, role);

      await loadMembers(true);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to update role."
      );
    }
  };

  const removeMember = async (
    member: OrganizationMember
  ) => {
    if (
      !window.confirm(
        `Remove ${member.user.name} from the organization?`
      )
    ) {
      return;
    }

    try {
      await removeMemberApi(member.user.id);

      await loadMembers(true);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to remove member."
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold tracking-wide text-[#06B6D4]">
          Workspace
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#F8FAFC]">
          Team
        </h1>

        <p className="mt-2 text-sm text-[#94A3B8]">
          Manage access to your PulseWatch workspace.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#F87171]">
          {error}
        </div>
      )}

      {canManage && (
        <div className="rounded-xl border border-[#263449] bg-[#172033] p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6366F1]/15 text-[#818CF8]">
              <UserPlus size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-[#F8FAFC]">
                Add team member
              </h2>

              <p className="text-xs text-[#94A3B8]">
                The user must already have a PulseWatch
                account.
              </p>
            </div>
          </div>

          <form
            onSubmit={addMember}
            className="grid gap-4 md:grid-cols-[1fr_180px_auto]"
          >
            <Input
              label="Email"
              type="email"
              placeholder="engineer@company.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#F8FAFC]">
                Role
              </label>

              <select
                value={memberRole}
                onChange={(e) =>
                  setMemberRole(
                    e.target.value as Exclude<
                      OrganizationRole,
                      "OWNER"
                    >
                  )
                }
                className="w-full rounded-lg border border-[#263449] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F8FAFC] outline-none focus:border-[#6366F1]"
              >
                <option value="ADMIN">
                  Admin
                </option>

                <option value="ENGINEER">
                  Engineer
                </option>

                <option value="VIEWER">
                  Viewer
                </option>
              </select>
            </div>

            <div className="flex items-end">
              <Button
                type="submit"
                loading={adding}
              >
                Add member
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="rounded-xl border border-[#263449] bg-[#172033]">
        <div className="border-b border-[#263449] px-5 py-4">
          <h2 className="font-semibold text-[#F8FAFC]">
            Members
          </h2>

          <p className="mt-1 text-xs text-[#94A3B8]">
            {members.length} member
            {members.length === 1 ? "" : "s"}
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
        ) : (
          <div className="divide-y divide-[#263449]">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-[#111827]/40"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6366F1]/30 bg-[#6366F1]/20 text-sm font-bold text-[#818CF8]">
                    {member.user.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F8FAFC]">
                      {member.user.name}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-[#94A3B8]">
                      <Mail size={12} />
                      {member.user.email}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {member.role === "OWNER" ? (
                    <span className="rounded-full border border-[#6366F1]/30 bg-[#6366F1]/15 px-3 py-1 text-xs font-semibold text-[#818CF8]">
                      OWNER
                    </span>
                  ) : canManage ? (
                    <>
                      <select
                        value={member.role}
                        onChange={(e) =>
                          changeRole(
                            member.user.id,
                            e.target.value as Exclude<
                              OrganizationRole,
                              "OWNER"
                            >
                          )
                        }
                        className="rounded-lg border border-[#263449] bg-[#111827] px-2.5 py-2 text-xs font-medium text-[#F8FAFC] outline-none focus:border-[#6366F1]"
                      >
                        <option value="ADMIN">
                          ADMIN
                        </option>

                        <option value="ENGINEER">
                          ENGINEER
                        </option>

                        <option value="VIEWER">
                          VIEWER
                        </option>
                      </select>

                      <button
                        onClick={() =>
                          removeMember(member)
                        }
                        className="rounded-lg p-2 text-[#94A3B8] hover:bg-[#EF4444]/15 hover:text-[#EF4444] transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  ) : (
                    <span className="rounded-full border border-[#263449] bg-[#111827] px-3 py-1 text-xs font-semibold text-[#94A3B8]">
                      {member.role}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}