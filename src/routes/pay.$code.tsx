import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, FileText, Globe, Landmark, Radar, ReceiptText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ImageUpload } from "@/components/mandela/ImageUpload";
import { Section } from "@/components/mandela/PageHeader";
import { QuoteBreakdown } from "@/components/mandela/QuoteBreakdown";
import { StatusBadge } from "@/components/mandela/StatusBadge";
import { WhatsAppIcon } from "@/components/mandela/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n";
import { formatAED, formatGCC, isDuplicateTxn, paidSoFar, whatsappUrl, type SplitPayment } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/pay/$code")({
  head: ({ params }) => ({
    meta: [
      { title: `Payment ${params.code} — Mandela Apps` },
      { name: "description", content: "Pay with your MGB code and upload your bank receipt for verification." },
      { property: "og:title", content: "Payment — Mandela Apps" },
      { property: "og:description", content: "Pay with your MGB code and upload your receipt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PayPage,
});

function PayPage() {
  const { code } = Route.useParams();
  const { t } = useI18n();
  const { data, hydrated, update } = useAppData();
  const booking = data.bookings.find((b) => b.code === code);
  const [image, setImage] = useState("");
  const [txn, setTxn] = useState("");
  const [amountStr, setAmountStr] = useState("");
  const [error, setError] = useState<string | null>(null);
  const s = data.settings;

  if (!hydrated) return <div className="p-8" />;
  if (!booking) return <p className="m-4 rounded-3xl border bg-card p-6 text-sm">{t("common.notFound")}</p>;

  const canUpload = booking.status === "pending_payment" || booking.status === "rejected";
  const split = data.settings.splitPayments;
  const paid = paidSoFar(booking);
  const remaining = Math.max(0, Math.round((booking.quote.total - paid) * 100) / 100);
  const settleFull = !split || remaining <= 0;

  const submit = () => {
    const amount = settleFull ? booking.quote.total : Number(amountStr);
    if (!image) return setError(t("common.photoRequired"));
    if (!txn.trim()) return setError(`${t("pay.txnId")} *`);
    if (!settleFull && (!Number.isFinite(amount) || amount <= 0)) return setError(t("pay.splitAmountInvalid"));
    if (amount > remaining + 0.001) return setError(t("pay.splitAmountOver"));
    if (isDuplicateTxn(txn, data.bookings, booking.code)) return setError(t("pay.txnDuplicate"));
    const now = new Date().toISOString();
    if (settleFull) {
      update((prev) => ({
        bookings: prev.bookings.map((b) =>
          b.code === booking.code
            ? { ...b, status: "receipt_submitted", updatedAt: now, receipt: { image, txnId: txn.trim(), submittedAt: now } }
            : b,
        ),
      }));
    } else {
      const payment: SplitPayment = { id: crypto.randomUUID(), image, txnId: txn.trim(), amount, submittedAt: now };
      update((prev) => ({
        bookings: prev.bookings.map((b) =>
          b.code === booking.code
            ? {
                ...b,
                payments: [...(b.payments ?? []), payment],
                updatedAt: now,
                status: b.status === "pending_payment" || b.status === "rejected" ? "receipt_submitted" : b.status,
              }
            : b,
        ),
      }));
    }
    const msg = [
      `*${t("pay.receiptTitle")} — ${booking.code}*`,
      `• ${t("pay.txnId")}: ${txn.trim()}`,
      `• ${t("pay.amount")}: ${formatAED(amount)}`,
      `• ${t("quote.total")}: ${formatAED(booking.quote.total)}`,
      `• ${t("common.fullName")}: ${booking.traveler.name}`,
      ...(booking.payer ? [`• ${t("pay.payer")}: ${booking.payer.name}`] : []),
    ].join("\n");
    window.open(whatsappUrl(msg, s.whatsappNumber), "_blank", "noopener");
    toast.success(t("pay.submitted"));
    setImage("");
    setTxn("");
    setAmountStr("");
  };

  const statusText =
    booking.status === "receipt_submitted"
      ? t("pay.underReview")
      : booking.status === "approved"
        ? t("pay.approved")
        : booking.status === "rejected"
          ? `${t("pay.rejected")}${booking.rejectionReason ? ` (${booking.rejectionReason})` : ""}`
          : null;

  return (
    <div className="space-y-4 px-4 py-5">
      <section className="rounded-3xl bg-slate p-5 text-slate-foreground shadow-card">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">{t("pay.code")}</p>
          <StatusBadge status={booking.status} />
        </div>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="font-mono text-2xl font-extrabold tracking-wider">{booking.code}</p>
          <Button
            size="sm"
            variant="gold"
            onClick={() => {
              void navigator.clipboard.writeText(booking.code);
              toast.success(t("common.copied"));
            }}
          >
            <Copy />
            {t("common.copy")}
          </Button>
        </div>
        <p className="mt-3 rounded-xl border border-gold p-3 text-sm font-semibold">{t("pay.useAsRef")}</p>
      </section>

      {statusText && (
        <p
          role="status"
          className={
            booking.status === "rejected"
              ? "rounded-2xl border-2 border-flag-red bg-card p-4 text-sm font-semibold"
              : "rounded-2xl border-2 border-emerald bg-card p-4 text-sm font-semibold"
          }
        >
          {statusText}
        </p>
      )}

      <QuoteBreakdown quote={booking.quote} />
      {(split || (booking.payments ?? []).length > 0) && (
        <Section title={t("pay.splitTitle")} icon={<Landmark className="text-gold" />}>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">{t("pay.paidSoFar")}</dt><dd className="font-mono font-semibold">{formatAED(paid)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">{t("pay.remaining")}</dt><dd className="font-mono font-extrabold">{formatAED(remaining)}</dd></div>
          </dl>
          {(booking.payments ?? []).length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {(booking.payments ?? []).map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 rounded-xl border p-2 text-xs">
                  <span className="min-w-0 truncate font-mono">{p.txnId}</span>
                  <span className="font-bold">{formatAED(p.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {booking.payer && (
        <p className="rounded-2xl border bg-card p-4 text-sm">
          <span className="text-muted-foreground">{t("pay.payer")}: </span>
          <b>{booking.payer.name}</b> · {booking.payer.phone}
        </p>
      )}

      <Section title={t("pay.bankTitle")} icon={<Landmark className="text-emerald" />}>
        <dl className="divide-y text-sm">
          {(
            [
              [t("pay.bank"), s.bankName],
              [t("pay.accountName"), s.accountName],
              [t("pay.accountNumber"), s.accountNumber],
              [t("pay.iban"), s.iban],
              [t("pay.mobileMoney"), s.mobileMoney],
            ] as const
          )
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 py-2">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-mono font-semibold">{v}</dd>
              </div>
            ))}
        </dl>
        <p className="mt-3 text-xs font-semibold text-flag-red">{t("pay.onlyOfficial")}</p>
      </Section>

      <Section title={t("gcc.gccTitle")} icon={<Globe className="text-gold" />}>
        <div className="space-y-3 text-sm">
          <div className="rounded-2xl border p-3">
            <p className="font-bold">{t("gcc.optBank")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("gcc.optBankHint")}</p>
            <dl className="mt-2 divide-y">
              {([[t("pay.bank"), s.bankName], [t("pay.accountName"), s.accountName], [t("pay.iban"), s.iban], [t("gcc.country"), "UAE"]] as const).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-1.5"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-mono font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl border p-3">
            <p className="font-bold">{t("gcc.optRemit")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("gcc.optRemitHint")}</p>
            <dl className="mt-2 divide-y">
              {([[t("gcc.fullName"), s.remitName], [t("gcc.country"), s.remitCountry], [t("gcc.city"), s.remitCity], [t("gcc.phone"), s.remitPhone]] as const).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-1.5"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-mono font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
          <p className="rounded-xl border border-gold p-3 text-xs font-semibold">
            {t("gcc.convertNote")} {formatAED(booking.quote.total)} ({formatGCC(booking.quote.total, s)}). {t("gcc.writeCode")}
          </p>
        </div>
      </Section>

      {canUpload && (
        <Section title={t("pay.receiptTitle")} icon={<ReceiptText className="text-flag-red" />}>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <ImageUpload id="receipt" label={t("pay.receiptPhoto")} value={image} onChange={setImage} required />
            {split && !settleFull && (
              <div className="space-y-1.5">
                <Label htmlFor="amount" className="text-sm font-semibold">
                  {t("pay.amount")} <span className="text-flag-red">*</span>
                </Label>
                <Input
                  id="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={amountStr}
                  required
                  onChange={(e) => {
                    setAmountStr(e.target.value);
                    setError(null);
                  }}
                  placeholder={String(remaining)}
                  className="h-11 rounded-xl bg-card"
                />
                <p className="text-xs text-muted-foreground">{t("pay.splitHint")} {formatAED(remaining)}</p>
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="txn" className="text-sm font-semibold">
                {t("pay.txnId")} <span className="text-flag-red">*</span>
              </Label>
              <Input
                id="txn"
                value={txn}
                required
                onChange={(e) => {
                  setTxn(e.target.value);
                  setError(null);
                }}
                placeholder="FT26112XXXXX"
                className="h-11 rounded-xl bg-card font-mono uppercase"
              />
            </div>
            {error && (
              <p role="alert" className="rounded-xl border border-flag-red bg-flag-red-soft p-3 text-sm font-semibold text-flag-red">
                {error}
              </p>
            )}
            <Button type="submit" variant="whatsapp" size="xl" className="w-full whitespace-normal">
              <WhatsAppIcon />
              {settleFull ? t("pay.submitReceipt") : t("pay.submitPart")}
            </Button>
          </form>
        </Section>
      )}

      <div className="grid grid-cols-2 gap-2">
        <Button asChild variant="outline" className="h-11">
          <Link to="/track" search={{ code: booking.code }}>
            <Radar />
            {t("track.title")}
          </Link>
        </Button>
        {(booking.status === "approved" || booking.manifest) && (
          <Button asChild variant="charcoal" className="h-11">
            <Link to="/invoice/$code" params={{ code: booking.code }}>
              <FileText />
              {booking.status === "approved" ? t("pay.viewInvoice") : t("pay.viewManifest")}
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
