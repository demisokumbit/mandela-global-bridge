import { Link } from "@tanstack/react-router";

import { useI18n } from "@/i18n";
import { SunEmblem } from "./icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function AppHeader() {
  const { t } = useI18n();
  return (
    <header className="no-print sticky top-0 z-40 bg-slate text-slate-foreground">
      <div className="flex h-14 items-center justify-between gap-3 px-4">
        <Link to="/" className="flex items-center gap-2">
          <SunEmblem className="size-9" />
          <span className="font-display text-base font-bold tracking-tight">{t("app.name")}</span>
        </Link>
        <LanguageSwitcher />
      </div>
      <div className="flag-stripe h-1" />
    </header>
  );
}
