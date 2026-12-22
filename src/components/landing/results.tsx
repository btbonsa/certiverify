import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { Container } from "@/components/landing/container";
import { SectionIntro } from "@/components/landing/section-intro";
import { results } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

export function Results() {
  return (
    <section
      id="results"
      className="scroll-mt-20 py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-primary-foreground/10 bg-primary px-6 py-12 text-primary-foreground shadow-[0_32px_80px_-28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-[2.25rem] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          {/* Subtle monochrome atmospheric glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-36 top-0 size-[30rem] rounded-full bg-primary-foreground/[0.05] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-56 right-0 size-[32rem] rounded-full bg-primary-foreground/[0.05] blur-3xl"
          />
          {/* Faint dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:radial-gradient(rgba(161,161,170,0.9)_0.65px,transparent_0.65px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]"
          />

          <SectionIntro
            tone="dark"
            icon={ShieldCheck}
            eyebrow="A clear answer, every time"
            title="Know exactly what the record says."
            description="Every check ends with a simple, unambiguous result so you can act with confidence."
            className="relative"
          />

          <ul className="relative mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
            {results.map(({ icon: Icon, title, description, tone }) => (
              <li
                key={title}
                className={cn(
                  "group relative flex min-h-[240px] flex-col overflow-hidden rounded-[1.5rem] border border-primary-foreground/10 bg-primary-foreground/[0.04] p-6 shadow-[inset_0_1px_0_rgba(128,128,128,0.2)] backdrop-blur-sm transition-all duration-300 sm:min-h-[264px] sm:p-7",
                  "hover:-translate-y-1 hover:border-primary-foreground/20 hover:bg-primary-foreground/[0.07]"
                )}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-xl bg-primary-foreground/[0.08] ring-1 ring-primary-foreground/10 transition-transform duration-300 group-hover:scale-105",
                      tone
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <ArrowUpRight
                    className="size-4 text-primary-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-primary-foreground sm:text-xl">
                  {title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-primary-foreground/60">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}