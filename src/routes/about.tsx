import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenText, Handshake, Info, MessageCircle, ShieldCheck, UserCheck } from "lucide-react";

import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { whatsappUrl } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/about")({
  head: () => ({
    title: "About & Full Platform Guide — Mandela Global Bridge",
    meta: [
      {
        name: "description",
        content:
          "Full guide to Mandela Global Bridge: the transparent, anti-scam bridge between Ethiopia & the UAE. Visa tracking, passport booking, flight comparisons, cargo tracking, verified agent IDs, 3-way digital contracts, split-payment anti-fraud rules and how Advisor payouts work.",
      },
      { property: "og:title", content: "About & Full Platform Guide — Mandela Global Bridge" },
      {
        property: "og:description",
        content:
          "The transparent, anti-scam bridge between Ethiopia & the UAE. Every feature explained: visas, passports, flights, cargo, verified agents, digital contracts and anti-fraud payments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t, tl } = useI18n();
  const { data } = useAppData();
  const mission = tl<string>("about.mission");
  const advisor = tl<string>("about.advisor");
  const features = [
    { key: "visa", icon: <ShieldCheck className="text-emerald" /> },
    { key: "passport", icon: <BookOpenText className="text-gold" /> },
    { key: "flights", icon: <Info className="text-flag-red" /> },
    { key: "cargo", icon: <Info className="text-emerald" /> },
    { key: "verify", icon: <ShieldCheck className="text-gold" /> },
    { key: "contracts", icon: <Handshake className="text-emerald" /> },
    { key: "split", icon: <ShieldCheck className="text-flag-red" /> },
  ] as const;

  return (
    <div>
      <PageHeader
        icon={<Info />}
        title={t("about.title")}
        subtitle={t("about.subtitle")}
        tone="charcoal"
      />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("about.missionTitle")} icon={<ShieldCheck className="text-emerald" />}>
          <div className="space-y-3">
            {mission.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Section>

        <Section title={t("about.featuresTitle")} icon={<Info className="text-gold" />}>
          <div className="space-y-5">
            {features.map(({ key, icon }) => {
              const steps = tl<string>(`about.features.${key}.steps`);
              return (
                <article key={key}>
                  <h3 className="flex items-center gap-2 text-sm font-bold [&_svg]:size-4">
                    {icon}
                    {t(`about.features.${key}.title`)}
                  </h3>
                  <ol className="mt-2 space-y-2">
                    {steps.map((s, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-relaxed">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-soft text-[10px] font-extrabold text-emerald">
                          {i + 1}
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </Section>

        <Section title={t("about.advisorTitle")} icon={<UserCheck className="text-emerald" />}>
          <div className="space-y-3">
            {advisor.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Section>

        <Section title={t("about.ctaTitle")} icon={<MessageCircle className="text-emerald" />}>
          <p className="text-sm">{t("about.cta")}</p>
          <Button variant="emerald" className="mt-3 w-full" asChild>
            <a
              href={whatsappUrl(t("app.supportMessage"), data.settings.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
          <Link
            to="/"
            className="mt-3 block text-center text-xs font-bold text-emerald"
          >
            {t("app.back")}
          </Link>
        </Section>
      </div>
    </div>
  );
}
