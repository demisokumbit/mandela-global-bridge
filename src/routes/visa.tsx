import { createFileRoute } from "@tanstack/react-router";
import { BadgeDollarSign, CheckSquare, ClipboardList, ListOrdered, Radar, TriangleAlert } from "lucide-react";
import { useState } from "react";

import { BookingForm } from "@/components/mandela/BookingForm";
import { PassportIcon } from "@/components/mandela/icons";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Segmented } from "@/components/mandela/Segmented";
import { StageTracker } from "@/components/mandela/StageTracker";
import { TrackLookup } from "@/components/mandela/TrackLookup";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n";
import { formatAED, makeQuote, visaQuote } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/visa")({
  head: () => ({
    meta: [
      { title: "UAE Visa Processing — Mandela Apps" },
      {
        name: "description",
        content: "Standard or express visa processing with itemized prices, a documents checklist and a 4-step visa tracker.",
      },
      { property: "og:title", content: "Visa Processing — Mandela Apps" },
      { property: "og:description", content: "Clear visa steps, itemized prices and anti-scam protection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisaPage,
});

function VisaPage() {
  const { t, td, tl } = useI18n();
  const { data } = useAppData();
  const [express, setExpress] = useState(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const docs = tl("visa.docs");

  return (
    <div>
      <PageHeader icon={<PassportIcon />} title={t("visa.title")} subtitle={t("visa.subtitle")} tone="gold" />
      <div className="-mt-5 space-y-4 px-4">
        <div role="alert" className="flex gap-3 rounded-3xl border-2 border-flag-red bg-card p-4 shadow-card">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-flag-red text-flag-red-foreground">
            <TriangleAlert className="size-5" />
          </span>
          <div>
            <p className="font-bold">{t("visa.scamTitle")}</p>
            <p className="mt-1 text-sm text-foreground">{t("visa.scamText")}</p>
          </div>
        </div>

        <Section title={t("visa.pricesTitle")} icon={<BadgeDollarSign className="text-flag-red" />}>
          <div className="space-y-4">
            <Segmented
              label={t("visa.speed")}
              value={express ? "express" : "standard"}
              onChange={(v) => setExpress(v === "express")}
              options={[
                { value: "standard", label: t("visa.standard") },
                { value: "express", label: t("visa.express") },
              ]}
            />
            {express && <p className="rounded-xl border border-gold bg-gold-soft p-3 text-xs font-semibold">{t("visa.expressNote")}</p>}
            <ul className="space-y-3">
              {data.visaPrices.map((p) => {
                const q = visaQuote(p, express, data.settings);
                return (
                  <li key={p.id} className="rounded-2xl border p-3">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold">{td(p.type)}</p>
                        <p className="text-xs text-muted-foreground">
                          {t("visa.processing")}: {td(p.processing)}
                        </p>
                      </div>
                      <span className="shrink-0 pr-9 text-right font-display text-sm font-extrabold">{formatAED(q.total)}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      {t("quote.base")} {formatAED(q.base)} · {t("quote.taxes")} {formatAED(q.taxes)} · {t("quote.fee")}{" "}
                      {formatAED(q.fee)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Section>

        <Section title={t("visa.processTitle")} icon={<ListOrdered className="text-gold-foreground" />}>
          <ol className="relative space-y-5">
            {data.visaSteps.map((s, i) => (
              <li key={s.id} className="relative flex gap-4">
                {i < data.visaSteps.length - 1 && (
                  <span className="absolute left-[17px] top-9 h-[calc(100%-8px)] w-0.5 bg-gold" aria-hidden />
                )}
                <span className="z-10 grid size-9 shrink-0 place-items-center rounded-full bg-gold font-display text-sm font-bold text-gold-foreground">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <p className="font-bold leading-tight">{td(s.title)}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{td(s.description)}</p>
                  {s.duration && (
                    <span className="mt-1.5 inline-block rounded-full border border-gold px-2 py-0.5 text-[11px] font-bold">
                      {td(s.duration)}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title={t("visa.trackerTitle")} icon={<Radar className="text-emerald" />}>
          <div className="space-y-4">
            <StageTracker category="visa" stage={-1} />
            <TrackLookup placeholder="MGB-VIS-XXXX" />
          </div>
        </Section>

        <Section title={t("visa.docsTitle")} icon={<CheckSquare className="text-emerald" />}>
          <ul className="space-y-2">
            {docs.map((d, i) => (
              <li key={d}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition hover:bg-muted">
                  <Checkbox
                    checked={!!checked[i]}
                    onCheckedChange={(v) => setChecked((c) => ({ ...c, [i]: v === true }))}
                    className="mt-0.5"
                  />
                  <span className={checked[i] ? "text-sm text-muted-foreground line-through" : "text-sm"}>{d}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-semibold text-emerald">
            {Object.values(checked).filter(Boolean).length} / {docs.length}
          </p>
        </Section>

        <BookingForm
          category="visa"
          draftKey="visa"
          path="/visa"
          title={t("visa.formTitle")}
          icon={<ClipboardList className="text-gold-foreground" />}
          fields={[
            {
              name: "type",
              label: t("visa.visaType"),
              type: "select",
              required: true,
              options: data.visaPrices.map((p) => ({ value: p.type, label: td(p.type) })),
            },
            { name: "nationality", label: t("visa.nationality"), required: true, placeholder: "Ethiopian" },
            { name: "passport", label: t("visa.passportNo"), required: true },
            { name: "date", label: t("visa.date"), type: "date" },
            { name: "notes", label: t("common.notes"), type: "textarea" },
          ]}
          quote={(v) => {
            const p = data.visaPrices.find((x) => x.type === v["type"]);
            return p ? visaQuote(p, express, data.settings) : makeQuote(0, 0, 0);
          }}
          details={(v) => [
            { label: t("visa.visaType"), value: td(v["type"] ?? "") },
            { label: t("visa.speed"), value: express ? t("visa.express") : t("visa.standard") },
            { label: t("visa.nationality"), value: v["nationality"] ?? "" },
            { label: t("visa.passportNo"), value: v["passport"] ?? "" },
            { label: t("visa.date"), value: v["date"] ?? "" },
            { label: t("common.notes"), value: v["notes"] ?? "" },
          ]}
        />
        <p className="px-1 text-xs text-muted-foreground">{t("common.indicative")}</p>
      </div>
    </div>
  );
}
