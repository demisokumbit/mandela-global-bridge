import { Check, Globe } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGES, useI18n } from "@/i18n";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("app.language")}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-charcoal-soft px-3 text-sm font-bold text-gold outline-none transition focus-visible:ring-2 focus-visible:ring-gold"
      >
        <Globe className="size-4" />
        {current.label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuLabel>{t("app.language")}</DropdownMenuLabel>
        {LANGUAGES.map((l) => (
          <DropdownMenuItem key={l.code} onSelect={() => setLang(l.code)} className="gap-3">
            <span className="w-9 font-bold text-emerald">{l.label}</span>
            <span className="flex-1">{l.name}</span>
            {l.code === lang && <Check className="size-4 text-emerald" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
