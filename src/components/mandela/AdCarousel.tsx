import { useEffect, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { ArrowUpRight, Megaphone } from "lucide-react";

import { useI18n } from "@/i18n";
import { makeDefaultData } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

const DEFAULT_ADS = makeDefaultData().ads;
import { cn } from "@/lib/utils";
import { toneClasses } from "./tones";

export function AdCarousel() {
  const { t } = useI18n();
  const { data } = useAppData();
  const router = useRouter();
  const ads = data.ads;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (ads.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % ads.length), 4500);
    return () => window.clearInterval(id);
  }, [ads.length]);

  /** Built-in ads follow the language; owner-edited text is shown as written. */
  const loc = (ad: (typeof ads)[number], field: "partner" | "title" | "subtitle") => {
    const def = DEFAULT_ADS.find((d) => d.id === ad.id);
    return def && def[field] === ad[field] ? t(`ads.${ad.id}.${field}`) : ad[field];
  };

  if (!ads.length) return null;
  const active = Math.min(index, ads.length - 1);

  const open = (link: string) => {
    if (!link) return;
    if (link.startsWith("/")) router.history.push(link);
    else window.open(link, "_blank", "noopener");
  };

  return (
    <section aria-label={t("app.partnerAds")}>
      <div className="mb-2 flex items-center justify-between px-1">
        <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <Megaphone className="size-3.5" />
          {t("app.partnerAds")}
        </h2>
        <div className="flex gap-1.5">
          {ads.map((ad, i) => (
            <button
              key={ad.id}
              type="button"
              aria-label={`${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === active ? "w-5 bg-emerald" : "w-1.5 bg-border",
              )}
            />
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl border bg-card shadow-card">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {ads.map((ad) => (
            <button
              key={ad.id}
              type="button"
              onClick={() => open(ad.link)}
              className={cn(
                "flex min-h-32 w-full shrink-0 flex-col justify-between border-l-[6px] p-5 text-left",
                toneClasses[ad.tone].border,
              )}
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <span>{loc(ad, "partner")}</span>
                <span className={cn("rounded-full px-2 py-0.5", toneClasses[ad.tone].chip)}>
                  {t("app.sponsored")}
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold leading-snug text-foreground">{loc(ad, "title")}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{loc(ad, "subtitle")}</p>
                </div>
                {ad.link && <ArrowUpRight className={cn("size-6 shrink-0", toneClasses[ad.tone].text)} />}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
