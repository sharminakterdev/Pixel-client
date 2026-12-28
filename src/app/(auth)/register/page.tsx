
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const image = formData.get("image") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    setSuccess("");

    if (!name.trim() || !email.trim() || !image.trim() || !password) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      const imageUrl = new URL(image);
      if (imageUrl.protocol !== "http:" && imageUrl.protocol !== "https:") {
        setError("Enter a valid profile photo URL.");
        return;
      }
    } catch {
      setError("Enter a valid profile photo URL.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      setError("Password must contain uppercase and lowercase letters.");
      return;
    }

    try {
      setIsLoading(true);

      const { error: authError } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
      });

      if (authError) {
        setError(authError.message || "Registration failed.");
        return;
      }

      setSuccess("Your account was created successfully. Opening your dashboard…");
      window.setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1200);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f5f1] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-orange-200/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_35px_100px_-45px_rgba(36,31,24,0.28)] lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="relative hidden min-h-[800px] flex-col overflow-hidden bg-[#f3ede3] p-10 text-slate-950 lg:flex xl:p-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(251,146,60,0.20),transparent_30%),linear-gradient(145deg,#f7f2e9,#efe8dc)]" />
          <div aria-hidden="true" className="absolute -right-14 top-52 h-64 w-64 rounded-full bg-orange-300/15 blur-2xl" />
          <div className="relative flex h-full flex-col">
            <div className="inline-flex w-fit items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white shadow-lg shadow-orange-900/15">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">Pixel<span className="text-orange-600">Mart</span></span>
            </div>
            <p className="mt-12 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              A good place to start
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-bold leading-[1.08] tracking-[-0.04em] xl:text-5xl">
              Make room for a new kind of inspiration.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-stone-600">
              One account opens up a world of thoughtful digital goods from
              creators who care about the details.
            </p>

            <div className="relative mt-9 grid flex-1 grid-cols-5 grid-rows-5 gap-3">
              <div className="col-span-3 row-span-3 flex flex-col justify-between overflow-hidden rounded-[1.4rem] bg-[#dbe5d6] p-4 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1">
                <span className="w-fit rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-950">Creator pick</span>
                <div>
                  <div className="mb-3 flex gap-2">
                    <span className="h-8 w-8 rounded-xl bg-[#f9c46b]" />
                    <span className="h-8 w-8 rounded-xl bg-[#ec8d66]" />
                    <span className="h-8 w-8 rounded-xl bg-[#79948b]" />
                  </div>
                  <p className="text-sm font-bold text-slate-900">The little brand kit</p>
                  <p className="mt-1 text-xs text-slate-600">Colors, type &amp; good ideas</p>
                </div>
              </div>
              <div className="col-span-2 row-span-2 flex flex-col justify-between overflow-hidden rounded-[1.4rem] bg-[#e6d9f1] p-3 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-900">UI collection</span>
                <div className="space-y-1.5">
                  <span className="block h-2 rounded-full bg-white/80" />
                  <span className="block h-2 w-3/4 rounded-full bg-white/60" />
                  <span className="block h-7 rounded-lg bg-violet-400/50" />
                </div>
              </div>
              <div className="col-span-2 row-span-3 flex flex-col justify-between overflow-hidden rounded-[1.4rem] bg-[#efb06b] p-3 shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-950">Fresh finds</span>
                <div className="flex h-20 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#f8dca8,#e5895d_55%,#945d72)]">
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold text-slate-800">Template</span>
                </div>
                <p className="text-xs font-bold text-orange-950">Made to make things</p>
              </div>
              <div className="col-span-3 row-span-2 flex items-center justify-between rounded-[1.4rem] bg-[#202b27] p-4 text-white shadow-lg shadow-slate-900/10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-200">Your creative corner</p>
                  <p className="mt-1 text-sm font-semibold">Discover. Download. Create.</p>
                </div>
                <Sparkles aria-hidden="true" className="mr-1 h-6 w-6 text-orange-300" />
              </div>
            </div>
          </div>
        </aside>

        <div className="p-6 sm:p-10 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-md">
            <div className="mb-8 lg:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-700 lg:hidden">PixelMart / Create account</p>
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl">
                Create your account
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                Join PixelMart and find something worth creating with.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                  Full name
                </label>
                <div className="relative">
                  <UserRound aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfaf8] pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-orange-200 hover:bg-white focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <div className="relative">
                  <Mail aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="register-email"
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
                <label htmlFor="register-image" className="mb-2 block text-sm font-medium text-slate-700">
                  Profile photo URL
                </label>
                <input
                  id="register-image"
                  type="url"
                  name="image"
                  placeholder="https://example.com/your-photo.jpg"
                  autoComplete="url"
                  required
                  className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfaf8] px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-orange-200 hover:bg-white focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                />
              </div>

              <div>
                <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="register-password"
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    className="h-12 w-full rounded-xl border border-stone-200 bg-[#fbfaf8] pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-orange-200 hover:bg-white focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  At least 6 characters, including uppercase and lowercase letters.
                </p>
              </div>

              <div>
                <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium text-slate-700">
                  Confirm password
                </label>
                <div className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="confirm-password"
                    type="password"
                    name="confirmPassword"
                    placeholder="Enter your password again"
                    autoComplete="new-password"
                    minLength={6}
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
              {success && (
                <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {success}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 text-sm font-semibold text-white shadow-lg shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Creating your account..." : "Create account"}
                {!isLoading && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-orange-700 underline-offset-4 hover:text-orange-800 hover:underline">
                Sign in
              </Link>
            </p>
            <p className="mt-6 text-center text-xs leading-5 text-slate-400">
              By creating an account, you agree to PixelMart&apos;s terms and privacy policy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
