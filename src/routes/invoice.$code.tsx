import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Clock, Printer, ShieldCheck } from "lucide-react";

import { QrBlock } from "@/components/mandela/QrBlock";
import { QuoteBreakdown } from "@/components/mandela/QuoteBreakdown";
import { SunEmblem } from "@/components/mandela/icons";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { formatAED, verificationPayload } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/invoice/$code")({
  head: ({ params }) => ({
    meta: [
      { title: `Invoice ${params.code} — Mandela Global Bridge` },
      { name: "description", content: "Digital invoice, booking voucher and verification QR code." },
      { property: "og:title", content: "Digital Invoice — Mandela Global Bridge" },
      { property: "og:description", content: "Digital invoice & booking voucher with QR verification." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: InvoicePage,
});

function InvoicePage() {
  const { code } = Route.useParams();
  const { t } = useI18n();
  const { data, hydrated } = useAppData();
  const b = data.bookings.find((x) => x.code === code);

  if (!hydrated) return <div className="p-8" />;
  if (!b) return <p className="m-4 rounded-3xl border bg-card p-6 text-sm">{t("common.notFound")}</p>;
  const paid = b.status === "approved";
  const m = b.manifest;

  return (
    <div className="space-y-4 px-4 py-5">
      <article className="overflow-hidden rounded-3xl border bg-card shadow-card">
        <header className="flex items-center gap-3 bg-slate p-5 text-slate-foreground">
          <SunEmblem className="size-12" />
          <div className="flex-1">
            <p className="font-display text-base font-bold">{t("app.brand")}</p>
            <p className="text-xs text-slate-muted">
              {t("invoice.title")}
              {b.category === "flight" ? ` · ${t("invoice.eticket")}` : ""}
            </p>
          </div>
        </header>
        <div className="flag-stripe h-1" />

        <div className="space-y-5 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-muted-foreground">{t("invoice.number")}</p>
              <p className="font-mono text-xl font-extrabold">{b.code}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t("invoice.issued")}: {new Date(b.updatedAt).toLocaleDateString("en-GB")}
              </p>
            </div>
            {paid ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald px-3 py-1.5 text-xs font-extrabold text-emerald-foreground">
                <BadgeCheck className="size-4" />
                {t("invoice.paid")}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1.5 text-xs font-extrabold text-gold-foreground">
                <Clock className="size-4" />
                {t("invoice.pending")}
              </span>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border p-3">
              <dt className="text-xs text-muted-foreground">{t("invoice.traveler")}</dt>
              <dd className="font-bold">{b.traveler.name}</dd>
              <dd className="text-xs">{b.traveler.phone}</dd>
            </div>
            <div className="rounded-xl border p-3">
              <dt className="text-xs text-muted-foreground">{t("invoice.payer")}</dt>
              <dd className="font-bold">{b.payer?.name ?? b.traveler.name}</dd>
              <dd className="text-xs">{b.payer?.phone ?? b.traveler.phone}</dd>
            </div>
          </dl>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {t("invoice.service")}: {t(`booking.categories.${b.category}`)}
            </p>
            <dl className="divide-y rounded-xl border text-sm">
              {b.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-3 px-3 py-2">
                  <dt className="text-muted-foreground">{d.label}</dt>
                  <dd className="text-right font-semibold">{d.value}</dd>
                </div>
              ))}
              {b.receipt && (
                <div className="flex justify-between gap-3 px-3 py-2">
                  <dt className="text-muted-foreground">{t("invoice.txn")}</dt>
                  <dd className="font-mono font-semibold">{b.receipt.txnId}</dd>
                </div>
              )}
            </dl>
          </div>

          <QuoteBreakdown quote={b.quote} compact />

          {m && (
            <section className="rounded-2xl border-2 border-emerald p-4">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-bold">
                <ShieldCheck className="size-5 text-emerald" />
                {t("invoice.manifestTitle")}
              </h2>
              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-muted-foreground">{t("invoice.sender")}</dt>
                  <dd className="font-bold">{m.senderName}</dd>
                  <dd>
                    {t("invoice.idNo")} {m.senderId}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("invoice.receiver")}</dt>
                  <dd className="font-bold">{m.receiverName}</dd>
                  <dd>
                    {t("invoice.idNo")} {m.receiverId}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("invoice.declared")}</dt>
                  <dd className="font-bold">{formatAED(m.declaredValue)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("invoice.weight")}</dt>
                  <dd className="font-bold">{m.weightKg} kg</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-muted-foreground">{t("invoice.categories")}</p>
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {m.categories.map((c) => (
                  <li key={c} className="rounded-full border border-emerald px-2 py-0.5 text-[11px] font-semibold">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-bold text-emerald">{t("invoice.noProhibited")}</p>
            </section>
          )}

          <div className="flex justify-center">
            <QrBlock value={verificationPayload(b)} label={t("invoice.scan")} />
          </div>
        </div>
      </article>

      <Button variant="charcoal" size="xl" className="no-print w-full" onClick={() => window.print()}>
        <Printer />
        {t("invoice.print")}
      </Button>
    </div>
  );
}
