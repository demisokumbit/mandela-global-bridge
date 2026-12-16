import { Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n";
import { completeAssistedRequest } from "@/lib/assisted";
import { formatAED, generateCode, makeQuote, type AssistedRequest, type Booking, type Report } from "@/lib/mandela";
import { useAppData } from "@/lib/store";
import { QuoteBreakdown } from "./QuoteBreakdown";
import { Section } from "./PageHeader";

const inputClass = "flex h-10 w-32 shrink-0 rounded-md border border-input bg-background px-3 text-sm";

function AssistedCard({ request }: { request: AssistedRequest }) {
  const { t } = useI18n();
  const { data, update } = useAppData();
  const [base, setBase] = useState("0");
  const [taxes, setTaxes] = useState("0");
  const [fee, setFee] = useState("0");
  const quote = makeQuote(Number(base), Number(taxes), Number(fee));

  if (request.status === "completed") {
    return (
      <article className="space-y-3 rounded-2xl border p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-bold">{request.name}</p>
            <p className="text-xs text-muted-foreground">{t(`booking.categories.${request.service}`)} · {request.phone}</p>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-soft px-2 py-1 text-xs font-bold text-emerald">{t("admin.completed")}</span>
        </div>
        {request.bookingCode && (
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link to="/pay/$code" params={{ code: request.bookingCode }}>{request.bookingCode}<ExternalLink /></Link>
          </Button>
        )}
      </article>
    );
  }

  return (
    <article className="space-y-4 rounded-2xl border p-4">
      <div>
        <p className="font-bold">{request.name}</p>
        <p className="text-xs text-muted-foreground">{request.id} · {t(`booking.categories.${request.service}`)}</p>
        <a href={`https://wa.me/${request.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald">{request.phone}</a>
        {request.notes && <p className="mt-2 whitespace-pre-wrap text-sm">{request.notes}</p>}
      </div>
      <div>
        <p className="mb-2 text-xs font-bold">{t("admin.viewId")}</p>
        <img src={request.idImage} alt={`${t("admin.viewId")} — ${request.name}`} className="max-h-72 w-full rounded-xl border object-contain" />
      </div>
      <form className="space-y-3" onSubmit={(event) => {
        event.preventDefault();
        if (quote.total <= 0) return;
        const now = new Date().toISOString();
        const code = generateCode(request.service, data.bookings.map((booking) => booking.code));
        const booking: Booking = {
          id: crypto.randomUUID(),
          code,
          category: request.service,
          status: "pending_payment",
          createdAt: now,
          updatedAt: now,
          traveler: { name: request.name, phone: request.phone },
          details: [
            { label: t("concierge.title"), value: request.id },
            ...(request.notes ? [{ label: t("common.notes"), value: request.notes }] : []),
          ],
          quote,
          stage: 0,
          source: "assisted",
        };
        update((prev) => completeAssistedRequest(prev, request.id, booking));
        toast.success(t("booking.created", { code }));
      }}>
        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <Label htmlFor={`${request.id}-base`}>{t("admin.baseLabel")}</Label>
            <Input id={`${request.id}-base`} type="number" min="0" step="any" required value={base} onChange={(event) => setBase(event.target.value)} />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`${request.id}-taxes`}>{t("admin.taxesLabel")}</Label>
            <Input id={`${request.id}-taxes`} type="number" min="0" step="any" required value={taxes} onChange={(event) => setTaxes(event.target.value)} />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`${request.id}-fee`}>{t("admin.feeLabel")}</Label>
            <Input id={`${request.id}-fee`} type="number" min="0" step="any" required value={fee} onChange={(event) => setFee(event.target.value)} />
          </div>
        </div>
        <QuoteBreakdown quote={quote} />
        <Button type="submit" variant="emerald" className="w-full whitespace-normal" disabled={quote.total <= 0}>{t("admin.complete")}</Button>
      </form>
    </article>
  );
}

export function AdminAssisted() {
  const { t } = useI18n();
  const { data } = useAppData();
  return (
    <Section title={t("admin.assistedTitle")}>
      {data.assisted.length === 0 ? <p className="text-sm text-muted-foreground">{t("admin.empty")}</p> : (
        <div className="space-y-3">{data.assisted.map((request) => <AssistedCard key={request.id} request={request} />)}</div>
      )}
    </Section>
  );
}

export function AdminReports() {
  const { t } = useI18n();
  const { data, update } = useAppData();
  const setStatus = (report: Report, status: Report["status"]) => update((prev) => ({
    reports: prev.reports.map((item) => item.id === report.id ? { ...item, status } : item),
  }));

  return (
    <Section title={t("admin.reportsTitle")}>
      {data.reports.length === 0 ? <p className="text-sm text-muted-foreground">{t("admin.empty")}</p> : (
        <div className="space-y-3">
          {data.reports.map((report) => (
            <article key={report.id} className="space-y-3 rounded-2xl border p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-sm font-bold">{report.ref}</p>
                  <p className="text-xs text-muted-foreground">{report.createdAt.slice(0, 10)}</p>
                </div>
                <select aria-label={`${t("common.status")} — ${report.ref}`} className={inputClass} value={report.status} onChange={(event) => setStatus(report, event.target.value as Report["status"])}>
                  {(["new", "reviewing", "closed"] as const).map((status) => <option key={status} value={status}>{t(`admin.reportStatus.${status}`)}</option>)}
                </select>
              </div>
              <p className="text-sm font-bold">{report.category}</p>
              <p className="whitespace-pre-wrap text-sm">{report.description}</p>
              <dl className="space-y-1 text-xs text-muted-foreground">
                <div><dt className="inline font-semibold">{t("transparency.location")}: </dt><dd className="inline">{report.location}</dd></div>
                {report.amount && <div><dt className="inline font-semibold">{t("transparency.amount")}: </dt><dd className="inline">{report.amount}</dd></div>}
                {report.incidentDate && <div><dt className="inline font-semibold">{t("transparency.incidentDate")}: </dt><dd className="inline">{report.incidentDate}</dd></div>}
                {report.contact && <div><dt className="inline font-semibold">{t("transparency.contact")}: </dt><dd className="inline break-all">{report.contact}</dd></div>}
              </dl>
              {report.evidence && <img src={report.evidence} alt={`${t("transparency.evidence")} — ${report.ref}`} className="max-h-72 w-full rounded-xl border object-contain" />}
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
