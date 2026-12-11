import { createFileRoute } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  Footprints,
  Globe2,
  MapPin,
  Wallet,
} from "lucide-react";

import { WhatsAppIcon } from "@/components/mandela/icons";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { WhatsAppForm, buildMessage } from "@/components/mandela/WhatsAppForm";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { whatsappUrl, type JobListing } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs & Agencies in the UAE — Mandela Apps" },
      {
        name: "description",
        content: "Step-by-step job guide, required documents, trusted portals (Indeed UAE, Ogram, MOHRE) and job registration.",
      },
      { property: "og:title", content: "Jobs & Agencies — Mandela Apps" },
      { property: "og:description", content: "Find work safely in the UAE and register via WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JobsPage,
});

const PORTALS = [
  { key: "indeed", name: "Indeed UAE", url: "https://ae.indeed.com" },
  { key: "ogram", name: "Ogram", url: "https://ogram.co" },
  { key: "mohre", name: "MOHRE", url: "https://www.mohre.gov.ae" },
] as const;

function JobsPage() {
  const { t, td, tl } = useI18n();
  const { data } = useAppData();
  const guide = tl<{ title: string; desc: string }>("jobs.guide");

  const apply = (j: JobListing) => {
    const msg = buildMessage(t("common.requestHeader"), t("jobs.title"), [
      [t("jobs.desiredJob"), j.title],
      [t("admin.fields.company"), j.company],
      [t("admin.fields.location"), j.location],
    ]);
    window.open(whatsappUrl(msg), "_blank", "noopener");
  };

  return (
    <div>
      <PageHeader
        icon={<BriefcaseBusiness className="text-gold" />}
        title={t("jobs.title")}
        subtitle={t("jobs.subtitle")}
        tone="charcoal"
      />
      <div className="-mt-4 space-y-4 px-4">
        <Section title={t("jobs.guideTitle")} icon={<Footprints className="text-gold-foreground" />}>
          <ol className="space-y-3">
            {guide.map((g, i) => (
              <li key={g.title} className="flex gap-3 rounded-2xl bg-muted p-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-charcoal font-display text-sm font-bold text-gold">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-bold">{g.title}</p>
                  <p className="text-xs text-muted-foreground">{g.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title={t("jobs.docsTitle")} icon={<FileCheck2 className="text-emerald" />}>
          <ul className="grid grid-cols-2 gap-2">
            {tl("jobs.docs").map((d) => (
              <li key={d} className="rounded-xl border bg-background p-2.5 text-xs font-semibold">
                {d}
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("jobs.portalsTitle")} icon={<Globe2 className="text-flag-red" />}>
          <ul className="space-y-2">
            {PORTALS.map((p) => (
              <li key={p.key}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border p-3 transition hover:border-gold"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-charcoal font-display text-xs font-bold text-gold">
                    {p.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-bold">{p.name}</span>
                    <span className="block text-xs text-muted-foreground">{t(`jobs.portals.${p.key}`)}</span>
                  </span>
                  <ExternalLink className="size-4 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("jobs.listingsTitle")} icon={<BriefcaseBusiness className="text-gold-foreground" />}>
          {data.jobs.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("jobs.noListings")}</p>
          ) : (
            <ul className="space-y-3">
              {data.jobs.map((j) => (
                <li key={j.id} className="rounded-2xl border p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold leading-tight">{td(j.title)}</p>
                    <span className="shrink-0 rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-bold text-gold-foreground">
                      {td(j.jobType)}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <p className="flex items-center gap-1.5"><Building2 className="size-3.5" />{td(j.company)}</p>
                    <p className="flex items-center gap-1.5"><MapPin className="size-3.5" />{j.location}</p>
                    <p className="flex items-center gap-1.5 font-semibold text-emerald"><Wallet className="size-3.5" />{j.salary}</p>
                  </div>
                  <Button variant="whatsapp" size="sm" className="mt-3 w-full" onClick={() => apply(j)}>
                    <WhatsAppIcon />
                    {t("jobs.apply")}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <WhatsAppForm
          title={t("jobs.formTitle")}
          subject={t("jobs.title")}
          icon={<ClipboardList className="text-gold-foreground" />}
          fields={[
            { name: "name", label: t("common.fullName"), required: true },
            { name: "phone", label: t("common.phone"), type: "tel", required: true },
            { name: "job", label: t("jobs.desiredJob"), required: true },
            { name: "exp", label: t("jobs.experience"), type: "number" },
            { name: "visa", label: t("jobs.visaStatus"), placeholder: "Visit / Employment / Cancelled" },
            { name: "city", label: t("jobs.location") },
            { name: "notes", label: t("common.notes"), type: "textarea" },
          ]}
        />
      </div>
    </div>
  );
}
