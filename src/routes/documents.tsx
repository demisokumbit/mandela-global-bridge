import { createFileRoute } from "@tanstack/react-router";
import { FileCheck2 } from "lucide-react";
import { useEffect, useState } from "react";

import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/documents")({
  head: () => pageHead("Documents & Requirements", "Checklists of documents you need for flights, visas, cargo and jobs."),
  component: DocumentsPage,
});

const KEY = "mandela.checklists";
const CATS = ["flight", "visa", "cargo", "job"] as const;

function DocumentsPage() {
  const { t, tl } = useI18n();
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { setChecked(JSON.parse(window.localStorage.getItem(KEY) ?? "{}")); } catch { /* ignore */ }
  }, []);
  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  };
  return (
    <div>
      <PageHeader icon={<FileCheck2 />} title={t("documents.title")} subtitle={t("documents.subtitle")} tone="gold" />
      <div className="-mt-5 space-y-4 px-4">
        {CATS.map((c) => {
          const items = tl(`documents.lists.${c}`);
          const done = items.filter((_, i) => checked[`${c}-${i}`]).length;
          return (
            <Section key={c} title={t(`booking.categories.${c}`)}>
              <p className="mb-2 text-xs font-semibold text-emerald">{t("documents.progress", { done, total: items.length })}</p>
              <ul className="space-y-2">
                {items.map((item, i) => {
                  const id = `${c}-${i}`;
                  return (
                    <li key={id} className="flex items-center gap-2">
                      <Checkbox id={id} checked={!!checked[id]} onCheckedChange={() => toggle(id)} />
                      <label htmlFor={id} className="text-sm">{item}</label>
                    </li>
                  );
                })}
              </ul>
            </Section>
          );
        })}
      </div>
    </div>
  );
}
