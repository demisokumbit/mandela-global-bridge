import { Check } from "lucide-react";

import { useI18n } from "@/i18n";
import { STAGES, type Category } from "@/lib/mandela";
import { cn } from "@/lib/utils";

export function StageTracker({ category, stage }: { category: Category; stage: number }) {
  const { t } = useI18n();
  const stages = STAGES[category];
  return (
    <ol className="flex items-start">
      {stages.map((s, i) => {
        const done = i <= stage;
        return (
          <li key={s} className="relative flex flex-1 flex-col items-center text-center">
            {i > 0 && (
              <span
                aria-hidden
                className={cn("absolute right-1/2 top-4 h-1 w-full -translate-y-1/2", i <= stage ? "bg-emerald" : "bg-border")}
              />
            )}
            <span
              className={cn(
                "relative z-10 grid size-8 place-items-center rounded-full border-2 text-xs font-bold",
                done ? "border-emerald bg-emerald text-emerald-foreground" : "border-border bg-card text-muted-foreground",
              )}
            >
              {done ? <Check className="size-4" /> : i + 1}
            </span>
            <span className={cn("mt-1.5 px-0.5 text-[11px] leading-tight", done ? "font-bold text-foreground" : "text-muted-foreground")}>
              {t(`track.stages.${s}`)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
