import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Boxes,
  BriefcaseBusiness,
  ChevronRight,
  CircleDollarSign,
  FileCheck2,
  HandHelping,
  Landmark,
  Newspaper,
  Plane,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/mandela/PageHeader";
import { PassportIcon } from "@/components/mandela/icons";
import { useI18n } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", "All Mandela Global Bridge services in one place."),
  component: Services,
});

type ServiceTo =
  | "/cargo"
  | "/flights"
  | "/visa"
  | "/documents"
  | "/passport"
  | "/jobs"
  | "/concierge"
  | "/rates"
  | "/news"
  | "/track"
  | "/transparency";

const services: { to: ServiceTo; key: string; icon: ReactNode; descKey: string }[] = [
  { to: "/visa", key: "visa", icon: <Landmark />, descKey: "cards.visa.desc" },
  { to: "/passport", key: "passport", icon: <PassportIcon className="size-6" />, descKey: "services.passportDesc" },
  { to: "/flights", key: "flights", icon: <Plane />, descKey: "cards.flights.desc" },
  { to: "/cargo", key: "cargo", icon: <Boxes />, descKey: "cards.cargo.desc" },
  { to: "/concierge", key: "arrival", icon: <HandHelping />, descKey: "services.arrivalDesc" },
  { to: "/news", key: "tourism", icon: <Newspaper />, descKey: "services.tourismDesc" },
  { to: "/jobs", key: "jobs", icon: <BriefcaseBusiness />, descKey: "cards.jobs.desc" },
  { to: "/rates", key: "rates", icon: <CircleDollarSign />, descKey: "cards.rates.desc" },
  { to: "/track", key: "track", icon: <ShieldCheck />, descKey: "cards.track.desc" },
  { to: "/transparency", key: "agent", icon: <UserCheck />, descKey: "cards.transparency.desc" },
];

function Services() {
  const { t } = useI18n();
  return (
    <div>
      <PageHeader icon={<FileCheck2 />} title={t("services.title")} subtitle={t("services.subtitle")} tone="emerald" />
      <div className="-mt-5 space-y-3 px-4 pb-6">
        {services.map((s) => (
          <Link
            key={s.to + s.key}
            to={s.to}
            className="flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-card transition active:scale-[0.98]"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-soft text-emerald [&_svg]:size-5">
              {s.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold">{t(`cards.${s.key}.title`)}</span>
              <span className="block text-xs text-muted-foreground">{t(s.descKey)}</span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  );
}
