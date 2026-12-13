import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { useI18n } from "@/i18n";
import type { Tone } from "@/lib/mandela";
import { cn } from "@/lib/utils";
import { toneClasses } from "./tones";

export function PageHeader({
  icon,
  title,
  subtitle,
  tone,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  tone: Tone;
}) {
  const { t } = useI18n();
  return (
    <div className="premium-surface no-print px-5 pb-9 pt-4 text-slate-foreground">
      <Link
        to="/"
        className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-slate-foreground/20 px-3 py-1.5 text-xs font-semibold"
      >
        <ArrowLeft className="size-3.5" />
        {t("app.back")}
      </Link>
      <div className="flex animate-rise-in items-center gap-4">
        <div
          className={cn(
            "grid size-14 shrink-0 place-items-center rounded-2xl [&_svg]:size-7",
            toneClasses[tone].chip,
          )}
        >
          {icon}
        </div>
        <div>
          <h1 className="text-xl font-bold leading-tight">{title}</h1>
          <p className="mt-1 text-sm text-slate-muted">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export function Section({
  title,
  icon,
  children,
  className,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-3xl border border-t-4 border-t-emerald bg-card p-5 text-card-foreground shadow-card", className)}>
      <h2 className="mb-4 flex items-center gap-2 text-base font-bold [&_svg]:size-5">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}
