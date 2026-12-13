import { createFileRoute } from "@tanstack/react-router";
import { Box, Calculator, CircleCheck, ClipboardList, PackageSearch, ShieldAlert, Truck } from "lucide-react";
import { useState } from "react";

import { BookingForm, splitMulti } from "@/components/mandela/BookingForm";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { QuoteBreakdown } from "@/components/mandela/QuoteBreakdown";
import { Segmented } from "@/components/mandela/Segmented";
import { TrackLookup } from "@/components/mandela/TrackLookup";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useI18n } from "@/i18n";
import { billableKg, cargoQuote, formatAED } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/cargo")({
  head: () => ({
    meta: [
      { title: "Cargo & Shipping to Ethiopia — Mandela Apps" },
      {
        name: "description",
        content:
          "Express air cargo or standard economy: itemized price per kg, prohibited items checklist and a QR legal trade manifest.",
      },
      { property: "og:title", content: "Cargo & Shipping — Mandela Apps" },
      { property: "og:description", content: "Itemized cargo prices per kg, tracking and a verified trade manifest." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CargoPage,
});

function CargoPage() {
  const { t, td, tl } = useI18n();
  const { data } = useAppData();
  const { cargo, settings } = data;
  const [kg, setKg] = useState(10);
  const [tier, setTier] = useState<"express" | "standard">("standard");
  const quote = cargoQuote(kg, tier, cargo, settings);
  const rate = tier === "express" ? cargo.expressRatePerKg : cargo.standardRatePerKg;
  const days = tier === "express" ? cargo.expressDays : cargo.standardDays;
  const allowed = tl("cargo.allowed");
  const prohibited = tl("cargo.restricted");
  const weight = Number.isFinite(kg) ? kg : 0;

  return (
    <div>
      <PageHeader icon={<Box />} title={t("cargo.title")} subtitle={t("cargo.subtitle")} tone="emerald" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("cargo.calculator")} icon={<Calculator className="text-emerald" />}>
          <div className="space-y-4">
            <Segmented
              label={t("cargo.tier")}
              value={tier}
              onChange={setTier}
              options={[
                { value: "express", label: t("cargo.express"), hint: td(cargo.expressDays) },
                { value: "standard", label: t("cargo.standard"), hint: td(cargo.standardDays) },
              ]}
            />
            <div>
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
                  className="h-12 w-28 rounded-xl bg-card text-center font-display text-lg font-bold"
                />
                <Slider
                  value={[Math.min(weight, 100)]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={(v) => setKg(v[0] ?? 0)}
                  className="flex-1"
                  aria-label={t("cargo.weight")}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl border p-3">
                <p className="text-muted-foreground">{t("cargo.rate")}</p>
                <p className="mt-0.5 font-bold">
                  {formatAED(rate)} <span className="font-normal">{t("cargo.perKg")}</span>
                </p>
                <p className="text-muted-foreground">
                  {t("cargo.billable")}: {billableKg(weight, cargo.minKg)} kg
                </p>
              </div>
              <div className="rounded-xl border p-3">
                <p className="flex items-center gap-1 text-muted-foreground">
                  <Truck className="size-3.5" />
                  {t("cargo.delivery")}
                </p>
                <p className="mt-0.5 font-bold">{td(days)}</p>
                {cargo.minKg > 0 && <p className="text-muted-foreground">{t("cargo.minimum", { kg: cargo.minKg })}</p>}
              </div>
            </div>
            <QuoteBreakdown quote={quote} />
          </div>
        </Section>

        <Section title={t("cargo.trackTitle")} icon={<PackageSearch className="text-emerald" />}>
          <TrackLookup placeholder="MGB-CRG-XXXX" />
        </Section>

        <Section title={t("cargo.allowedTitle")} icon={<CircleCheck className="text-emerald" />}>
          <ul className="flex flex-wrap gap-2">
            {allowed.map((item) => (
              <li key={item} className="rounded-full border border-emerald px-3 py-1.5 text-xs font-semibold text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <BookingForm
          category="cargo"
          draftKey="cargo"
          path="/cargo"
          title={t("cargo.formTitle")}
          icon={<ClipboardList className="text-emerald" />}
          fields={[
            { name: "senderId", label: t("cargo.senderId"), required: true },
            { name: "from", label: t("cargo.fromCity"), required: true, placeholder: "Dubai" },
            { name: "receiverName", label: t("cargo.receiverName"), required: true },
            { name: "receiverId", label: t("cargo.receiverId"), required: true },
            { name: "receiverPhone", label: t("cargo.receiverPhone"), type: "tel", required: true },
            { name: "to", label: t("cargo.toCity"), required: true, placeholder: "Addis Ababa" },
            { name: "categories", label: t("cargo.categories"), type: "chips", required: true, options: allowed },
            { name: "declared", label: t("cargo.declaredValue"), type: "number", required: true },
            { name: "items", label: t("cargo.items"), type: "textarea" },
            { name: "prohibited", label: t("cargo.prohibitedTitle"), type: "checklist", required: true, options: prohibited },
          ]}
          before={
            <p className="flex items-start gap-2 rounded-xl border border-flag-red bg-card p-3 text-xs font-semibold">
              <ShieldAlert className="size-4 shrink-0 text-flag-red" />
              {t("cargo.prohibitedConfirm")}
            </p>
          }
          quote={() => quote}
          validate={(v) => {
            if (splitMulti(v["categories"]).length === 0) return `${t("cargo.categories")} *`;
            if (splitMulti(v["prohibited"]).length < prohibited.length) return t("cargo.prohibitedError");
            return null;
          }}
          details={(v) => [
            { label: t("cargo.tier"), value: `${tier === "express" ? t("cargo.express") : t("cargo.standard")} (${td(days)})` },
            { label: t("cargo.weight"), value: `${weight} kg` },
            { label: t("cargo.fromCity"), value: v["from"] ?? "" },
            { label: t("cargo.toCity"), value: v["to"] ?? "" },
            { label: t("cargo.items"), value: v["items"] ?? "" },
          ]}
          buildManifest={(v) => ({
            senderName: v["name"] ?? "",
            senderId: v["senderId"] ?? "",
            receiverName: v["receiverName"] ?? "",
            receiverId: v["receiverId"] ?? "",
            receiverPhone: v["receiverPhone"] ?? "",
            categories: splitMulti(v["categories"]),
            declaredValue: Number(v["declared"]) || 0,
            weightKg: weight,
            tier,
            prohibitedConfirmed: true,
          })}
        />
      </div>
    </div>
  );
}
