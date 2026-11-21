import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Box, BriefcaseBusiness, ChevronRight, Plane } from "lucide-react";
import type { ReactNode } from "react";

import { AdCarousel } from "@/components/mandela/AdCarousel";
import { PassportIcon, SunEmblem } from "@/components/mandela/icons";
import { toneClasses } from "@/components/mandela/tones";
import { useI18n } from "@/i18n";
import type { Tone } from "@/lib/mandela";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mandela Apps — Cargo, Flights, Visa & Jobs" },
      {
        name: "description",
        content:
          "Ship cargo to Ethiopia, compare flights, process UAE visas and find trusted jobs — all via WhatsApp.",
      },
      { property: "og:title", content: "Mandela Apps — Cargo, Flights, Visa & Jobs" },
      {
        property: "og:description",
        content: "Verified partners for cargo, flight tickets, visas and jobs in the UAE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type CardTo = "/cargo" | "/flights" | "/visa" | "/jobs";

function Index() {
  const { t } = useI18n();
  const cards: { to: CardTo; key: string; icon: ReactNode; tone: Tone }[] = [
    { to: "/cargo", key: "cargo", icon: <Box />, tone: "emerald" },
    { to: "/flights", key: "flights", icon: <Plane />, tone: "red" },
    { to: "/visa", key: "visa", icon: <PassportIcon />, tone: "gold" },
    { to: "/jobs", key: "jobs", icon: <BriefcaseBusiness />, tone: "charcoal" },
  ];

  return (
    <div className="space-y-6 pb-4">
      <section className="bg-hero relative overflow-hidden px-5 pb-8 pt-7 text-charcoal-foreground">
        <div className="bg-sun pointer-events-none absolute inset-x-0 bottom-0 h-48 opacity-40" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="animate-rise-in">
            <p className="text-sm font-semibold text-gold">{t("home.greeting")}</p>
            <h1 className="mt-1 text-3xl font-extrabold leading-tight">{t("app.name")}</h1>
            <p className="mt-2 max-w-60 text-sm opacity-80">{t("app.tagline")}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
              <BadgeCheck className="size-4" />
              {t("app.verified")}
            </span>
          </div>
          <SunEmblem animated className="size-24 shrink-0 drop-shadow-lg" />
        </div>
      </section>

      <div className="-mt-10 relative px-4">
        <AdCarousel />
      </div>

      <section className="px-4">
        <div className="mb-3 flex items-baseline justify-between px-1">
          <h2 className="text-lg font-bold">{t("home.servicesTitle")}</h2>
          <span className="text-xs text-muted-foreground">{t("home.tapHint")}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {cards.map((c, i) => (
            <Link
              key={c.to}
              to={c.to}
              style={{ animationDelay: `${i * 70}ms` }}
              className={cn(
                "kente animate-rise-in group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-3xl p-4 shadow-card transition active:scale-[0.97]",
                toneClasses[c.tone].tile,
              )}
            >
              <div
                className={cn(
                  "grid size-12 place-items-center rounded-2xl bg-charcoal/20 [&_svg]:size-6",
                  c.tone === "charcoal" && "bg-gold/15 text-gold",
                )}
              >
                {c.icon}
              </div>
              <div>
                <p className="font-display text-[15px] font-bold leading-tight">
                  {t(`cards.${c.key}.title`)}
                </p>
                <p className="mt-1 flex items-center gap-0.5 text-xs opacity-80">
                  {t(`cards.${c.key}.desc`)}
                  <ChevronRight className="size-3.5 shrink-0 transition group-hover:translate-x-0.5" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
