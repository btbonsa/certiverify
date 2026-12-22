import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  tone?: "light" | "dark" | "brand";
  size?: "lg" | "md";
  id?: string;
  className?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  icon: Icon,
  tone = "light",
  size = "lg",
  id,
  className,
}: SectionIntroProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold tracking-[0.13em] uppercase",
          tone === "dark" && "text-primary-foreground/60",
          tone === "brand" && "text-primary-foreground/60",
          tone === "light" && "text-primary"
        )}
      >
        {Icon ? (
          <Icon className="size-4" aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className={cn("h-px w-7", tone === "light" ? "bg-primary/60" : "bg-current/50")}
          />
        )}
        {eyebrow}
      </p>

      <h2
        id={id}
        className={cn(
          "mt-4 text-balance font-semibold leading-[1.12] tracking-[-0.04em]",
          size === "lg" ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl lg:text-4xl",
          tone === "light" && "text-foreground",
          (tone === "dark" || tone === "brand") && "text-primary-foreground"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "text-pretty leading-7",
            size === "lg" ? "mt-5 max-w-2xl text-base sm:text-lg" : "mt-4 max-w-xl text-sm sm:text-base",
            size === "lg" && "sm:leading-7",
            tone === "light" && "text-muted-foreground",
            tone === "dark" && "text-primary-foreground/70",
            tone === "brand" && "text-primary-foreground/60"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
