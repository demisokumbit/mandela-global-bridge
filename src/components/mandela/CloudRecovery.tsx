import { AlertTriangle, ArchiveRestore, Database, ExternalLink, Files } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

import { Section } from "./PageHeader";

function RecoverySteps({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step} className="flex items-start gap-3 text-sm leading-relaxed">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald text-xs font-bold text-emerald-foreground">
            {index + 1}
          </span>
          <span className="min-w-0 break-words">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function CloudRecovery() {
  const { t, tl } = useI18n();
  return (
    <div className="space-y-4">
      <h2 className="flex items-center gap-2 text-lg font-bold"><ArchiveRestore className="size-5 text-emerald" />{t("recovery.title")}</h2>
      <p role="note" className="flex items-start gap-2 rounded-lg border border-gold p-4 text-sm leading-relaxed">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold" />
        <span>{t("recovery.localWarning")}</span>
      </p>

      <Section title={t("recovery.exportTitle")} icon={<Database className="text-emerald" />}>
        <RecoverySteps steps={tl<string>("recovery.exportSteps")} />
        <p className="mt-4 border-t pt-3 text-xs leading-relaxed text-muted-foreground">{t("recovery.exportNote")}</p>
      </Section>

      <Section title={t("recovery.restoreTitle")} icon={<ArchiveRestore className="text-emerald" />}>
        <p className="mb-4 border-l-4 border-destructive pl-3 text-sm font-semibold leading-relaxed">{t("recovery.restoreWarning")}</p>
        <RecoverySteps steps={tl<string>("recovery.restoreSteps")} />
        <p className="mt-4 border-t pt-3 text-xs leading-relaxed text-muted-foreground">{t("recovery.dailyNote")}</p>
      </Section>

      <Section title={t("recovery.filesTitle")} icon={<Files className="text-emerald" />}>
        <RecoverySteps steps={tl<string>("recovery.fileSteps")} />
        <p className="mt-4 border-l-4 border-destructive pl-3 text-sm font-semibold leading-relaxed">{t("recovery.fileWarning")}</p>
      </Section>

      <p className="text-xs leading-relaxed text-muted-foreground">{t("recovery.editorNote")}</p>
      <Button asChild variant="outline" className="h-auto min-h-11 w-full whitespace-normal">
        <a href="https://docs.lovable.dev/features/cloud" target="_blank" rel="noopener noreferrer">
          <ExternalLink />{t("recovery.docs")}
        </a>
      </Button>
    </div>
  );
}