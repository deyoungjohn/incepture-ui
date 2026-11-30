"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export interface WaitlistActionProps {
  endpoint?: string;
  heading?: string;
  subcopy?: string;
}

export function WaitlistAction({
  endpoint = "/api/demo/waitlist",
  heading = "Get notified when we launch.",
  subcopy = "Server-validated email capture backed by a Next.js Route Handler. Swap in Postgres, Resend, or Supabase in one file.",
}: WaitlistActionProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to join right now.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "You're on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <section className="mx-auto w-full max-w-2xl rounded-xl border border-stone-200 bg-white p-6 sm:p-8 text-stone-900 shadow-sm dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100">
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange-700 dark:text-orange-400">
          Full-Stack Block // API Route
        </p>
        <h3 className="text-2xl font-semibold tracking-tight">{heading}</h3>
        <p className="text-sm text-stone-600 dark:text-stone-400">{subcopy}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-2.5">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="founder@hackathon.dev"
          aria-label="Email address"
          className="flex-1 rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm outline-none focus:border-stone-900 dark:border-stone-700 dark:bg-stone-950 dark:focus:border-stone-200"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 transition hover:bg-stone-800 disabled:opacity-50 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>Join waitlist</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {status === "success" && (
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>{message}</span>
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-xs text-red-600 dark:text-red-400">{message}</p>
      )}
    </section>
  );
}
