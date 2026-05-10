"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Mail, Lock, User, Loader2, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field: string) => (e: any) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      window.location.href = "/onboarding";
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-bold text-center">Create your account</h1>
        <p className="mt-2 text-center text-sm text-surface-400">Start building your personalized path</p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1">First name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-500" />
                <input className="input pl-10" value={form.firstName} onChange={update("firstName")} placeholder="John" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1">Last name</label>
              <input className="input" value={form.lastName} onChange={update("lastName")} placeholder="Doe" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-500" />
              <input type="email" className="input pl-10" value={form.email} onChange={update("email")} placeholder="you@example.com" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-500" />
              <input type="password" className="input pl-10" value={form.password} onChange={update("password")} placeholder="••••••••" required minLength={8} />
            </div>
            <p className="mt-1 text-xs text-surface-500">Min 8 chars, 1 uppercase, 1 lowercase, 1 number</p>
          </div>
          <button type="submit" className="btn-primary w-full gap-2" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-surface-500">
          Already have an account?{" "}
          <a href="/login" className="text-brand-400 hover:underline">Log in</a>
        </p>
      </div>
    </div>
  );
}
