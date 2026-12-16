import { createFileRoute } from "@tanstack/react-router";
import { HandHelping, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ImageUpload } from "@/components/mandela/ImageUpload";
import { WhatsAppIcon } from "@/components/mandela/icons";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { generateRef, whatsappUrl, type AssistedRequest, type Category } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/concierge")({
  head: () => pageHead("Fill it for me", "Ask the Mandela Global Bridge team to help complete your service request."),
  component: ConciergePage,
});

const selectClass = "flex h-11 w-full rounded-xl border border-input bg-card px-3 text-base text-foreground";

function ConciergePage() {
  const { t } = useI18n();
  const { data, update } = useAppData();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<Category>("flight");
  const [idImage, setIdImage] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!idImage) {
      setError(t("common.photoRequired"));
      return;
    }
    const request: AssistedRequest = {
      id: generateRef("MGB-HELP"),
      name: name.trim(),
      phone: phone.trim(),
      service,
      idImage,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      status: "new",
    };
    update((prev) => ({ assisted: [request, ...prev.assisted] }));
    const message = [
      `*${t("common.requestHeader")}*`,
      `*${t("concierge.title")} — ${request.id}*`,
      `• ${t("common.fullName")}: ${request.name}`,
      `• ${t("common.phone")}: ${request.phone}`,
      `• ${t("concierge.service")}: ${t(`booking.categories.${service}`)}`,
      ...(request.notes ? [`• ${t("common.notes")}: ${request.notes}`] : []),
      t("concierge.whatsappNote"),
    ].join("\n");
    window.open(whatsappUrl(message, data.settings.whatsappNumber), "_blank", "noopener");
    setSubmitted(request.id);
    setName("");
    setPhone("");
    setIdImage("");
    setNotes("");
    setError("");
    toast.success(t("concierge.done"));
  };

  return (
    <div>
      <PageHeader icon={<HandHelping />} title={t("concierge.title")} subtitle={t("concierge.subtitle")} tone="gold" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("concierge.title")} icon={<HandHelping className="text-gold" />}>
          <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{t("concierge.intro")}</p>
          <p className="mb-4 flex items-start gap-2 rounded-xl bg-muted p-3 text-xs leading-relaxed">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald" />
            {t("concierge.deviceNote")}
          </p>
          {submitted && (
            <div role="status" className="mb-4 rounded-2xl border border-emerald bg-emerald-soft p-4 text-sm">
              <p className="font-semibold">{t("concierge.done")}</p>
              <p className="mt-1 font-mono font-bold">{submitted}</p>
            </div>
          )}
          <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <div className="space-y-1.5">
              <Label htmlFor="concierge-name">{t("common.fullName")}</Label>
              <Input id="concierge-name" required value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="concierge-phone">{t("common.phone")}</Label>
              <Input id="concierge-phone" type="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="concierge-service">{t("concierge.service")}</Label>
              <select id="concierge-service" className={selectClass} value={service} onChange={(event) => setService(event.target.value as Category)}>
                {(["flight", "visa", "cargo", "job"] as const).map((category) => (
                  <option key={category} value={category}>{t(`booking.categories.${category}`)}</option>
                ))}
              </select>
            </div>
            <ImageUpload id="concierge-id" label={t("concierge.idPhoto")} value={idImage} onChange={(value) => { setIdImage(value); setError(""); }} required />
            <div className="space-y-1.5">
              <Label htmlFor="concierge-notes">{t("common.notes")}</Label>
              <Textarea id="concierge-notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
            </div>
            {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
            <Button type="submit" variant="whatsapp" size="xl" className="w-full whitespace-normal">
              <WhatsAppIcon />{t("concierge.send")}
            </Button>
          </form>
        </Section>
      </div>
    </div>
  );
}
