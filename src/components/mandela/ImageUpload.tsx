import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { compressImage } from "@/lib/image";

export function ImageUpload({
  id,
  label,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  required?: boolean;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required && <span className="text-flag-red"> *</span>}
      </label>
      <input
        ref={ref}
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setBusy(true);
          try {
            onChange(await compressImage(file));
          } finally {
            setBusy(false);
            e.target.value = "";
          }
        }}
      />
      <div className="flex items-center gap-3">
        {value ? (
          <img src={value} alt={label} className="size-16 rounded-xl border object-cover" />
        ) : (
          <div className="grid size-16 place-items-center rounded-xl border-2 border-dashed text-muted-foreground">
            <ImagePlus className="size-6" />
          </div>
        )}
        <Button type="button" variant="outline" onClick={() => ref.current?.click()} disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <ImagePlus />}
          {value ? t("common.changePhoto") : t("common.uploadPhoto")}
        </Button>
      </div>
    </div>
  );
}
