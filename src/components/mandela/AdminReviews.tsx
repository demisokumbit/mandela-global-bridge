import { Link } from "@tanstack/react-router";
import { Check, FileText, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { isDuplicateTxn, STAGES, type Booking } from "@/lib/mandela";
import { canApproveReceipt, reviewReceipt } from "@/lib/receipt-review";
import { useAppData } from "@/lib/store";

import { Section } from "./PageHeader";
import { QuoteBreakdown } from "./QuoteBreakdown";
import { StatusBadge } from "./StatusBadge";

function ReceiptReview({ booking }: { booking: Booking }) {
  const { t, tl } = useI18n();
  const { data, update } = useAppData();
  const [checks, setChecks] = useState<boolean[]>([false, false, false, false]);
  const [reason, setReason] = useState("");
  const duplicate = isDuplicateTxn(booking.receipt?.txnId ?? "", data.bookings, booking.code);
  const decide = (decision: "approved" | "rejected") => {
    update((prev) => ({ bookings: prev.bookings.map((b) => b.id === booking.id
      ? reviewReceipt(b, prev.bookings, decision, checks, reason, new Date().toISOString()) : b) }));
    toast.success(t("admin.saved"));
  };

  return (
    <article className="space-y-4 rounded-lg border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="break-all font-mono text-sm font-bold">{booking.code}</p>
        <StatusBadge status={booking.status} />
      </div>
      <dl className="space-y-1 text-sm">
        <div><dt className="inline text-muted-foreground">{t("common.fullName")}: </dt><dd className="inline font-semibold">{booking.traveler.name} · {booking.traveler.phone}</dd></div>
        {booking.payer && <div><dt className="inline text-muted-foreground">{t("pay.payer")}: </dt><dd className="inline">{booking.payer.name} · {booking.payer.phone}</dd></div>}
        {booking.receipt && <div><dt className="inline text-muted-foreground">{t("pay.txnId")}: </dt><dd className="inline break-all font-mono">{booking.receipt.txnId}</dd></div>}
      </dl>
      <QuoteBreakdown quote={booking.quote} compact />
      {booking.receipt?.image ? <a href={booking.receipt.image} target="_blank" rel="noopener noreferrer" aria-label={t("pay.receiptPhoto")}>
        <img src={booking.receipt.image} alt={t("pay.receiptPhoto")} className="max-h-80 w-full rounded-lg border object-contain" />
      </a> : <p className="text-sm text-muted-foreground">{t("admin.noReceipt")}</p>}
      {booking.status === "receipt_submitted" && <>
        {duplicate && <p role="alert" className="text-sm font-bold text-destructive">{t("admin.duplicate")}</p>}
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold">{t("admin.verifyChecklist")}</legend>
          {t("admin.subtitle") && <p className="text-xs text-muted-foreground">{t("admin.subtitle")}</p>}
          {tl<string>("admin.checks").map((label, i) => <div key={label} className="flex items-start gap-2">
            <Checkbox id={`${booking.id}-check-${i}`} checked={checks[i] === true} onCheckedChange={(v) => setChecks((prev) => prev.map((value, index) => index === i ? v === true : value))} />
            <Label htmlFor={`${booking.id}-check-${i}`} className="text-sm leading-snug">{label}</Label>
          </div>)}
        </fieldset>
        <Button variant="emerald" className="h-auto min-h-11 w-full whitespace-normal" disabled={!canApproveReceipt(booking, data.bookings, checks)} onClick={() => decide("approved")}><Check />{t("admin.approve")}</Button>
        <div className="space-y-2 border-t pt-3">
          <Label htmlFor={`${booking.id}-reason`}>{t("admin.rejectReason")}</Label>
          <Textarea id={`${booking.id}-reason`} value={reason} onChange={(e) => setReason(e.target.value)} />
          <Button variant="destructive" className="h-auto min-h-11 w-full whitespace-normal" disabled={!reason.trim()} onClick={() => decide("rejected")}><X />{t("admin.reject")}</Button>
        </div>
      </>}
      {booking.rejectionReason && <p className="text-sm text-destructive">{booking.rejectionReason}</p>}
      {booking.status === "approved" && <div className="space-y-3">
        <Label htmlFor={`${booking.id}-stage`}>{t("admin.stage")}</Label>
        <select id={`${booking.id}-stage`} value={booking.stage} className="h-11 w-full rounded-md border bg-background px-2 text-sm" onChange={(e) => {
          const stage = Number(e.target.value);
          update((prev) => ({ bookings: prev.bookings.map((b) => b.id === booking.id ? { ...b, stage, updatedAt: new Date().toISOString() } : b) }));
        }}>
          {STAGES[booking.category].map((s, i) => <option key={s} value={i}>{t(`track.stages.${s}`)}</option>)}
        </select>
        <Button asChild variant="outline" className="w-full"><Link to="/invoice/$code" params={{ code: booking.code }}><FileText />{t("pay.viewInvoice")}</Link></Button>
      </div>}
    </article>
  );
}

export function AdminBookings() {
  const { t } = useI18n();
  const { data } = useAppData();
  const bookings = [...data.bookings].sort((a, b) => Number(b.status === "receipt_submitted") - Number(a.status === "receipt_submitted") || b.createdAt.localeCompare(a.createdAt));
  return <Section title={t("admin.tabs.bookings")}>
    <p className="mb-3 text-sm font-semibold">{t("admin.pendingReview")}: {bookings.filter((b) => b.status === "receipt_submitted").length}</p>
    {bookings.length === 0 && <p className="text-sm text-muted-foreground">{t("admin.empty")}</p>}
    <div className="space-y-4">{bookings.map((b) => <ReceiptReview key={`${b.id}-${b.receipt?.submittedAt ?? ""}`} booking={b} />)}</div>
  </Section>;
}

export function AdminMoments() {
  const { t, td } = useI18n();
  const { data, update } = useAppData();
  const moments = [...data.moments].sort((a, b) => Number(b.status === "pending") - Number(a.status === "pending") || b.createdAt.localeCompare(a.createdAt));
  return <Section title={t("admin.momentsTitle")}>
    {moments.length === 0 && <p className="text-sm text-muted-foreground">{t("admin.empty")}</p>}
    <div className="space-y-3">{moments.map((m) => <article key={m.id} className="space-y-3 rounded-lg border p-3">
      <div className="flex flex-wrap justify-between gap-2"><p className="font-bold">{m.author}</p>{m.status === "pending" ? <span className="text-xs font-semibold text-muted-foreground">{t("moments.pending")}</span> : <StatusBadge status={m.status} />}</div>
      <p className="break-words text-sm">{td(m.text)}</p>
      {m.image && <img src={m.image} alt={t("moments.photo")} className="max-h-64 w-full rounded-lg object-contain" />}
      <div className="flex flex-wrap gap-2">{(["approved", "rejected"] as const).map((status) => <Button key={status} variant={status === "approved" ? "emerald" : "outline"} disabled={m.status === status} onClick={() => {
        update((prev) => ({ moments: prev.moments.map((x) => x.id === m.id ? { ...x, status } : x) }));
        toast.success(t("admin.saved"));
      }}>{status === "approved" ? <Check /> : <X />}{t(status === "approved" ? "admin.approvePost" : "admin.rejectPost")}</Button>)}</div>
    </article>)}</div>
  </Section>;
}