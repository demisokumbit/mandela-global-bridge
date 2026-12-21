import { useEffect, useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n";

export function Checklist({ titleKey, listKey, storageKey }: { titleKey: string; listKey: string; storageKey: string }) {
  const { tl } = useI18n();
  const items = tl<string>(listKey);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setChecked(JSON.parse(window.localStorage.getItem(storageKey) ?? "{}"));
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const done = items.filter((_, i) => checked[String(i)]).length;

  return (
    <div>
      <p className="mb-2 text-sm font-bold">{titleKey}</p>
      <ul className="space-y-2">
        {items.map((item, i) => {
          const id = String(i);
          return (
            <li key={id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition hover:bg-muted">
                <Checkbox checked={!!checked[id]} onCheckedChange={() => toggle(id)} className="mt-0.5" />
                <span className={checked[id] ? "text-sm text-muted-foreground line-through" : "text-sm"}>{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs font-semibold text-emerald">
        {done} / {items.length}
      </p>
    </div>
  );
}
