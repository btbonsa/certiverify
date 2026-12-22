import Link from "next/link";
import { ArrowRight, Mail, MessageCircleMore } from "lucide-react";
import { Container } from "@/components/landing/container";
import { SectionIntro } from "@/components/landing/section-intro";
import { organization } from "@/lib/organization";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-28">
      <Container>
        <div className="grid gap-8 rounded-[1.75rem] border border-primary-foreground/10 bg-primary px-6 py-10 text-primary-foreground shadow-[0_32px_80px_-28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] sm:gap-10 sm:rounded-[2.25rem] sm:px-10 sm:py-14 md:grid-cols-[1.3fr_0.9fr] md:items-center md:gap-14 lg:px-14 lg:py-16">
          <SectionIntro
            tone="brand"
            size="md"
            icon={MessageCircleMore}
            eyebrow="Here to help"
            title="Questions about a certificate? Let's make it clear."
            description={`This is the official certificate system for ${organization.name}. If a certificate will not verify, or you need support with an issued record, our team is ready to help.`}
          />

          <div className="mt-7 space-y-3 md:mt-0">
            <a
              href={`mailto:${organization.contactEmail}`}
              className="flex items-center gap-3 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.06] px-4 py-3.5 transition-colors hover:bg-primary-foreground/[0.12]"
            >
              <Mail className="size-4 shrink-0 sm:size-5" aria-hidden="true" />
              <span className="min-w-0 break-all text-xs font-medium sm:text-sm">{organization.contactEmail}</span>
            </a>
            <Link
              href="/login"
              className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-primary-foreground text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-primary-foreground/90"
            >
              Staff login
              <ArrowRight className="ml-1.5 size-3.5 sm:size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
