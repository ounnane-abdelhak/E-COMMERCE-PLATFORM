"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    window.localStorage.setItem("amzonia_auth_email", email.trim());
    window.localStorage.setItem("amzonia_auth_remember", String(rememberMe));
    router.push("/account");
  };

  return (
    <main className="mx-auto flex w-full max-w-6xl items-center px-4 sm:px-6 py-12">
      <section className="mx-auto w-full max-w-md rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_28px_44px_-30px_rgba(15,23,42,0.5)]">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Welcome back
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Access your account, orders, saved lists, and checkout preferences.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-300"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-300"
              placeholder="Enter password"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            Keep me signed in on this device
          </label>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#131921] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#0f172a]"
          >
            Sign in
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-slate-600">
          <Link href="/contact-support?topic=account-access" className="hover:text-slate-900">
            Forgot password?
          </Link>
          <Link href="/signup" className="font-semibold text-[#2563eb]">
            Create account
          </Link>
        </div>
      </section>
    </main>
  );
}
