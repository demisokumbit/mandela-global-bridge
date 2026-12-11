import { createFileRoute } from "@tanstack/react-router";
import { Box, Plane, Tags } from "lucide-react";

import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { PassportIcon } from "@/components/mandela/icons";
import { useI18n } from "@/i18n";
import { cargoQuote, flightQuote, formatAED, visaQuote } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/rates")({
  head: () => pageHead("Rates Gallery", "Public itemized prices for flights, cargo and visas: base cost, official taxes and service fee."),
  component: RatesPage,
});

function Row({ label, base, taxes, fee, total }: { label: string; base: number; taxes: number; fee: number; total: number }) {
  const { t } = useI18n();
  return (
    <li className="rounded-2xl border p-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-semibold">{label}</span>
        <span className="font-display font-bold">{formatAED(total)}</span>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">
        {t("quote.base")} {formatAED(base)} · {t("quote.taxes")} {formatAED(taxes)} · {t("quote.fee")} {formatAED(fee)}
      </p>
    </li>
  );
}

function RatesPage() {
  const { t, td } = useI18n();
  const { data } = useAppData();
  const { settings, cargo } = data;
  return (
    <div>
      <PageHeader icon={<Tags />} title={t("rates.title")} subtitle={t("rates.subtitle")} tone="emerald" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("rates.flights")} icon={<Plane className="text-flag-red" />}>
          <ul className="space-y-2">
            {data.airlines.map((a) => <Row key={a.id} label={a.name} {...flightQuote(a, { cabin: "economy", urgent: false }, settings)} />)}
          </ul>
        </Section>
        <Section title={t("rates.cargo")} icon={<Box className="text-emerald" />}>
          <ul className="space-y-2">
            <Row label={`${t("cargo.standard")} · 1 kg`} {...cargoQuote(1, "standard", { ...cargo, minKg: 0 }, settings)} />
            <Row label={`${t("cargo.express")} · 1 kg`} {...cargoQuote(1, "express", { ...cargo, minKg: 0 }, settings)} />
          </ul>
        </Section>
        <Section title={t("rates.visa")} icon={<PassportIcon className="text-gold" />}>
          <ul className="space-y-2">
            {data.visaPrices.map((p) => <Row key={p.id} label={td(p.type)} {...visaQuote(p, false, settings)} />)}
          </ul>
        </Section>
        <p className="px-1 text-xs text-muted-foreground">{t("common.indicative")}</p>
      </div>
    </div>
  );
}
