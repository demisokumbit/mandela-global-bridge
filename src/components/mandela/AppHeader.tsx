import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";

import { useI18n } from "@/i18n";
import { LANGUAGES } from "@/i18n";
import { DualFlagEmblem } from "./icons";

const LABELS: Record<string, string> = { om: "OM", am: "አማ", en: "EN" };

export function AppHeader() {
  const { t, lang, setLang } = useI18n();
  return (
    <header className="no-print sticky top-0 z-40 rounded-b-3xl border-b-2 border-brand-gold/60 bg-brand-green text-white shadow-float">
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={t("app.brand")}>
            <DualFlagEmblem className="size-20 shrink-0 drop-shadow-lg" />
            <span className="min-w-0">
              <span className="block font-display text-sm font-extrabold leading-tight text-brand-gold">
                {t("app.brand")}
              </span>
              <span className="mt-1 block text-[11px] font-semibold leading-snug text-white/90">
                {t("app.slogan")}
              </span>
            </span>
          </Link>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <button
              type="button"
              aria-label={t("nav.notifications")}
              className="grid size-9 place-items-center rounded-full border border-brand-gold/60 bg-white/10 transition active:scale-95"
            >
              <Bell className="size-4.5 text-brand-gold" />
            </button>
            <div
              role="radiogroup"
              aria-label={t("app.language")}
              className="flex items-center rounded-full border border-brand-gold/60 bg-white/10 p-0.5"
            >
              {LANGUAGES.map((l) => {
                const active = l.code === lang;
                return (
                  <button
                    key={l.code}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setLang(l.code)}
                    className={
                      "rounded-full px-2 py-0.5 text-[11px] font-extrabold transition " +
                      (active ? "bg-brand-gold text-brand-green" : "text-white/85")
                    }
                  >
                    {LABELS[l.code] ?? l.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
