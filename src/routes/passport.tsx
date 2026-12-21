import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeDollarSign, CalendarDays, CheckSquare, ClipboardList, Flag, Radar, RotateCw, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";

import { Checklist } from "@/components/mandela/Checklist";
import { PassportIcon } from "@/components/mandela/icons";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { WhatsAppForm } from "@/components/mandela/WhatsAppForm";
import { useI18n } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/passport")({
  head: () =>
    pageHead(
      "Ethiopian Passport New & Renewal — Mandela Global Bridge",
      "Official guide for a new Ethiopian passport or renewal: guidelines, required documents checklist, appointment booking and online application form.",
    ),
  component: PassportPage,
});

function PassportPage() {
  const { t, tl } = useI18n();
  const newSteps = tl<string>("passport.newSteps");
  const renewSteps = tl<string>("passport.renewSteps");
  const stages = tl<string>("passport.stages");

  return (
    <div>
      <PageHeader icon={<PassportIcon />} title={t("passport.title")} subtitle={t("passport.subtitle")} tone="gold" />
      <div className="-mt-5 space-y-4 px-4">
        <div role="alert" className="flex gap-3 rounded-3xl border-2 border-flag-red bg-card p-4 shadow-card">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-flag-red text-flag-red-foreground">
            <TriangleAlert className="size-5" />
          </span>
          <div>
            <p className="font-bold">{t("passport.scamTitle")}</p>
            <p className="mt-1 text-sm text-foreground">{t("passport.scamText")}</p>
          </div>
        </div>

        <Section title={t("passport.newTitle")} icon={<Flag className="text-gold-foreground" />}>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            {newSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Section>

        <Section title={t("passport.renewTitle")} icon={<RotateCw className="text-emerald" />}>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            {renewSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Section>

        <Section title={t("passport.docsTitle")} icon={<CheckSquare className="text-emerald" />}>
          <div className="space-y-5">
            <Checklist titleKey={t("passport.docsNewTitle")} listKey="passport.docsNew" storageKey="mandela.passportChecklistNew" />
            <Checklist titleKey={t("passport.docsRenewTitle")} listKey="passport.docsRenew" storageKey="mandela.passportChecklistRenew" />
          </div>
        </Section>

        <Section title={t("passport.feesTitle")} icon={<BadgeDollarSign className="text-flag-red" />}>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-between gap-3 rounded-xl border p-3">
              <span className="font-semibold">{t("passport.feeNew")}</span>
              <span className="font-display font-extrabold">{t("passport.feeNewPrice")}</span>
            </li>
            <li className="flex items-center justify-between gap-3 rounded-xl border p-3">
              <span className="font-semibold">{t("passport.feeNewUrgent")}</span>
              <span className="font-display font-extrabold">{t("passport.feeNewUrgentPrice")}</span>
            </li>
            <li className="flex items-center justify-between gap-3 rounded-xl border border-gold bg-gold-soft p-3">
              <span className="font-semibold">{t("passport.feeService")}</span>
              <span className="font-display font-extrabold">{t("quote.fee")}</span>
            </li>
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">{t("passport.processingNote")}</p>
        </Section>

        <Section title={t("passport.apptTitle")} icon={<CalendarDays className="text-gold-foreground" />}>
          <p className="mb-3 text-sm text-muted-foreground">{t("passport.apptText")}</p>
          <WhatsAppForm
            title={t("passport.apptTitle")}
            subject={t("passport.apptTitle")}
            fields={[
              {
                name: "office",
                label: t("passport.apptOffice"),
                type: "select",
                required: true,
                options: [t("passport.officeAddis"), t("passport.officeBranch"), t("passport.officeConsulate")],
              },
              { name: "date", label: t("passport.apptDate"), type: "date", required: true },
              {
                name: "time",
                label: t("passport.apptSlots"),
                type: "select",
                required: true,
                options: [t("passport.apptMorning"), t("passport.apptAfternoon")],
              },
            ]}
          />
        </Section>

        <Section title={t("passport.formTitle")} icon={<ClipboardList className="text-gold-foreground" />}>
          <p className="mb-3 text-sm text-muted-foreground">{t("passport.formText")}</p>
          <WhatsAppForm
            title={t("passport.formTitle")}
            subject={t("passport.formTitle")}
            fields={[
              {
                name: "type",
                label: t("passport.applyType"),
                type: "select",
                required: true,
                options: [t("passport.applyNew"), t("passport.applyRenew")],
              },
              {
                name: "reason",
                label: t("passport.applyReason"),
                type: "select",
                required: true,
                options: [t("passport.reasonTravel"), t("passport.reasonExpired"), t("passport.reasonExpiring"), t("passport.reasonLost")],
              },
              { name: "appointment", label: t("passport.appointment"), placeholder: t("passport.officeAddis") },
            ]}
          />
        </Section>

        <Section title={t("passport.trackTitle")} icon={<Radar className="text-emerald" />}>
          <p className="mb-3 text-sm text-muted-foreground">{t("passport.trackText")}</p>
          <p className="mb-2 text-sm font-bold">{t("passport.stagesTitle")}</p>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm">
            {stages.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <Link to="/track" className="mt-3 block text-xs font-bold text-emerald">
            {t("track.title")} →
          </Link>
        </Section>
      </div>
    </div>
  );
}
