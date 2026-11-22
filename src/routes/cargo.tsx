import { createFileRoute } from "@tanstack/react-router";
import { Box, Calculator, CircleCheck, CircleX, ClipboardList, Truck } from "lucide-react";
import { useState } from "react";

import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { WhatsAppForm } from "@/components/mandela/WhatsAppForm";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useI18n } from "@/i18n";
import { cargoQuote, formatAED } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/cargo")({
  head: () => ({
    meta: [
      { title: "Cargo & Shipping to Ethiopia — Mandela Apps" },
      {
        name: "description",
        content: "Live price per kg calculator, allowed and restricted items, and a WhatsApp cargo form.",
      },
      { property: "og:title", content: "Cargo & Shipping — Mandela Apps" },
      { property: "og:description", content: "Calculate your cargo price per kg and book on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CargoPage,
});

function CargoPage() {
  const { t, tl } = useI18n();
  const { data } = useAppData();
  const { cargo } = data;
  const [kg, setKg] = useState(10);
  const total = cargoQuote(kg, "standard", cargo, data.settings).total;

  return (
    <div>
      <PageHeader icon={<Box />} title={t("cargo.title")} subtitle={t("cargo.subtitle")} tone="emerald" />
      <div className="-mt-4 space-y-4 px-4">
        <Section title={t("cargo.calculator")} icon={<Calculator className="text-emerald" />}>
          <label htmlFor="kg" className="text-sm font-semibold">
            {t("cargo.weight")}
          </label>
          <div className="mt-2 flex items-center gap-3">
            <Input
              id="kg"
              type="number"
              inputMode="decimal"
              min={0}
              step={0.5}
              value={Number.isFinite(kg) ? kg : ""}
              onChange={(e) => setKg(parseFloat(e.target.value))}
              className="h-12 w-28 rounded-xl text-center font-display text-lg font-bold"
            />
            <Slider
              value={[Number.isFinite(kg) ? Math.min(kg, 100) : 0]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => setKg(v[0] ?? 0)}
              className="flex-1"
              aria-label={t("cargo.weight")}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-muted p-3">
              <p className="text-muted-foreground">{t("cargo.rate")}</p>
              <p className="mt-0.5 font-bold">
                {formatAED(cargo.standardRatePerKg)} <span className="font-normal">{t("cargo.perKg")}</span>
              </p>
              {cargo.minKg > 0 && (
                <p className="text-muted-foreground">{t("cargo.minimum", { kg: cargo.minKg })}</p>
              )}
            </div>
            <div className="rounded-xl bg-muted p-3">
              <p className="flex items-center gap-1 text-muted-foreground">
                <Truck className="size-3.5" />
                {t("cargo.delivery")}
              </p>
              <p className="mt-0.5 font-bold">{cargo.standardDays}</p>
            </div>
          </div>
          <div className="bg-emerald-gradient mt-4 flex items-center justify-between rounded-2xl p-4 text-emerald-foreground">
            <span className="text-sm font-semibold">{t("cargo.estimate")}</span>
            <span aria-live="polite" className="font-display text-2xl font-extrabold">
              {formatAED(total)}
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{t("common.indicative")}</p>
        </Section>

        <div className="grid gap-4">
          <Section title={t("cargo.allowedTitle")} icon={<CircleCheck className="text-emerald" />}>
            <ul className="flex flex-wrap gap-2">
              {tl("cargo.allowed").map((item) => (
                <li key={item} className="rounded-full bg-emerald-soft px-3 py-1.5 text-xs font-semibold text-emerald">
                  {item}
                </li>
              ))}
            </ul>
          </Section>
          <Section title={t("cargo.restrictedTitle")} icon={<CircleX className="text-flag-red" />}>
            <ul className="flex flex-wrap gap-2">
              {tl("cargo.restricted").map((item) => (
                <li key={item} className="rounded-full bg-flag-red-soft px-3 py-1.5 text-xs font-semibold text-flag-red">
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <WhatsAppForm
          title={t("cargo.formTitle")}
          subject={t("cargo.title")}
          icon={<ClipboardList className="text-emerald" />}
          fields={[
            { name: "name", label: t("common.fullName"), required: true },
            { name: "phone", label: t("common.phone"), type: "tel", required: true },
            { name: "from", label: t("cargo.fromCity"), required: true, placeholder: "Dubai" },
            { name: "to", label: t("cargo.toCity"), required: true, placeholder: "Addis Ababa" },
            { name: "receiver", label: t("cargo.receiver") },
            { name: "items", label: t("cargo.items"), type: "textarea", required: true },
          ]}
          summary={
            <div className="flex items-center justify-between rounded-xl bg-emerald-soft p-3 text-sm text-emerald">
              <span>
                {t("cargo.weight")}: <b>{Number.isFinite(kg) ? kg : 0} kg</b>
              </span>
              <b>{formatAED(total)}</b>
            </div>
          }
          extraLines={() => [
            `• ${t("cargo.weight")}: ${Number.isFinite(kg) ? kg : 0} kg`,
            `• ${t("cargo.estimateLine")}: ${formatAED(total)} (${formatAED(cargo.standardRatePerKg)} ${t("cargo.perKg")})`,
          ]}
        />
      </div>
    </div>
  );
}
