import { useI18n } from "@/i18n";
import type { BookingStatus } from "@/lib/mandela";
import { cn } from "@/lib/utils";

const styles: Record<BookingStatus, string> = {
  pending_payment: "bg-gold text-gold-foreground",
  receipt_submitted: "bg-slate text-slate-foreground",
  approved: "bg-emerald text-emerald-foreground",
  rejected: "bg-flag-red text-flag-red-foreground",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  const { t } = useI18n();
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold", styles[status])}>
      {t(`booking.statuses.${status}`)}
    </span>
  );
}
