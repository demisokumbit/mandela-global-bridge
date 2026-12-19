import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, Phone, UserRound, Wallet } from "lucide-react";

import { useI18n } from "@/i18n";
import { whatsappUrl } from "@/lib/mandela";
import { useAppData } from "@/lib/store";
import { WhatsAppIcon } from "./icons";

const items = [
  { to: "/", key: "home", icon: Home },
  { to: "/services", key: "services", icon: LayoutGrid },
  { to: "/requests", key: "desk", icon: Wallet },
  { to: "/settings", key: "account", icon: UserRound },
] as const;

export function QuickSupportBar() {
  const { t } = useI18n();
  const { data } = useAppData();
  const { settings, myCodes } = data;
  const last = myCodes[myCodes.length - 1];
  const msg = [t("app.supportMessage"), last ? t("app.supportId", { code: last }) : ""].filter(Boolean).join("\n");

  return (
    <div className="no-print fixed inset-x-0 bottom-[3.9rem] z-30 mx-auto max-w-md px-3">
      <div className="flex items-stretch gap-2 rounded-2xl border border-brand-gold/40 bg-card/95 p-1.5 shadow-float backdrop-blur">
        <a
          href={whatsappUrl(msg, settings.whatsappNumber)}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-green px-2 py-2 text-[11px] font-bold text-white transition active:scale-[0.97]"
        >
          <WhatsAppIcon className="size-4" />
          {t("sos.advisor")}
        </a>
        <a
          href="tel:999"
          aria-label={t("sos.sosTitle")}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-destructive px-2 py-2 text-[11px] font-extrabold text-white transition active:scale-[0.97]"
        >
          <Phone className="size-4" />
          {t("sos.sos")}
        </a>
      </div>
    </div>
  );
}

export function BottomNav() {
  const { t } = useI18n();
  const { data } = useAppData();
  const { settings, myCodes } = data;
  const last = myCodes[myCodes.length - 1];
  const msg = [t("app.supportMessage"), last ? t("app.supportId", { code: last }) : ""].filter(Boolean).join("\n");

  return (
    <>
      {settings.floatingSupport && (
        <a
          href={whatsappUrl(msg, settings.whatsappNumber)}
          target="_blank"
          rel="noreferrer"
          aria-label={t("app.support")}
          className="no-print fixed bottom-[7.6rem] right-0 z-40 grid size-10 place-items-center rounded-l-full bg-whatsapp text-whatsapp-foreground shadow-card sm:right-[calc(50%-14rem)]"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
      <QuickSupportBar />
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-brand-gold/40 bg-brand-green">
        <ul className="grid grid-cols-4">
          {items.map(({ to, key, icon: Icon }) => (
            <li key={key}>
              <Link
                to={to}
                activeOptions={{ exact: to === "/" }}
                className="flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold text-white/75 transition data-[status=active]:text-brand-gold data-[status=active]:drop-shadow-[0_0_6px_rgba(212,175,55,0.45)]"
              >
                <Icon className="size-5" />
                {t(`tabs.${key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
