import Link from "next/link";
import { ArrowRight, Play, ShieldCheck } from "lucide-react";

import { Container } from "@/components/landing/container";
import { SectionIntro } from "@/components/landing/section-intro";
import { steps } from "@/lib/landing-content";

const VIDEO_SRC = "/video/video.webm";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-heading"
      className="scroll-mt-20 py-14 sm:py-20 lg:py-24"
    >
      <Container className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
        {/* Left Column: Intro + Steps + CTAs */}
        <div>
          <SectionIntro
            id="steps-heading"
            eyebrow="Simple by design"
            title="Verification without the uncertainty."
            description="A clear result starts with a code. Follow these three quick steps to confirm the record behind a certificate."
            className="max-w-xl"
          />

          <ol className="mt-8 max-w-xl space-y-2.5">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="group flex gap-4 rounded-2xl border border-transparent p-3 transition-all duration-200 hover:border-border hover:bg-muted sm:p-3.5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm ring-1 ring-foreground/10 transition-transform duration-200 group-hover:scale-105">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    0{index + 1}
                  </p>
                  <h3 className="mt-0.5 text-[15px] font-semibold tracking-[-0.015em] text-foreground sm:text-base">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link
              href="#verify"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Verify a certificate
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-10 items-center rounded-full border border-border bg-card px-5 text-[13px] font-semibold text-card-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Contact the team
            </Link>
          </div>
        </div>

        {/* Right Column: Obsidian Glass Video Frame */}
        <div className="relative overflow-hidden rounded-[1.75rem] border border-primary-foreground/10 bg-primary p-2 text-primary-foreground shadow-[0_28px_70px_-30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-[2rem] sm:p-2.5">
          <div className="relative aspect-video overflow-hidden rounded-[1.25rem] border border-white/10 bg-zinc-900">
            {VIDEO_SRC && (
              <video
                src={VIDEO_SRC}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Demonstration of the certificate verification process"
                className="cv-video-drift absolute inset-0 size-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-zinc-400 uppercase">
                  Watch the process
                </p>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  From code to verified record
                </p>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md">
                <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 pb-1.5 pt-3 text-xs font-medium text-primary-foreground/60 sm:px-3.5">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Your verification result comes directly from the official record.
          </div>
        </div>
      </Container>
    </section>
  );
}