"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useUserProfile } from "../components/UserProfileProvider";

export default function SignupPage() {
  const router = useRouter();
  const { updateProfile } = useUserProfile();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please complete all required fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!agree) {
      setError("Please accept the terms to continue.");
      return;
    }

    updateProfile({ name: name.trim(), email: email.trim(), phone: "" });
    window.localStorage.setItem("amzonia_auth_email", email.trim());
    router.push("/account");
  };

  return (
    <main className="mx-auto flex w-full max-w-6xl items-center px-4 sm:px-6 py-12">
      <section className="mx-auto w-full max-w-lg rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_28px_44px_-30px_rgba(15,23,42,0.5)]">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Join E-COMMERCE
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Create account
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Save your cart, track orders, and checkout faster.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="signup-name"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
            >
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-300"
              placeholder="Alex Harper"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="signup-email"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
            >
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-300"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
            >
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-300"
              placeholder="At least 6 characters"
            />
          </div>

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
            >
              Confirm password
            </label>
            <input
              id="signup-confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-300"
              placeholder="Repeat password"
            />
          </div>

          <label className="sm:col-span-2 flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={agree}
              onChange={(event) => setAgree(event.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            I agree to the terms and privacy policy
          </label>

          {error && (
            <p className="sm:col-span-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="sm:col-span-2 w-full rounded-full bg-[#131921] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#0f172a]"
          >
            Create account
          </button>
        </form>

        <p className="mt-5 text-xs text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#2563eb]">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
