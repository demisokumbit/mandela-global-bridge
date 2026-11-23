import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n";

export function TrackLookup({ placeholder, initial = "" }: { placeholder?: string; initial?: string }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [code, setCode] = useState(initial);
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const c = code.trim().toUpperCase();
        if (c) void navigate({ to: "/track", search: { code: c } });
      }}
    >
      <Input
        aria-label={t("track.lookup")}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder={placeholder ?? t("track.placeholder")}
        className="h-11 rounded-xl bg-card font-mono uppercase"
      />
      <Button type="submit" variant="charcoal" className="h-11 rounded-xl">
        <Search />
        {t("track.search")}
      </Button>
    </form>
  );
}
