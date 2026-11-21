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
    <div className={cn("kente relative overflow-hidden px-5 pb-7 pt-4", toneClasses[tone].tile)}>
      <Link
        to="/"
        className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-charcoal/25 px-3 py-1.5 text-xs font-semibold"
      >
        <ArrowLeft className="size-3.5" />
        {t("app.back")}
      </Link>
      <div className="flex items-center gap-4 animate-rise-in">
        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-charcoal/25 [&_svg]:size-7">
          {icon}
        </div>
        <div>
          <h1 className="text-xl font-bold leading-tight">{title}</h1>
          <p className="mt-1 text-sm opacity-85">{subtitle}</p>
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
    <section className={cn("rounded-3xl border bg-card p-5 shadow-card", className)}>
      <h2 className="mb-4 flex items-center gap-2 text-base font-bold [&_svg]:size-5">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}
