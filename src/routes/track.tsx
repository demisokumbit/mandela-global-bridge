import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Radar, Wallet } from "lucide-react";

import { PageHeader } from "@/components/mandela/PageHeader";
import { StageTracker } from "@/components/mandela/StageTracker";
import { StatusBadge } from "@/components/mandela/StatusBadge";
import { TrackLookup } from "@/components/mandela/TrackLookup";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { formatAED } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/track")({
  validateSearch: (s: Record<string, unknown>): { code?: string } =>
    typeof s["code"] === "string" && s["code"] ? { code: s["code"].toUpperCase() } : {},
  head: () => ({
    meta: [
      { title: "Track your visa, cargo or booking — Mandela Apps" },
      { name: "description", content: "Enter your MGB code to see the live status of your visa, cargo or flight booking." },
      { property: "og:title", content: "Track — Mandela Apps" },
      { property: "og:description", content: "Live status for visas, cargo and bookings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const { code } = Route.useSearch();
  const { t } = useI18n();
  const { data, hydrated } = useAppData();
  const b = code ? data.bookings.find((x) => x.code === code) : undefined;

  return (
    <div>
      <PageHeader icon={<Radar />} title={t("track.title")} subtitle={t("track.subtitle")} tone="charcoal" />
      <div className="-mt-5 space-y-4 px-4">
        <div className="rounded-3xl border bg-card p-5 shadow-card">
          <p className="mb-2 text-sm font-semibold">{t("track.lookup")}</p>
          <TrackLookup key={code ?? ""} initial={code ?? ""} />
        </div>
        {code && hydrated && !b && (
          <p className="rounded-3xl border bg-card p-5 text-sm">{t("common.notFound")}</p>
        )}
        {b && (
          <article className="space-y-4 rounded-3xl border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-muted-foreground">{t(`booking.categories.${b.category}`)}</p>
                <p className="font-mono text-lg font-extrabold">{b.code}</p>
                <p className="text-sm">{b.traveler.name}</p>
              </div>
              <StatusBadge status={b.status} />
            </div>
            <StageTracker category={b.category} stage={b.stage} />
            <p className="text-sm">
              {t("quote.total")}: <b>{formatAED(b.quote.total)}</b>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {b.status !== "approved" && (
                <Button asChild variant="gold" className="h-11">
                  <Link to="/pay/$code" params={{ code: b.code }}>
                    <Wallet />
                    {t("pay.title")}
                  </Link>
                </Button>
              )}
              <Button asChild variant="charcoal" className="h-11">
                <Link to="/invoice/$code" params={{ code: b.code }}>
                  <FileText />
                  {t("pay.viewInvoice")}
                </Link>
              </Button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
