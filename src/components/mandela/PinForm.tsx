import { useState } from "react";
import { LockKeyhole } from "lucide-react";

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { ADMIN_SESSION_KEY, checkPin } from "@/lib/mandela";

export function PinForm({ onSuccess }: { onSuccess: () => void }) {
  const { t } = useI18n();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const submit = (value: string) => {
    if (checkPin(value)) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      setError(false);
      onSuccess();
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <form
      className="flex flex-col items-center gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit(pin);
      }}
    >
      <div className="grid size-14 place-items-center rounded-2xl bg-charcoal text-gold">
        <LockKeyhole className="size-6" />
      </div>
      <div className="text-center">
        <p className="font-display text-lg font-bold">{t("admin.enterPin")}</p>
        <p className="text-sm text-muted-foreground">{t("admin.pinHint")}</p>
      </div>
      <InputOTP
        maxLength={4}
        value={pin}
        inputMode="numeric"
        autoFocus
        onChange={(v) => {
          setPin(v);
          setError(false);
          if (v.length === 4) submit(v);
        }}
        aria-label={t("admin.enterPin")}
      >
        <InputOTPGroup>
          {[0, 1, 2, 3].map((i) => (
            <InputOTPSlot key={i} index={i} className="size-12 text-lg" />
          ))}
        </InputOTPGroup>
      </InputOTP>
      {error && (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {t("admin.wrongPin")}
        </p>
      )}
      <Button type="submit" variant="charcoal" className="w-full">
        {t("admin.unlock")}
      </Button>
    </form>
  );
}
