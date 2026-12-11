import { Link } from "@tanstack/react-router";
import { Plane } from "lucide-react";

import { useI18n } from "@/i18n";
import { SunEmblem } from "./icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function AppHeader() {
  const { t } = useI18n();
  return (
    <header className="premium-surface no-print sticky top-0 z-40 rounded-b-3xl border-b-2 border-gold/45 text-slate-foreground shadow-float">
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label={t("app.brand")}>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold p-1 shadow-card">
              <SunEmblem className="size-full" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-[11px] font-extrabold uppercase tracking-wide text-gold">
                {t("app.brand")}
              </span>
              <span className="mt-0.5 block truncate text-[10px] text-slate-muted">{t("app.official")}</span>
            </span>
          </Link>
          <LanguageSwitcher />
        </div>

        <div className="relative mt-3 flex h-12 items-center justify-between overflow-hidden rounded-2xl border border-gold/40">
          <div className="flag-half-eth flex h-full flex-1 items-center justify-start pl-3">
            <span className="rounded-lg bg-charcoal/85 px-2.5 py-1 text-[11px] font-extrabold text-charcoal-foreground">
              {t("app.ethiopia")}
            </span>
          </div>
          <div className="flag-half-uae flex h-full flex-1 items-center justify-end pr-3">
            <span className="rounded-lg bg-charcoal/85 px-2.5 py-1 text-[11px] font-extrabold text-charcoal-foreground">
              {t("app.uae")}
            </span>
          </div>
          <span className="animate-plane-float absolute left-1/2 top-1/2 z-10 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card text-card-foreground shadow-float">
            <Plane className="size-5 -rotate-45" aria-hidden />
          </span>
        </div>
      </div>
    </header>
  );
}
