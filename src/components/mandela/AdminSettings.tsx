import { Save, Undo2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/i18n";
import { paymentSettingsSchema, type PaymentSettings } from "@/lib/payment-settings";
import { useAppData } from "@/lib/store";
import { Section } from "./PageHeader";

type TextKey = { [K in keyof PaymentSettings]: PaymentSettings[K] extends string ? K : never }[keyof PaymentSettings];
type NumberKey = { [K in keyof PaymentSettings]: PaymentSettings[K] extends number ? K : never }[keyof PaymentSettings];

export function AdminSettings() {
  const { t } = useI18n();
  const { data, update } = useAppData();
  const [draft, setDraft] = useState<PaymentSettings>(() => paymentSettingsSchema.parse(data.settings));
  const [errors, setErrors] = useState<string[]>([]);
  const dirty = JSON.stringify(draft) !== JSON.stringify(paymentSettingsSchema.parse(data.settings));

  const textField = (key: TextKey, label = t(`admin.fields.${key}`)) => (
    <div key={key} className="space-y-1.5">
      <Label htmlFor={`setting-${key}`}>{label}</Label>
      <Input id={`setting-${key}`} value={draft[key]} aria-invalid={errors.includes(key)}
        onChange={(e) => setDraft((prev) => ({ ...prev, [key]: e.target.value }))} />
    </div>
  );
  const numberField = (key: NumberKey, label = t(`admin.fields.${key}`)) => (
    <div key={key} className="space-y-1.5">
      <Label htmlFor={`setting-${key}`}>{label}</Label>
      <Input id={`setting-${key}`} type="number" min={key === "sarPerAed" || key === "kwdPerAed" ? "0.000001" : "0"}
        max={key === "cargoTaxPercent" ? "100" : undefined} step="any" required
        value={Number.isNaN(draft[key]) ? "" : draft[key]} aria-invalid={errors.includes(key)}
        onChange={(e) => setDraft((prev) => ({ ...prev, [key]: e.target.value === "" ? NaN : Number(e.target.value) }))} />
    </div>
  );

  return (
    <form className="space-y-4" onSubmit={(e) => {
      e.preventDefault();
      const result = paymentSettingsSchema.safeParse(draft);
      if (!result.success) { setErrors(result.error.issues.map((issue) => String(issue.path[0] ?? ""))); return; }
      update((prev) => ({ settings: { ...prev.settings, ...result.data } }));
      setErrors([]);
      toast.success(t("admin.saved"));
    }}>
      <h2 className="text-lg font-bold">{t("ownerSettings.title")}</h2>
      <p className="text-sm text-muted-foreground">{t("admin.subtitle")}</p>
      <Section title={t("admin.supportSettings")}>
        <div className="space-y-4">
          {textField("whatsappNumber")}
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="setting-floatingSupport" className="leading-relaxed">{t("admin.floating")}</Label>
            <Switch id="setting-floatingSupport" checked={draft.floatingSupport} onCheckedChange={(value) => setDraft((prev) => ({ ...prev, floatingSupport: value }))} />
          </div>
        </div>
      </Section>
      <Section title={t("admin.bankSettings")}>
        <div className="space-y-4">{(["bankName", "accountName", "accountNumber", "iban", "mobileMoney"] as const).map((key) => textField(key))}</div>
      </Section>
      <Section title={t("ownerSettings.remittance")}>
        <div className="space-y-4">
          {textField("remitName", t("gcc.fullName"))}
          {textField("remitCountry", t("gcc.country"))}
          {textField("remitCity", t("gcc.city"))}
          {textField("remitPhone", t("gcc.phone"))}
        </div>
      </Section>
      <Section title={t("ownerSettings.rates")}>
        <div className="space-y-4">
          {numberField("sarPerAed", t("ownerSettings.sar"))}
          {numberField("kwdPerAed", t("ownerSettings.kwd"))}
          <p className="text-xs leading-relaxed text-muted-foreground">{t("ownerSettings.rateNote")}</p>
        </div>
      </Section>
      <Section title={t("admin.feeSettings")}>
        <div className="space-y-4">{(["flightServiceFee", "visaServiceFee", "cargoServiceFee", "urgentFlightFee", "expressVisaFee", "cargoTaxPercent"] as const).map((key) => numberField(key))}</div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t("ownerSettings.feeNote")}</p>
      </Section>
      <Section title={t("admin.security")}>
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="setting-twoFactor" className="leading-relaxed">{t("admin.twoFactor")}</Label>
            <Switch id="setting-twoFactor" checked={draft.twoFactor} onCheckedChange={(value) => setDraft((prev) => ({ ...prev, twoFactor: value }))} />
          </div>
          {draft.twoFactor && textField("secondCode", t("admin.secondCodeLabel"))}
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="setting-splitPayments" className="leading-relaxed">{t("admin.splitPayments")}</Label>
            <Switch id="setting-splitPayments" checked={draft.splitPayments} onCheckedChange={(value) => setDraft((prev) => ({ ...prev, splitPayments: value }))} />
          </div>
          {draft.splitPayments && <p className="text-xs leading-relaxed text-muted-foreground">{t("admin.splitPaymentsNote")}</p>}
        </div>
      </Section>
      {errors.length > 0 && <p role="alert" className="text-sm font-semibold text-destructive">{t("ownerSettings.invalid")}</p>}
      {dirty && <p role="status" className="text-xs font-semibold text-muted-foreground">{t("ownerSettings.unsaved")}</p>}
      <div className="flex flex-wrap gap-2 pb-4 pr-9">
        <Button type="submit" variant="emerald" disabled={!dirty}><Save />{t("admin.save")}</Button>
        <Button type="button" variant="outline" className="h-auto min-h-10 whitespace-normal" disabled={!dirty} onClick={() => {
          setDraft(paymentSettingsSchema.parse(data.settings)); setErrors([]);
        }}><Undo2 />{t("ownerSettings.discard")}</Button>
      </div>
    </form>
  );
}