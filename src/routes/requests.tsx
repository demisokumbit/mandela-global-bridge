import { createFileRoute, Link } from "@tanstack/react-router";
import { FileClock, ListChecks, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { StatusBadge } from "@/components/mandela/StatusBadge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { discardDraft, listDrafts, type DraftMeta } from "@/lib/drafts";
import { formatAED, paidSoFar, remainingBalance } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/requests")({
  head: () => pageHead("My requests", "Your unfinished drafts, payment codes and bookings on this device."),
  component: RequestsPage,
});

function RequestsPage() {
  const { t } = useI18n();
  const { data } = useAppData();
  const [drafts, setDrafts] = useState<DraftMeta[]>([]);
  useEffect(() => setDrafts(listDrafts()), []);
  const mine = data.bookings.filter((b) => data.myCodes.includes(b.code)).reverse();

  return (
    <div>
      <PageHeader icon={<ListChecks />} title={t("requests.title")} subtitle={t("requests.subtitle")} tone="charcoal" />
      <div className="-mt-5 space-y-4 px-4">
        {drafts.length > 0 && (
          <Section title={t("requests.drafts")} icon={<FileClock className="text-gold" />}>
            <ul className="space-y-2">
              {drafts.map((d) => (
                <li key={d.key} className="flex items-center gap-2 rounded-2xl border p-3">
                  <a href={d.path} className="min-w-0 flex-1 truncate text-sm font-semibold">{d.title}</a>
                  <Button size="icon" variant="ghost" aria-label={t("home.discard")} onClick={() => { discardDraft(d.key); setDrafts(listDrafts()); }}>
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>
          </Section>
        )}
        <Section title={t("requests.bookings")}>
          {mine.length === 0 && <p className="text-sm text-muted-foreground">{t("requests.empty")}</p>}
          <ul className="space-y-2">
            {mine.map((b) => (
              <li key={b.code} className="space-y-2 rounded-2xl border p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold">{b.code}</span>
                  <StatusBadge status={b.status} />
                </div>
                <p className="text-xs text-muted-foreground">{t(`booking.categories.${b.category}`)} · {formatAED(b.quote.total)}</p>
                {(b.payments ?? []).length > 0 && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-gold/50 bg-gold-soft px-2.5 py-1.5 text-xs font-semibold text-gold-foreground">
                    <span>{t("pay.paidSoFar")}: {formatAED(paidSoFar(b))}</span>
                    <span>{t("pay.remaining")}: {formatAED(remainingBalance(b))}</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <Button asChild size="sm" variant="emerald" className="flex-1">
                    <Link to="/pay/$code" params={{ code: b.code }}>{b.status === "approved" ? t("common.open") : t("requests.pay")}</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="flex-1">
                    <Link to="/track" search={{ code: b.code }}>{t("nav.track")}</Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
