import { createFileRoute } from "@tanstack/react-router";
import { Clock, Plane, ReceiptText, Ticket, Utensils, Zap, BadgePercent } from "lucide-react";

import { PageHeader } from "@/components/mandela/PageHeader";
import { WhatsAppIcon } from "@/components/mandela/icons";
import { WhatsAppForm, buildMessage } from "@/components/mandela/WhatsAppForm";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { formatAED, formatDuration, whatsappUrl, type Airline } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/flights")({
  head: () => ({
    meta: [
      { title: "Flight Tickets Dubai → Addis — Mandela Apps" },
      {
        name: "description",
        content:
          "Compare Ethiopian Airlines, Emirates, Flydubai and Air Arabia: price, duration, refund policy and meals.",
      },
      { property: "og:title", content: "Compare Flight Tickets — Mandela Apps" },
      { property: "og:description", content: "Compare 4 airlines and book via WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlightsPage,
});

function FlightsPage() {
  const { t } = useI18n();
  const { data } = useAppData();
  const airlines = data.airlines;
  const cheapest = airlines.length ? Math.min(...airlines.map((a) => a.price)) : 0;
  const fastest = airlines.length ? Math.min(...airlines.map((a) => a.durationMinutes)) : 0;

  const book = (a: Airline) => {
    const msg = buildMessage(t("common.requestHeader"), t("flights.title"), [
      [t("flights.airline"), a.name],
      [t("flights.price"), formatAED(a.price)],
      [t("flights.duration"), `${formatDuration(a.durationMinutes)} · ${a.stops}`],
    ]);
    window.open(whatsappUrl(msg), "_blank", "noopener");
  };

  return (
    <div>
      <PageHeader icon={<Plane />} title={t("flights.title")} subtitle={t("flights.subtitle")} tone="red" />
      <div className="-mt-4 space-y-4 px-4">
        {airlines.length === 0 && (
          <p className="rounded-3xl border bg-card p-5 text-sm text-muted-foreground">{t("flights.empty")}</p>
        )}
        {airlines.map((a, i) => (
          <article
            key={a.id}
            style={{ animationDelay: `${i * 60}ms` }}
            className="animate-rise-in overflow-hidden rounded-3xl border bg-card shadow-card"
          >
            <div className="flex items-center gap-3 border-b p-4">
              <div className="bg-charcoal grid size-12 place-items-center rounded-2xl font-display text-sm font-bold text-gold">
                {a.code}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-base font-bold">{a.name}</h2>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {a.price === cheapest && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2 py-0.5 text-[11px] font-bold text-emerald">
                      <BadgePercent className="size-3" />
                      {t("flights.cheapest")}
                    </span>
                  )}
                  {a.durationMinutes === fastest && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-bold text-gold-foreground">
                      <Zap className="size-3" />
                      {t("flights.fastest")}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{t("flights.oneWay")}</p>
                <p className="font-display text-lg font-extrabold text-flag-red">{formatAED(a.price)}</p>
              </div>
            </div>
            <dl className="grid gap-3 p-4 text-sm">
              <Row icon={<Ticket />} label={t("flights.price")} value={formatAED(a.price)} />
              <Row
                icon={<Clock />}
                label={t("flights.duration")}
                value={`${formatDuration(a.durationMinutes)} · ${a.stops}`}
              />
              <Row icon={<ReceiptText />} label={t("flights.cancellation")} value={a.cancellation} />
              <Row icon={<Utensils />} label={t("flights.meals")} value={a.meals} />
            </dl>
            <div className="px-4 pb-4">
              <Button variant="whatsapp" size="xl" className="w-full" onClick={() => book(a)}>
                <WhatsAppIcon />
                {t("flights.book")}
              </Button>
            </div>
          </article>
        ))}
        <p className="px-1 text-xs text-muted-foreground">{t("common.indicative")}</p>

        <WhatsAppForm
          title={t("flights.formTitle")}
          subject={t("flights.title")}
          icon={<Plane className="text-flag-red" />}
          fields={[
            { name: "name", label: t("common.fullName"), required: true },
            { name: "phone", label: t("common.phone"), type: "tel", required: true },
            {
              name: "airline",
              label: t("flights.airline"),
              type: "select",
              options: airlines.map((a) => a.name),
            },
            { name: "from", label: t("flights.from"), defaultValue: "Dubai (DXB)" },
            { name: "to", label: t("flights.to"), defaultValue: "Addis Ababa (ADD)" },
            { name: "date", label: t("flights.date"), type: "date", required: true },
            { name: "pax", label: t("flights.passengers"), type: "number", defaultValue: "1" },
          ]}
        />
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-flag-red [&_svg]:size-4">{icon}</span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="font-semibold leading-snug">{value}</dd>
      </div>
    </div>
  );
}
