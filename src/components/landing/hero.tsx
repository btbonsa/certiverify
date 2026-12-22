import Link from "next/link";
import { ArrowRight, BadgeCheck, ScanLine, ShieldCheck } from "lucide-react";

import { CertificatePreview } from "@/components/landing/certificate-preview";
import { Container } from "@/components/landing/container";
import { VerifyForm } from "@/components/landing/verify-form";
import { organization } from "@/lib/organization";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20"
    >
      <Container>
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-primary-foreground/10 bg-primary px-6 py-10 text-primary-foreground shadow-[0_32px_80px_-28px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-[2.25rem] sm:px-10 sm:py-14 lg:grid lg:min-h-[580px] lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:px-14 lg:py-16">
          {/* Subtle atmospheric monochrome glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full bg-primary-foreground/[0.06] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-44 left-[18%] size-[26rem] rounded-full bg-primary-foreground/[0.05] blur-3xl"
          />
          {/* Subtle architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-primary-foreground/15 [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"
          />

          {/* Left Content Column */}
          <div className="relative z-10 flex flex-col items-start text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.06] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-primary-foreground uppercase backdrop-blur-sm">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Official verification portal
            </p>

            <h1
              id="hero-heading"
              className="mt-6 max-w-xl text-balance bg-gradient-to-b from-primary-foreground via-primary-foreground to-primary-foreground/60 bg-clip-text text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-transparent sm:text-5xl lg:text-[3.75rem]"
            >
              Trust every credential at a glance.
            </h1>

            <p className="mt-5 max-w-lg text-pretty text-[15px] leading-7 text-primary-foreground/60 sm:text-base">
              Check any {organization.name} certificate against the official record in seconds. Enter the code or scan
              the QR code printed on the certificate.
            </p>

            {/* Verification Card: keeps a crisp inner form for instant readability */}
            <div className="mt-7 w-full max-w-xl rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-sm">
              <div className="rounded-xl bg-background p-3 sm:p-3.5">
                <p className="mb-2 px-0.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                  Verify a certificate
                </p>
                <VerifyForm />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-primary-foreground/60">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-4" aria-hidden="true" />
                Instant official record
              </span>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-1.5 font-medium text-primary-foreground transition-colors hover:text-primary-foreground/70"
              >
                See how it works
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Certificate Preview Column */}
          <div className="relative z-10 mx-auto mt-10 w-full max-w-[600px] lg:mt-0 lg:translate-x-2">
            {/* Soft outer glass bezel */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[1.85rem] border border-primary-foreground/[0.08] bg-primary-foreground/[0.03]"
            />

            {/* Floating QR Status Badge matching the black navbar */}
            <div className="absolute -right-3 -top-3.5 z-10 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-zinc-900/95 px-3.5 py-2.5 text-white shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-md sm:flex">
              <span className="flex size-8 items-center justify-center rounded-xl bg-white text-zinc-950 shadow-sm">
                <ScanLine className="size-4" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                  Secure record
                </span>
                <span className="text-[13px] font-semibold text-white">QR-enabled</span>
              </span>
            </div>

            <div className="overflow-hidden rounded-[1.25rem] border border-primary-foreground/15 bg-zinc-900 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.9)]">
              <CertificatePreview />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}