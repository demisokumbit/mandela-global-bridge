import { createFileRoute } from "@tanstack/react-router";
import { BadgePercent, Clock, Plane, ReceiptText, Utensils, Zap, Check } from "lucide-react";
import { useState } from "react";

import { BookingForm } from "@/components/mandela/BookingForm";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Segmented } from "@/components/mandela/Segmented";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { flightQuote, formatAED, formatDuration, makeQuote } from "@/lib/mandela";
import { useAppData } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/flights")({
  head: () => ({
    meta: [
      { title: "Flight Tickets Dubai → Addis — Mandela Apps" },
      {
        name: "description",
        content:
          "Compare Ethiopian Airlines, Emirates, Flydubai and Air Arabia with itemized fares, refund policy and meals.",
      },
      { property: "og:title", content: "Compare Flight Tickets — Mandela Apps" },
      { property: "og:description", content: "Itemized fares from 4 airlines, booked with your MGB code." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlightsPage,
});

type Scope = "international" | "domestic";
type Cabin = "economy" | "business";
type Speed = "urgent" | "advance";

function FlightsPage() {
  const { t, td } = useI18n();
  const { data } = useAppData();
  const [scope, setScope] = useState<Scope>("international");
  const [cabin, setCabin] = useState<Cabin>("economy");
  const [speed, setSpeed] = useState<Speed>("advance");
  const routes = data.routes.filter((r) => r.scope === scope);
  const [routeId, setRouteId] = useState<string>("");
  const route = routes.find((r) => r.id === routeId) ?? routes[0];
  const [airlineId, setAirlineId] = useState<string>("");
  const airlines = data.airlines;
  const urgent = speed === "urgent";
  const quoteFor = (id: string, pax = 1) => {
    const a = airlines.find((x) => x.id === id);
    return a ? flightQuote(a, { cabin, urgent, ...(route ? { route } : {}), passengers: pax }, data.settings) : makeQuote(0, 0, 0);
  };
  const totals = airlines.map((a) => quoteFor(a.id).total);
  const cheapest = totals.length ? Math.min(...totals) : 0;
  const fastest = airlines.length ? Math.min(...airlines.map((a) => a.durationMinutes)) : 0;
  const routeLabel = route ? `${route.from} → ${route.to}` : "";

  return (
    <div>
      <PageHeader icon={<Plane />} title={t("flights.title")} subtitle={routeLabel || t("flights.subtitle")} tone="red" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("common.quickSettings")}>
          <div className="space-y-4">
            <Segmented
              label={t("flights.scope")}
              value={scope}
              onChange={(v) => {
                setScope(v);
                setRouteId("");
              }}
              options={[
                { value: "international", label: t("flights.international") },
                { value: "domestic", label: t("flights.domestic") },
              ]}
            />
            <Segmented
              label={t("flights.cabin")}
              value={cabin}
              onChange={setCabin}
              options={[
                { value: "economy", label: t("flights.economy") },
                { value: "business", label: t("flights.business") },
              ]}
            />
            <Segmented
              label={t("flights.speed")}
              value={speed}
              onChange={setSpeed}
              options={[
                { value: "urgent", label: t("flights.urgent") },
                { value: "advance", label: t("flights.advance") },
              ]}
            />
            <div>
              <label htmlFor="route" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {t("flights.route")}
              </label>
              <select
                id="route"
                value={route?.id ?? ""}
                onChange={(e) => setRouteId(e.target.value)}
                className="flex h-11 w-full rounded-xl border border-input bg-card px-3 text-base text-foreground"
              >
                {routes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.from} → {r.to}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Section>

        {airlines.length === 0 && (
          <p className="rounded-3xl border bg-card p-5 text-sm text-muted-foreground">{t("flights.empty")}</p>
        )}
        {airlines.map((a, i) => {
          const q = quoteFor(a.id);
          const selected = airlineId === a.id;
          return (
            <article
              key={a.id}
              style={{ animationDelay: `${i * 60}ms` }}
              className={cn(
                "animate-rise-in overflow-hidden rounded-3xl border-2 bg-card shadow-card",
                selected ? "border-flag-red" : "border-border",
              )}
            >
              <div className="flex items-center gap-3 border-b p-4">
                <div className="grid size-12 place-items-center rounded-2xl bg-charcoal font-display text-sm font-bold text-gold">
                  {a.code}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-base font-bold">{a.name}</h2>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {q.total === cheapest && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald px-2 py-0.5 text-[11px] font-bold text-emerald-foreground">
                        <BadgePercent className="size-3" />
                        {t("flights.cheapest")}
                      </span>
                    )}
                    {a.durationMinutes === fastest && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-gold-foreground">
                        <Zap className="size-3" />
                        {t("flights.fastest")}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{t("quote.total")}</p>
                  <p className="font-display text-lg font-extrabold">{formatAED(q.total)}</p>
                </div>
              </div>
              <dl className="grid gap-3 p-4 text-sm">
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-muted p-2.5 text-center text-[11px]">
                  <div>
                    <dt className="text-muted-foreground">{t("quote.base")}</dt>
                    <dd className="font-bold">{formatAED(q.base)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{t("quote.taxes")}</dt>
                    <dd className="font-bold">{formatAED(q.taxes)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{t("quote.fee")}</dt>
                    <dd className="font-bold">{formatAED(q.fee)}</dd>
                  </div>
                </div>
                <Row icon={<Clock />} label={t("flights.duration")} value={`${formatDuration(a.durationMinutes)} · ${td(a.stops)}`} />
                <Row icon={<ReceiptText />} label={t("flights.cancellation")} value={td(a.cancellation)} />
                <Row icon={<Utensils />} label={t("flights.meals")} value={td(a.meals)} />
              </dl>
              <div className="px-4 pb-4">
                <Button
                  variant={selected ? "red" : "outline"}
                  size="xl"
                  className="w-full"
                  onClick={() => {
                    setAirlineId(a.id);
                    document.getElementById("flight-booking")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {selected ? <Check /> : <Plane />}
                  {selected ? t("flights.selected") : t("flights.book")}
                </Button>
              </div>
            </article>
          );
        })}
        <p className="px-1 text-xs text-muted-foreground">{t("common.indicative")}</p>

        <div id="flight-booking" className="scroll-mt-20">
          <BookingForm
            category="flight"
            draftKey="flight"
            path="/flights"
            title={t("flights.formTitle")}
            icon={<Plane className="text-flag-red" />}
            initial={{ pax: "1" }}
            sync={{ airline: airlines.find((a) => a.id === airlineId)?.name ?? "" }}
            fields={[
              { name: "airline", label: t("flights.airline"), type: "select", required: true, options: airlines.map((a) => a.name) },
              { name: "date", label: t("flights.date"), type: "date", required: true },
              { name: "pax", label: t("flights.passengers"), type: "number", required: true },
              { name: "notes", label: t("common.notes"), type: "textarea" },
            ]}
            quote={(v) => {
              const a = airlines.find((x) => x.name === v["airline"]);
              return a ? quoteFor(a.id, Math.max(1, Math.floor(Number(v["pax"]) || 1))) : makeQuote(0, 0, 0);
            }}
            details={(v) => [
              { label: t("flights.airline"), value: v["airline"] ?? "" },
              { label: t("flights.route"), value: routeLabel },
              { label: t("flights.cabin"), value: cabin === "business" ? t("flights.business") : t("flights.economy") },
              { label: t("flights.speed"), value: urgent ? t("flights.urgent") : t("flights.advance") },
              { label: t("flights.date"), value: v["date"] ?? "" },
              { label: t("flights.passengers"), value: v["pax"] ?? "1" },
              { label: t("common.notes"), value: v["notes"] ?? "" },
            ]}
          />
        </div>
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
