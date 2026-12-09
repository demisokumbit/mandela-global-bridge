import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Check, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { useFormDraft } from "@/lib/drafts";
import {
  formatAED,
  generateCode,
  whatsappUrl,
  type Booking,
  type CargoManifest,
  type Category,
  type DetailRow,
  type Quote,
} from "@/lib/mandela";
import { useAppData } from "@/lib/store";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { Section } from "./PageHeader";
import { QuoteBreakdown } from "./QuoteBreakdown";

export interface BookingField {
  name: string;
  label: string;
  type?: "text" | "tel" | "number" | "date" | "textarea" | "select" | "chips" | "checklist";
  required?: boolean;
  options?: (string | { value: string; label: string })[];
  placeholder?: string;
}

const SEP = "|";
const optionValue = (option: string | { value: string; label: string }) =>
  typeof option === "string" ? option : option.value;
const optionLabel = (option: string | { value: string; label: string }) =>
  typeof option === "string" ? option : option.label;
export const splitMulti = (v: string | undefined) => (v ? v.split(SEP).filter(Boolean) : []);

const selectClass =
  "flex h-11 w-full rounded-xl border border-input bg-card px-3 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function BookingForm({
  category,
  draftKey,
  path,
  title,
  icon,
  fields,
  initial = {},
  quote,
  details,
  validate,
  buildManifest,
  before,
  sync,
}: {
  category: Category;
  draftKey: string;
  path: string;
  title: string;
  icon?: ReactNode;
  fields: BookingField[];
  initial?: Record<string, string>;
  quote: (values: Record<string, string>) => Quote;
  details: (values: Record<string, string>) => DetailRow[];
  validate?: (values: Record<string, string>) => string | null;
  buildManifest?: (values: Record<string, string>) => CargoManifest;
  before?: ReactNode;
  /** Values pushed into the form from outside (e.g. the airline tapped on a card). */
  sync?: Record<string, string>;
}) {
  const { t } = useI18n();
  const { data, update } = useAppData();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const draft = useFormDraft(
    draftKey,
    { name: "", phone: "", thirdParty: "", payerName: "", payerPhone: "", ...initial },
    { path, title },
  );
  const v = draft.values;
  const syncKey = JSON.stringify(sync ?? {});
  const setDraftValues = draft.setValues;
  useEffect(() => {
    const s = JSON.parse(syncKey) as Record<string, string>;
    if (Object.values(s).some(Boolean)) setDraftValues((prev) => ({ ...prev, ...s }));
  }, [syncKey, setDraftValues]);
  const q = quote(v);

  const submit = () => {
    const problem = validate?.(v) ?? null;
    if (problem) {
      setError(problem);
      return;
    }
    if (q.total <= 0) return;
    const now = new Date().toISOString();
    const code = generateCode(category, data.bookings.map((b) => b.code));
    const third = v["thirdParty"] === "yes";
    const booking: Booking = {
      id: crypto.randomUUID(),
      code,
      category,
      status: "pending_payment",
      createdAt: now,
      updatedAt: now,
      traveler: { name: (v["name"] ?? "").trim(), phone: (v["phone"] ?? "").trim() },
      ...(third ? { payer: { name: (v["payerName"] ?? "").trim(), phone: (v["payerPhone"] ?? "").trim() } } : {}),
      details: details(v).filter((d) => d.value.trim()),
      quote: q,
      stage: 0,
      source: "self",
      ...(buildManifest ? { manifest: buildManifest(v) } : {}),
    };
    update((prev) => ({ bookings: [booking, ...prev.bookings], myCodes: [code, ...prev.myCodes] }));

    const lines = [
      `*${t("common.requestHeader")}*`,
      `*${t(`booking.categories.${category}`)} — ${code}*`,
      "",
      `• ${t("common.fullName")}: ${booking.traveler.name}`,
      `• ${t("common.phone")}: ${booking.traveler.phone}`,
      ...(booking.payer
        ? [`• ${t("booking.payerName")}: ${booking.payer.name}`, `• ${t("booking.payerPhone")}: ${booking.payer.phone}`]
        : []),
      ...booking.details.map((d) => `• ${d.label}: ${d.value}`),
      "",
      `${t("quote.base")}: ${formatAED(q.base)}`,
      `${t("quote.taxes")}: ${formatAED(q.taxes)}`,
      `${t("quote.fee")}: ${formatAED(q.fee)}`,
      `*${t("quote.total")}: ${formatAED(q.total)}*`,
    ];
    window.open(whatsappUrl(lines.join("\n"), data.settings.whatsappNumber), "_blank", "noopener");
    draft.clear();
    toast.success(t("booking.created", { code }));
    void navigate({ to: "/pay/$code", params: { code } });
  };

  const renderField = (f: BookingField) => {
    const id = `${draftKey}-${f.name}`;
    const value = v[f.name] ?? "";
    const set = (val: string) => {
      setError(null);
      draft.set(f.name, val);
    };
    if (f.type === "chips" || f.type === "checklist") {
      const selected = splitMulti(value);
      const toggle = (o: string) =>
        set((selected.includes(o) ? selected.filter((s) => s !== o) : [...selected, o]).join(SEP));
      return (
        <fieldset key={f.name} className="space-y-2">
          <legend className="mb-1.5 text-sm font-semibold">
            {f.label}
            {f.required && <span className="text-flag-red"> *</span>}
          </legend>
          {f.type === "chips" ? (
            <div className="flex flex-wrap gap-2">
              {f.options?.map((o) => {
                const value = optionValue(o);
                const on = selected.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(value)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border-2 px-3 py-1.5 text-xs font-semibold transition",
                      on ? "border-emerald bg-emerald text-emerald-foreground" : "border-border bg-card text-foreground",
                    )}
                  >
                    {on && <Check className="size-3.5" />}
                    {optionLabel(o)}
                  </button>
                );
              })}
            </div>
          ) : (
            <ul className="space-y-1.5">
              {f.options?.map((o) => {
                const value = optionValue(o);
                return (
                  <li key={value}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border bg-card p-2.5 text-sm">
                      <Checkbox checked={selected.includes(value)} onCheckedChange={() => toggle(value)} className="mt-0.5" />
                      <span className={selected.includes(value) ? "font-semibold" : ""}>{optionLabel(o)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </fieldset>
      );
    }
    return (
      <div key={f.name} className="space-y-1.5">
        <Label htmlFor={id} className="text-sm font-semibold">
          {f.label}
          {f.required && <span className="text-flag-red"> *</span>}
        </Label>
        {f.type === "textarea" ? (
          <Textarea
            id={id}
            value={value}
            required={f.required}
            placeholder={f.placeholder}
            onChange={(e) => set(e.target.value)}
            className="min-h-20 rounded-xl bg-card text-base"
          />
        ) : f.type === "select" ? (
          <select id={id} value={value} required={f.required} onChange={(e) => set(e.target.value)} className={selectClass}>
            <option value="" disabled>
              {t("common.select")}
            </option>
            {f.options?.map((o) => (
              <option key={optionValue(o)} value={optionValue(o)}>
                {optionLabel(o)}
              </option>
            ))}
          </select>
        ) : (
          <Input
            id={id}
            type={f.type ?? "text"}
            inputMode={f.type === "tel" ? "tel" : f.type === "number" ? "decimal" : undefined}
            value={value}
            required={f.required}
            placeholder={f.placeholder}
            onChange={(e) => set(e.target.value)}
            className="h-11 rounded-xl bg-card text-base"
          />
        )}
      </div>
    );
  };

  const third = v["thirdParty"] === "yes";

  return (
    <Section title={title} icon={icon}>
      {draft.restored && (
        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-gold bg-gold-soft px-3 py-2 text-xs font-semibold">
          <span>{t("common.draftRestored")}</span>
          <button type="button" onClick={draft.clear} className="inline-flex items-center gap-1 underline">
            <RotateCcw className="size-3" />
            {t("common.discardDraft")}
          </button>
        </div>
      )}
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        {before}
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t("booking.traveler")}</p>
        {renderField({ name: "name", label: t("common.fullName"), required: true })}
        {renderField({ name: "phone", label: t("common.phone"), type: "tel", required: true })}
        {fields.map(renderField)}

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border bg-muted p-3 text-sm font-semibold">
          <Checkbox
            checked={third}
            onCheckedChange={(c) => draft.set("thirdParty", c === true ? "yes" : "")}
            className="mt-0.5"
          />
          {t("booking.thirdParty")}
        </label>
        {third && (
          <div className="space-y-4 rounded-xl border-l-4 border-gold pl-3">
            {renderField({ name: "payerName", label: t("booking.payerName"), required: true })}
            {renderField({ name: "payerPhone", label: t("booking.payerPhone"), type: "tel", required: true })}
          </div>
        )}

        <QuoteBreakdown quote={q} />
        {error && (
          <p role="alert" className="rounded-xl border border-flag-red bg-flag-red-soft p-3 text-sm font-semibold text-flag-red">
            {error}
          </p>
        )}
        <p className="text-center text-[11px] text-muted-foreground">{t("common.autosaved")}</p>
        <Button type="submit" variant="whatsapp" size="xl" className="w-full whitespace-normal" disabled={q.total <= 0}>
          <WhatsAppIcon />
          {t("booking.createCode")}
        </Button>
      </form>
    </Section>
  );
}
