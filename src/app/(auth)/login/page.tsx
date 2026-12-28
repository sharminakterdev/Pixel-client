"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const getSafeCallbackURL = () => {
  const requestedCallback = new URLSearchParams(window.location.search).get("callbackURL");
  if (!requestedCallback) return "/dashboard";

  try {
    const callback = new URL(requestedCallback, window.location.origin);
    if (callback.origin === window.location.origin) {
      return `${callback.pathname}${callback.search}${callback.hash}`;
    }
  } catch {
    return "/dashboard";
  }

  return "/dashboard";
};

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const callbackURL = getSafeCallbackURL();

    try {
      setIsLoading(true);
      const { error: authError } = await authClient.signIn.email({
        email,
        password,
        callbackURL,
      });

      if (authError) {
        setError(authError.message || "Unable to sign in. Please try again.");
        return;
      }

      router.push(callbackURL);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");

    const callbackURL = getSafeCallbackURL();

    try {
      setIsLoading(true);
      const { error: authError } = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (authError) {
        setError(authError.message || "Unable to sign in with Google.");
      }
    } catch {
      setError(
        "Google sign-in is unavailable. Check that Google OAuth is configured."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f5f1] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-orange-200/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_35px_100px_-45px_rgba(36,31,24,0.28)] lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="relative hidden min-h-[620px] flex-col overflow-hidden bg-[#f3ede3] p-10 text-slate-950 lg:flex xl:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(251,146,60,0.20),transparent_30%),linear-gradient(145deg,#f7f2e9,#efe8dc)]" />
          <div aria-hidden="true" className="absolute right-8 top-8 h-40 w-40 rounded-full border border-orange-900/10" />
          <div aria-hidden="true" className="absolute right-16 top-16 h-24 w-24 rounded-full border border-orange-900/10" />
          <div className="relative flex h-full flex-col">
            <div className="inline-flex w-fit items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white shadow-lg shadow-orange-900/15">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">Pixel<span className="text-orange-600">Mart</span></span>
            </div>
            <p className="mt-14 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              Welcome back, creator
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-bold leading-[1.08] tracking-[-0.04em] xl:text-5xl">
              Your next idea is closer than you think.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-stone-600">
              Sign in and get back to discovering the little things that make
              your big ideas happen.
            </p>

            <div className="relative mt-auto min-h-56 pt-8">
              <div className="absolute bottom-1 left-0 w-[58%] -rotate-3 rounded-2xl bg-[#e8a74e] p-4 shadow-xl shadow-orange-950/10 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0">
                <div className="flex h-28 items-end rounded-xl bg-[linear-gradient(135deg,#ffd88f_0%,#f29146_48%,#bd4d35_100%)] p-3">
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-950">Web template</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">Studio storefront</span>
                  <span className="text-xs font-semibold text-stone-700">৳ 890</span>
                </div>
              </div>
              <div className="absolute bottom-4 right-0 w-[46%] rotate-3 rounded-2xl bg-white p-3 shadow-xl shadow-slate-900/10 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0">
                <div className="flex h-24 items-center justify-center rounded-xl bg-[linear-gradient(145deg,#d9e8d9,#b6c8bd_48%,#859b92)]">
                  <span className="rounded-lg border border-white/60 bg-white/65 px-3 py-2 text-xs font-bold text-slate-800">UI kit / 42 screens</span>
                </div>
                <p className="mt-3 text-xs font-bold text-slate-800">Field Notes UI</p>
                <p className="mt-1 text-[10px] text-slate-500">A fresh find from the community</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex items-center p-6 sm:p-10 lg:px-12 lg:py-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 lg:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-700 lg:hidden">PixelMart / Account</p>
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl">
                Welcome back
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                Sign in to continue to your PixelMart account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <div className="relative">
                  <Mail aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfaf8] pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-orange-200 hover:bg-white focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfaf8] pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-orange-200 hover:bg-white focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 text-sm font-semibold text-white shadow-lg shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Signing you in..." : "Sign in"}
                {!isLoading && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
              </button>
            </form>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="mt-3 flex h-12 w-full items-center justify-center rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Continue with Google
            </button>

            <p className="mt-7 text-center text-sm text-slate-500">
              New to PixelMart?{" "}
              <Link href="/register" className="font-semibold text-orange-700 underline-offset-4 hover:text-orange-800 hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}