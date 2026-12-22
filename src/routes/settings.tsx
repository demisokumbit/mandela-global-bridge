import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { BookOpenText, CreditCard, Languages, Settings, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Button } from "@/components/ui/button";
import { LANGUAGES, useI18n } from "@/i18n";
import { discardDraft, listDrafts } from "@/lib/drafts";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Language, privacy, refund policy and payment options."),
  component: SettingsPage,
});

function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  const { update } = useAppData();
  return (
    <div>
      <PageHeader icon={<Settings />} title={t("settings.title")} subtitle={t("settings.subtitle")} tone="charcoal" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("about.title")} icon={<BookOpenText className="text-emerald" />}>
          <p className="text-sm">{t("about.subtitle")}</p>
          <Button variant="outline" className="mt-3 w-full" asChild>
            <Link to="/about">
              <BookOpenText />
              {t("about.title")}
            </Link>
          </Button>
        </Section>
        <Section title={t("app.language")} icon={<Languages className="text-gold" />}>
          <div className="grid grid-cols-3 gap-2">
            {LANGUAGES.map((l) => (
              <button key={l.code} type="button" onClick={() => setLang(l.code)}
                className={cn("rounded-xl border-2 p-2 text-sm font-bold", lang === l.code ? "border-emerald" : "border-border")}>
                {l.name}
              </button>
            ))}
          </div>
        </Section>
        <Section title={t("settings.privacyTitle")} icon={<ShieldCheck className="text-emerald" />}>
          <p className="text-sm">{t("settings.privacyText")}</p>
        </Section>
        <Section title={t("settings.policiesTitle")}>
          <h3 className="text-sm font-bold">{t("settings.privacyPolicy")}</h3>
          <p className="mb-3 text-sm text-muted-foreground">{t("settings.privacyPolicyText")}</p>
          <h3 className="text-sm font-bold">{t("settings.refundPolicy")}</h3>
          <p className="text-sm text-muted-foreground">{t("settings.refundPolicyText")}</p>
        </Section>
        <Section title={t("settings.gatewaysTitle")} icon={<CreditCard className="text-flag-red" />}>
          <p className="text-sm">{t("settings.gatewaysText")}</p>
          <span className="mt-2 inline-flex rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-gold-foreground">{t("settings.comingSoon")}</span>
        </Section>
        <Button variant="outline" className="w-full text-destructive" onClick={() => {
          if (!window.confirm(t("settings.clearConfirm"))) return;
          listDrafts().forEach((d) => discardDraft(d.key));
          update({ myCodes: [] });
          toast.success(t("settings.cleared"));
        }}>
          <Trash2 />{t("settings.clearData")}
        </Button>
      </div>
    </div>
  );
}
