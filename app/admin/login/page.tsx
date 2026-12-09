"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";
import ThemeToggle from "@/app/component/ui/themeToggle";

export default function AdminLoginPage() {
  const router = useRouter();
  const [from, setFrom] = useState("/admin/dashboard");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      const fromUrl = p.get("from");
      if (fromUrl) setFrom(fromUrl);
    }
  }, []);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Please enter your username and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Login failed. Please check your credentials.");
      }

      // Successful login -> redirect to destination
      router.push(from);
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An error occurred while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl lg:min-h-[640px] lg:grid-cols-2">
        <section className="relative min-h-[280px] overflow-hidden sm:min-h-[340px] lg:min-h-[640px]" aria-label="Mount Ijen">
          <Image
            src="/images/the-best-view-of-kawah.webp"
            alt="Panoramic view of the Kawah Ijen crater lake"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />

          <Link
            href="/"
            className="absolute left-6 top-6 inline-flex items-center"
            aria-label="Mount Ijen Tour Home"
          >
            <Image
              src="/images/logo-light.png"
              alt="Mount Ijen Tour and Trip Organizer"
              width={621}
              height={222}
              className="h-9 w-auto object-contain dark:hidden sm:h-11"
            />
            <Image
              src="/images/logo-dark.png"
              alt="Mount Ijen Tour and Trip Organizer"
              width={621}
              height={222}
              className="hidden h-9 w-auto object-contain dark:block sm:h-11"
            />
          </Link>

          <div className="absolute bottom-8 left-6 right-6 text-white sm:bottom-10 sm:left-10 sm:right-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-300">
              Explore East Java
            </p>
            <h1 className="max-w-md text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Discover the wonder of Mount Ijen.
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
              Manage your tours and share the beauty of Ijen with travelers around the world.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-500/20 bg-primary-500/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300">
                <ShieldCheck className="h-3.5 w-3.5 text-primary-500" />
                <span>Official Administrator Portal</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                Sign in to your account
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Manage tour packages, destinations, reviews, and Mount Ijen Tour content.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  <span className="font-semibold leading-relaxed">{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="admin-username" className="mb-1.5 block text-xs font-bold text-foreground">
                  Administrator Username
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    id="admin-username"
                    type="text"
                    required
                    autoFocus
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm font-medium text-foreground transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-xs font-bold text-foreground">
                  Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-11 text-sm font-medium text-foreground transition focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted-foreground transition hover:text-foreground"
                    title={showPassword ? "Hide password" : "Show password"}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-3.5 text-sm font-black tracking-wide text-secondary-950 shadow-lg shadow-primary-500/15 transition hover:bg-primary-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Verifying Credentials...</span>
                    </>
                  ) : (
                    <span>Sign In to Admin Dashboard</span>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-7 border-t border-border pt-5">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Your session is protected with encrypted authentication and is restricted to authorized administrators.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to website</span>
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
