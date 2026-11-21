import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { whatsappUrl } from "@/lib/mandela";
import { WhatsAppIcon } from "./icons";
import { Section } from "./PageHeader";

export interface FormField {
  name: string;
  label: string;
  type?: "text" | "tel" | "number" | "date" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  defaultValue?: string;
  placeholder?: string;
}

const selectClass =
  "flex h-11 w-full rounded-xl border border-input bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function buildMessage(
  header: string,
  subject: string,
  rows: [string, string][],
  extra: string[] = [],
) {
  const lines = rows.filter(([, v]) => v.trim()).map(([k, v]) => `• ${k}: ${v.trim()}`);
  return [`*${header}*`, `*${subject}*`, "", ...lines, ...(extra.length ? ["", ...extra] : [])].join(
    "\n",
  );
}

export function WhatsAppForm({
  title,
  subject,
  fields,
  icon,
  extraLines,
  summary,
}: {
  title: string;
  subject: string;
  fields: FormField[];
  icon?: ReactNode;
  extraLines?: () => string[];
  summary?: ReactNode;
}) {
  const { t } = useI18n();

  return (
    <Section title={title} icon={icon}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const rows = fields.map(
            (f) => [f.label, String(fd.get(f.name) ?? "")] as [string, string],
          );
          const message = buildMessage(t("common.requestHeader"), subject, rows, extraLines?.());
          window.open(whatsappUrl(message), "_blank", "noopener");
        }}
      >
        {fields.map((f) => {
          const id = `f-${subject}-${f.name}`.replace(/\s+/g, "-");
          return (
            <div key={f.name} className="space-y-1.5">
              <Label htmlFor={id} className="text-sm font-semibold">
                {f.label}
                {f.required && <span className="text-flag-red"> *</span>}
              </Label>
              {f.type === "textarea" ? (
                <Textarea
                  id={id}
                  name={f.name}
                  required={f.required}
                  defaultValue={f.defaultValue}
                  placeholder={f.placeholder}
                  className="min-h-20 rounded-xl text-base"
                />
              ) : f.type === "select" ? (
                <select
                  id={id}
                  name={f.name}
                  required={f.required}
                  defaultValue={f.defaultValue ?? ""}
                  className={selectClass}
                >
                  <option value="" disabled>
                    {t("common.select")}
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id={id}
                  name={f.name}
                  type={f.type ?? "text"}
                  inputMode={f.type === "tel" ? "tel" : f.type === "number" ? "decimal" : undefined}
                  required={f.required}
                  defaultValue={f.defaultValue}
                  placeholder={f.placeholder}
                  className="h-11 rounded-xl text-base"
                />
              )}
            </div>
          );
        })}
        {summary}
        <Button type="submit" variant="whatsapp" size="xl" className="w-full">
          <WhatsAppIcon />
          {t("common.sendWhatsApp")}
        </Button>
      </form>
    </Section>
  );
}
