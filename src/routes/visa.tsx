import { createFileRoute } from "@tanstack/react-router";
import { BadgeDollarSign, CheckSquare, ClipboardList, ListOrdered } from "lucide-react";
import { useState } from "react";

import { PassportIcon } from "@/components/mandela/icons";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { WhatsAppForm } from "@/components/mandela/WhatsAppForm";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n";
import { formatAED, visaQuote } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/visa")({
  head: () => ({
    meta: [
      { title: "UAE Visa Processing — Mandela Apps" },
      {
        name: "description",
        content: "Step-by-step visa timeline, required documents checklist, prices and a WhatsApp visa form.",
      },
      { property: "og:title", content: "Visa Processing — Mandela Apps" },
      { property: "og:description", content: "Clear visa steps, honest prices, apply on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisaPage,
});

function VisaPage() {
  const { t, tl } = useI18n();
  const { data } = useAppData();
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const docs = tl("visa.docs");

  return (
    <div>
      <PageHeader icon={<PassportIcon />} title={t("visa.title")} subtitle={t("visa.subtitle")} tone="gold" />
      <div className="-mt-4 space-y-4 px-4">
        <Section title={t("visa.processTitle")} icon={<ListOrdered className="text-gold-foreground" />}>
          <ol className="relative space-y-5">
            {data.visaSteps.map((s, i) => (
              <li key={s.id} className="relative flex gap-4">
                {i < data.visaSteps.length - 1 && (
                  <span className="absolute left-[17px] top-9 h-[calc(100%-8px)] w-0.5 bg-gold/50" aria-hidden />
                )}
                <span className="bg-gold-gradient z-10 grid size-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-gold-foreground shadow-gold">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <p className="font-bold leading-tight">{s.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                  {s.duration && (
                    <span className="mt-1.5 inline-block rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-bold text-gold-foreground">
                      {s.duration}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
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

        <Section title={t("visa.pricesTitle")} icon={<BadgeDollarSign className="text-flag-red" />}>
          <ul className="divide-y">
            {data.visaPrices.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-bold">{p.type}</p>
                  <p className="text-xs text-muted-foreground">
                    {t("visa.processing")}: {p.processing}
                  </p>
                </div>
                <span className="shrink-0 font-display font-extrabold text-flag-red">{formatAED(visaQuote(p, false, data.settings).total)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">{t("common.indicative")}</p>
        </Section>

        <WhatsAppForm
          title={t("visa.formTitle")}
          subject={t("visa.title")}
          icon={<ClipboardList className="text-gold-foreground" />}
          fields={[
            { name: "name", label: t("common.fullName"), required: true },
            { name: "phone", label: t("common.phone"), type: "tel", required: true },
            {
              name: "type",
              label: t("visa.visaType"),
              type: "select",
              required: true,
              options: data.visaPrices.map((p) => `${p.type} (${formatAED(visaQuote(p, false, data.settings).total)})`),
            },
            { name: "nationality", label: t("visa.nationality"), required: true, placeholder: "Ethiopian" },
            { name: "passport", label: t("visa.passportNo") },
            { name: "date", label: t("visa.date"), type: "date" },
            { name: "notes", label: t("common.notes"), type: "textarea" },
          ]}
        />
      </div>
    </div>
  );
}
