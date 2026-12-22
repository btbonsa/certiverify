"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginFormData } from "@/features/auth/schemas";
import { authApi } from "@/features/auth/api";
import { auth } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { organization } from "@/lib/organization";

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const errors = form.formState.errors;

  useEffect(() => {
    if (auth.isAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await authApi.login(data);
      auth.setToken(response.token);
      auth.setUser(response.admin);
      toast.success("Login successful");
      router.replace("/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    }
  };

  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <style>{`
        @keyframes cv-stamp {
          0% { opacity: 0; transform: scale(1.8) rotate(-24deg); }
          60% { opacity: 1; transform: scale(0.94) rotate(-10deg); }
          100% { opacity: 1; transform: scale(1) rotate(-12deg); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .cv-seal { animation: cv-stamp 700ms cubic-bezier(0.2, 0.9, 0.3, 1.2) 350ms both; }
        }
      `}</style>

      {/* Left: Sign-in Column */}
      <div className="flex flex-col bg-background">
        <header className="flex items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Check className="size-4 stroke-[3]" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold tracking-tight text-foreground">
                {organization.name ?? "CertiVerify"}
              </span>
              <span className="block text-[11px] text-muted-foreground">
                Certificate portal
              </span>
            </span>
          </Link>

          <div className="[&_button]:size-8 [&_button]:rounded-full [&_svg]:size-4">
            <ThemeToggle />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-sm">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
              <ShieldCheck className="size-3.5 text-foreground" aria-hidden="true" />
              Staff access
            </p>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-[2.1rem]">
              Admin login
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to manage and verify {organization.name ?? "CertiVerify"} certificates.
            </p>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-7 space-y-4"
              noValidate
            >
              <div className="space-y-1.5">
                <Label htmlFor="username" className="text-xs font-medium text-muted-foreground">
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="h-10 rounded-xl border-border bg-card px-3.5 text-sm shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-ring/20"
                  aria-invalid={!!errors.username}
                  aria-describedby={errors.username ? "username-error" : undefined}
                  {...form.register("username")}
                />
                {errors.username && (
                  <p id="username-error" className="text-xs text-destructive">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-medium text-muted-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="h-10 rounded-xl border-border bg-card px-3.5 pr-10 text-sm shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-ring/20"
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    {...form.register("password")}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full w-10 rounded-r-xl text-muted-foreground hover:bg-transparent hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </Button>
                </div>
                {errors.password && (
                  <p id="password-error" className="text-xs text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-2 h-10 w-full rounded-full bg-primary text-[13px] font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 active:scale-[0.98]"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? (
                  <>
                    <LoaderCircle className="mr-2 size-4 animate-spin" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
            </form>
          </div>
        </main>

        <footer className="px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to home
          </Link>
        </footer>
      </div>

      {/* Right: Obsidian Glass Brand Panel (desktop only) */}
      <aside
        aria-hidden="true"
        className="relative isolate hidden overflow-hidden border-l border-primary-foreground/10 bg-primary text-primary-foreground lg:flex lg:items-center lg:justify-center"
      >
        {/* Subtle monochrome atmospheric glows */}
        <div className="pointer-events-none absolute -right-24 -top-28 size-[30rem] rounded-full bg-primary-foreground/[0.06] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-44 left-[12%] size-[26rem] rounded-full bg-primary-foreground/[0.05] blur-3xl" />
        {/* Faint dot grid */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:radial-gradient(rgba(161,161,170,0.9)_0.65px,transparent_0.65px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />

        <div className="relative w-full max-w-md px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.06] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-primary-foreground uppercase backdrop-blur-sm">
            <ShieldCheck className="size-3.5" />
            Verified records
          </span>

          <h2 className="mt-5 text-balance bg-gradient-to-b from-primary-foreground via-primary-foreground to-primary-foreground/60 bg-clip-text text-[2.2rem] font-semibold leading-[1.12] tracking-[-0.035em] text-transparent">
            Every certificate you issue can be checked by anyone, in seconds.
          </h2>

          <div className="relative mt-10">
            <div className="overflow-hidden rounded-[1.5rem] border border-primary-foreground/10 bg-primary-foreground/[0.04] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
              <div className="flex items-center gap-3.5 border-b border-primary-foreground/10 bg-primary-foreground/[0.03] px-5 py-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/[0.08] text-primary-foreground ring-1 ring-primary-foreground/15">
                  <BadgeCheck className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary-foreground">Certificate verified</p>
                  <p className="text-xs text-primary-foreground/60">
                    Matches {organization.name ?? "CertiVerify"}&apos;s official record.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-primary-foreground/10 text-[13px]">
                {[
                  ["Recipient", "Jane Doe"],
                  ["Course", "Advanced Web Development"],
                  ["Code", "CV-2024-001-8F2A"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 px-5 py-3"
                  >
                    <dt className="text-primary-foreground/60">{label}</dt>
                    <dd
                      className={`font-medium text-primary-foreground ${
                        label === "Code" ? "font-mono text-xs tracking-wide" : ""
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <span className="cv-seal absolute -right-4 -top-5 flex size-14 -rotate-12 items-center justify-center rounded-full border-4 border-background bg-primary-foreground text-primary shadow-xl">
              <BadgeCheck className="size-6" />
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}