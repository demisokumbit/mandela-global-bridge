import { ShieldCheck } from "lucide-react";

import { useI18n } from "@/i18n";
import { useAppData } from "@/lib/store";
import { formatAED, formatGCC, type Quote } from "@/lib/mandela";

export function QuoteBreakdown({ quote, compact = false }: { quote: Quote; compact?: boolean }) {
  const { t } = useI18n();
  const { data } = useAppData();
  const rows: [string, number][] = [
    [t("quote.base"), quote.base],
    [t("quote.taxes"), quote.taxes],
    [t("quote.fee"), quote.fee],
  ];
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      {!compact && (
        <p className="border-b px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {t("quote.title")}
        </p>
      )}
      <dl className="divide-y text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 px-4 py-2.5">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-semibold tabular-nums">{formatAED(value)}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-3 bg-slate px-4 py-3 text-slate-foreground">
          <dt className="font-bold">{t("quote.total")}</dt>
          <dd aria-live="polite" className="font-display text-lg font-extrabold tabular-nums">
            {formatAED(quote.total)}
          </dd>
        </div>
        <div className="bg-slate px-4 pb-3 text-right text-slate-foreground">
          <p className="text-sm font-semibold tabular-nums">{formatGCC(quote.total, data.settings)}</p>
          <p className="text-[11px] text-slate-muted">{t("gcc.approx")}</p>
        </div>
      </dl>
      {!compact && (
        <p className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-emerald">
          <ShieldCheck className="size-4" />
          {t("quote.noHidden")}
        </p>
      )}
    </div>
  );
}
