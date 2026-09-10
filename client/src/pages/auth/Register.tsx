import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity } from "lucide-react";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organizationName, setOrganizationName] =
    useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    setError("");

    if (
      !name ||
      !email ||
      !password ||
      !organizationName
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    try {
      setLoading(true);

      await register(
        name,
        email,
        password,
        organizationName
      );

      navigate("/dashboard");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(
        axiosErr.response?.data?.message ||
          "Unable to create your account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6366F1] text-white shadow-sm shadow-[#6366F1]/30">
            <Activity size={22} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
            PulseWatch
          </span>
        </div>

        <div className="rounded-2xl border border-[#263449] bg-[#172033] p-8 shadow-2xl">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#F8FAFC]">
              Create your workspace
            </h1>

            <p className="mt-2 text-sm text-[#94A3B8]">
              Start monitoring your APIs with PulseWatch.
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
              label="Your name"
              placeholder="Pooja Giri"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <Input
              label="Work email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <Input
              label="Organization"
              placeholder="Acme Inc."
              value={organizationName}
              onChange={(e) =>
                setOrganizationName(e.target.value)
              }
            />

            <Input
              label="Password"
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <Button
              type="submit"
              loading={loading}
              className="w-full"
            >
              Create workspace
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#94A3B8]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#06B6D4] hover:text-[#22D3EE] transition"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}