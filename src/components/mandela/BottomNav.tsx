import { Link } from "@tanstack/react-router";
import { Home, Images, ListChecks, PackageSearch, Settings } from "lucide-react";

import { useI18n } from "@/i18n";
import { whatsappUrl } from "@/lib/mandela";
import { useAppData } from "@/lib/store";
import { WhatsAppIcon } from "./icons";

const items = [
  { to: "/", key: "home", icon: Home },
  { to: "/track", key: "track", icon: PackageSearch },
  { to: "/moments", key: "moments", icon: Images },
  { to: "/requests", key: "requests", icon: ListChecks },
  { to: "/settings", key: "settings", icon: Settings },
] as const;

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
          className="no-print fixed bottom-[4.75rem] right-1.5 z-40 grid size-12 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card sm:right-[calc(50%-14.5rem)]"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t bg-card">
        <ul className="grid grid-cols-5">
          {items.map(({ to, key, icon: Icon }) => (
            <li key={key}>
              <Link
                to={to}
                activeOptions={{ exact: to === "/" }}
                className="flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold text-muted-foreground data-[status=active]:text-emerald"
              >
                <Icon className="size-5" />
                {t(`nav.${key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
