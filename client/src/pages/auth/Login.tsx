import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, Eye, EyeOff } from "lucide-react";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await login(email, password);

      navigate("/dashboard");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to sign in. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden border-r border-[#263449]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#111827] via-[#0B1120] to-[#172033]" />
        
        {/* Subtle developer grid & glow effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(6,182,212,0.15),transparent_40%)]" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6366F1] shadow-sm shadow-[#6366F1]/30 text-white">
              <Activity size={22} />
            </div>

            <span className="text-xl font-bold tracking-tight text-[#F8FAFC]">
              PulseWatch
            </span>
          </div>

          <div className="max-w-lg">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#06B6D4]">
              API observability & monitoring
            </p>

            <h1 className="text-5xl font-bold leading-tight text-[#F8FAFC]">
              Know when your APIs
              <span className="text-[#818CF8]">
                {" "}need attention.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-[#94A3B8]">
              Monitor uptime, latency and incidents from
              one powerful developer workspace.
            </p>
          </div>

          <p className="text-sm text-[#94A3B8]">
            PulseWatch Developer Platform
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-[#0B1120] px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6366F1] text-white shadow-sm shadow-[#6366F1]/30">
              <Activity size={22} />
            </div>

            <span className="text-xl font-bold text-[#F8FAFC]">
              PulseWatch
            </span>
          </div>

          <div className="rounded-2xl border border-[#263449] bg-[#172033] p-8 shadow-xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#F8FAFC]">
                Welcome back
              </h2>

              <p className="mt-2 text-sm text-[#94A3B8]">
                Sign in to your PulseWatch workspace.
              </p>
            </div>

            {error && (
              <div className="mb-5 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#F87171]">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <Input
                label="Email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={
                    showPassword ? "text" : "password"
                  }
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-9 text-[#94A3B8] hover:text-[#F8FAFC] transition"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full"
              >
                Sign in
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-[#94A3B8]">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#06B6D4] hover:text-[#22D3EE] transition"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}