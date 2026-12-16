import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, ExternalLink, LocateFixed, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ImageUpload } from "@/components/mandela/ImageUpload";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { generateRef, type Report } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/transparency")({
  head: () => pageHead("Transparency Hub", "Transparent pricing, anonymous reports and links to official verification services."),
  component: TransparencyPage,
});

const PORTALS = [
  { key: "lmis", url: "https://forms.lmis.gov.et/uae-new/" },
  { key: "mols", url: "https://mols.gov.et/" },
  { key: "icp", url: "https://icp.gov.ae/en/" },
  { key: "gdrfa", url: "https://www.gdrfad.gov.ae/en/node/14321" },
  { key: "mohre", url: "https://www.mohre.gov.ae/en/" },
] as const;

const AIRLINES = [
  { name: "Ethiopian Airlines", url: "https://www.ethiopianairlines.com/book/manage/manage-booking" },
  { name: "Emirates", url: "https://www.emirates.com/english/manage-booking/" },
  { name: "Flydubai", url: "https://www.flydubai.com/en/book-and-manage/view-or-change-booking/" },
  { name: "Air Arabia", url: "https://www.airarabia.com/en/manage" },
] as const;

const selectClass = "flex h-11 w-full rounded-xl border border-input bg-card px-3 text-base text-foreground";

function TransparencyPage() {
  const { t, tl } = useI18n();
  const { update } = useAppData();
  const categories = tl<string>("transparency.categories");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [amount, setAmount] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [evidence, setEvidence] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [locationError, setLocationError] = useState(false);
  const [airline, setAirline] = useState(0);
  const selectedAirline = AIRLINES[airline] ?? AIRLINES[0];

  const submit = () => {
    const report: Report = {
      id: crypto.randomUUID(),
      ref: generateRef("MGB-RPT"),
      category,
      description: description.trim(),
      location: location.trim(),
      amount: amount.trim(),
      incidentDate,
      ...(evidence ? { evidence } : {}),
      ...(contact.trim() ? { contact: contact.trim() } : {}),
      createdAt: new Date().toISOString(),
      status: "new",
    };
    update((prev) => ({ reports: [report, ...prev.reports] }));
    setSubmitted(report.ref);
    setCategory("");
    setDescription("");
    setLocation("");
    setAmount("");
    setIncidentDate("");
    setEvidence("");
    setContact("");
    toast.success(t("transparency.submitted", { ref: report.ref }));
  };

  return (
    <div>
      <PageHeader icon={<ShieldCheck />} title={t("transparency.title")} subtitle={t("transparency.subtitle")} tone="emerald" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("transparency.pricingTitle")} icon={<BadgeCheck className="text-emerald" />}>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("transparency.pricingText")}</p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1.5 text-xs font-bold text-emerald">
            <ShieldCheck className="size-4" />{t("transparency.verificationBadge")}
          </p>
        </Section>

        <Section title={t("transparency.reportTitle")}>
          <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{t("transparency.reportText")}</p>
          <p className="mb-4 rounded-xl bg-muted p-3 text-xs leading-relaxed">{t("transparency.deviceNote")}</p>
          {submitted && (
            <div role="status" className="mb-4 rounded-2xl border border-emerald bg-emerald-soft p-4 text-sm">
              <p className="font-semibold">{t("transparency.submitted", { ref: submitted })}</p>
              <p className="mt-1 font-mono font-bold">{submitted}</p>
            </div>
          )}
          <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <div className="space-y-1.5">
              <Label htmlFor="report-category">{t("transparency.category")}</Label>
              <select id="report-category" required className={selectClass} value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="" disabled>{t("common.select")}</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-description">{t("transparency.description")}</Label>
              <Textarea id="report-description" required value={description} onChange={(event) => setDescription(event.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-location">{t("transparency.location")}</Label>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <Input id="report-location" required value={location} onChange={(event) => { setLocation(event.target.value); setLocationError(false); }} />
                <Button type="button" variant="outline" size="icon" aria-label={t("transparency.useLocation")} onClick={() => {
                  setLocationError(false);
                  if (!navigator.geolocation) { setLocationError(true); return; }
                  navigator.geolocation.getCurrentPosition(
                    (position) => setLocation(`${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`),
                    () => setLocationError(true),
                  );
                }}><LocateFixed /></Button>
              </div>
              {locationError && <p role="alert" className="text-xs font-semibold text-destructive">{t("transparency.locationError")}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="report-amount">{t("transparency.amount")}</Label>
                <Input id="report-amount" value={amount} onChange={(event) => setAmount(event.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="report-date">{t("transparency.incidentDate")}</Label>
                <Input id="report-date" type="date" value={incidentDate} onChange={(event) => setIncidentDate(event.target.value)} />
              </div>
            </div>
            <ImageUpload id="report-evidence" label={t("transparency.evidence")} value={evidence} onChange={setEvidence} />
            <div className="space-y-1.5">
              <Label htmlFor="report-contact">{t("transparency.contact")}</Label>
              <Input id="report-contact" value={contact} onChange={(event) => setContact(event.target.value)} />
              <p className="text-xs text-muted-foreground">{t("transparency.contactNote")}</p>
            </div>
            <Button type="submit" variant="emerald" size="xl" className="w-full whitespace-normal">{t("transparency.submit")}</Button>
          </form>
        </Section>

        <Section title={t("transparency.verifyTitle")} icon={<BadgeCheck className="text-gold" />}>
          <ul className="space-y-2">
            {PORTALS.map((portal) => (
              <li key={portal.key}>
                <a href={portal.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border p-3 text-sm font-semibold">
                  <span className="min-w-0 flex-1">{t(`transparency.portals.${portal.key}`)}</span>
                  <ExternalLink className="size-4 shrink-0 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("transparency.pnrTitle")}>
          <p className="mb-3 text-sm text-muted-foreground">{t("transparency.pnrNote")}</p>
          <Label htmlFor="pnr-airline">{t("booking.categories.flight")}</Label>
          <select id="pnr-airline" className={`${selectClass} mt-1.5`} value={airline} onChange={(event) => setAirline(Number(event.target.value))}>
            {AIRLINES.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
          </select>
          <Button asChild variant="outline" className="mt-3 w-full">
            <a href={selectedAirline.url} target="_blank" rel="noreferrer">{t("transparency.checkPnr")}<ExternalLink /></a>
          </Button>
        </Section>
      </div>
    </div>
  );
}
