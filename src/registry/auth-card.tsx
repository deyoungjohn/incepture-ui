"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";

export interface AuthCardProps {
  onSubmit?: (data: { mode: "signin" | "signup"; email: string; password: string }) => void;
}

export function AuthCard({ onSubmit }: AuthCardProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || password.length < 6) return;
    onSubmit?.({ mode, email, password });
    setSubmitted(true);
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-stone-200 bg-white p-7 text-stone-900 shadow-sm dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100">
      <div className="space-y-1.5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-700 dark:text-orange-400">
          {mode === "signin" ? "Welcome back" : "Create account"}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">
          {mode === "signin" ? "Sign in to continue" : "Start building today"}
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {mode === "signin"
            ? "Use your GitHub account or email credentials."
            : "Set up your workspace in under a minute."}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs font-medium transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:hover:bg-stone-800"
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" aria-hidden="true">
            <path
              fill="currentColor"
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
            />
          </svg>
          <span>GitHub</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-xs font-medium transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:hover:bg-stone-800"
        >
          <Mail className="h-4 w-4" />
          <span>Magic Link</span>
        </button>
      </div>

      <div className="my-5 flex items-center gap-3 text-xs text-stone-400">
        <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        <span className="font-mono uppercase tracking-wider text-[10px]">or</span>
        <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="auth-email" className="block text-xs font-medium text-stone-700 dark:text-stone-300">
            Email address
          </label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSubmitted(false);
            }}
            placeholder="you@domain.dev"
            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-stone-900 dark:border-stone-700 dark:focus:border-stone-200"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-xs font-medium text-stone-700 dark:text-stone-300">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setSubmitted(false);
            }}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-stone-900 dark:border-stone-700 dark:focus:border-stone-200"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-medium text-stone-50 transition hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
        >
          <span>{mode === "signin" ? "Sign in" : "Create account"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        {submitted && (
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            Form validated for <strong>{email}</strong> ({mode}). Wire to your auth provider.
          </p>
        )}
      </form>

      <p className="mt-5 text-center text-xs text-stone-500">
        {mode === "signin" ? "No account yet?" : "Already have an account?"}{" "}
        <button
          type="button"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setSubmitted(false);
          }}
          className="font-medium text-stone-900 underline underline-offset-4 dark:text-stone-100"
        >
          {mode === "signin" ? "Sign up" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
