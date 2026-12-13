import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useI18n } from "@/i18n";
import { whatsappUrl } from "@/lib/mandela";
import { SunEmblem, WhatsAppIcon } from "./icons";
import { PinForm } from "./PinForm";

export function AppFooter() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <footer className="premium-surface no-print mt-10 rounded-t-3xl text-slate-foreground">
      <div className="flag-stripe h-1" />
      <div className="space-y-5 px-5 py-7">
        <a
          href={whatsappUrl(t("app.name"))}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-2xl bg-slate-foreground/10 p-4 text-sm font-semibold"
        >
          <span className="grid size-10 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground">
            <WhatsAppIcon className="size-5" />
          </span>
          <span className="flex-1">
            {t("app.whatsappHelp")}
            <span className="block text-xs font-normal opacity-70">+971 55 875 9646</span>
          </span>
        </a>
        <div className="flex items-center gap-3">
          <SunEmblem className="size-10" />
          <p className="text-xs leading-relaxed opacity-75">{t("app.footer")}</p>
        </div>
        <div className="flex items-center justify-between border-t border-slate-foreground/15 pt-4 text-xs opacity-60">
          <span>© 2026 {t("app.name")}</span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 transition hover:opacity-100 hover:text-gold"
          >
            <Lock className="size-3" />
            {t("app.admin")}
          </button>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xs rounded-3xl">
          <DialogTitle className="sr-only">{t("admin.enterPin")}</DialogTitle>
          <DialogDescription className="sr-only">{t("admin.pinHint")}</DialogDescription>
          <PinForm
            onSuccess={() => {
              setOpen(false);
              void navigate({ to: "/admin" });
            }}
          />
        </DialogContent>
      </Dialog>
    </footer>
  );
}
