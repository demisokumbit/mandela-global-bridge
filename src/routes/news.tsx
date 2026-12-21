import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/mandela/PageHeader";
import { useI18n } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/news")({
  head: () => pageHead("Laws & News", "Labour laws, visa rules and travel news for Ethiopians in the UAE."),
  component: NewsPage,
});

function NewsPage() {
  const { t, td } = useI18n();
  const { data } = useAppData();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      <PageHeader icon={<Newspaper />} title={t("news.title")} subtitle={t("news.subtitle")} tone="red" />
      <div className="-mt-5 space-y-3 px-4">
        {data.news.map((n) => (
          <article key={n.id} className="rounded-3xl border bg-card p-4 shadow-card">
            <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", n.kind === "law" ? "bg-flag-red text-flag-red-foreground" : "bg-gold text-gold-foreground")}>
              {t(`news.${n.kind}`)}
            </span>
            <h2 className="mt-2 font-bold">{td(n.title)}</h2>
            <p className={cn("mt-1 text-sm text-muted-foreground", open !== n.id && "line-clamp-2")}>{td(n.body)}</p>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{t("news.source")}: {td(n.source)} · {n.date}</span>
              <button type="button" className="font-semibold text-emerald" onClick={() => setOpen(open === n.id ? null : n.id)}>
                {open === n.id ? t("news.readLess") : t("news.readMore")}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
