import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Lock, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { PinForm } from "@/components/mandela/PinForm";
import { AdminBookings, AdminMoments } from "@/components/mandela/AdminReviews";
import { CloudRecovery } from "@/components/mandela/CloudRecovery";
import { AdminSettings } from "@/components/mandela/AdminSettings";
import { AdminAssisted, AdminReports } from "@/components/mandela/AdminAssistance";
import { Section } from "@/components/mandela/PageHeader";
import { TONES } from "@/components/mandela/tones";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { ADMIN_SESSION_KEY } from "@/lib/mandela";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Mandela Apps" },
      { name: "description", content: "Owner panel to manage Mandela Apps content." },
      { property: "og:title", content: "Admin — Mandela Apps" },
      { property: "og:description", content: "Owner panel to manage Mandela Apps content." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

interface CrudField {
  key: string;
  type?: "text" | "number" | "textarea" | "select";
  options?: string[];
}

function CrudList<T extends { id: string }>({
  title,
  items,
  fields,
  onChange,
  summary,
}: {
  title: string;
  items: T[];
  fields: CrudField[];
  onChange: (items: T[]) => void;
  summary: (item: T) => string;
}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState<Record<string, string> | null>(null);

  const openEdit = (item?: T) => {
    const rec = (item ?? {}) as Record<string, unknown>;
    const d: Record<string, string> = { id: String(rec["id"] ?? "") };
    for (const f of fields) d[f.key] = rec[f.key] == null ? (f.options?.[0] ?? "") : String(rec[f.key]);
    setDraft(d);
  };

  const save = () => {
    if (!draft) return;
    const obj: Record<string, unknown> = { id: draft["id"] || crypto.randomUUID() };
    for (const f of fields) obj[f.key] = f.type === "number" ? Number(draft[f.key]) || 0 : (draft[f.key] ?? "");
    const item = obj as unknown as T;
    const exists = items.some((i) => i.id === item.id);
    onChange(exists ? items.map((i) => (i.id === item.id ? item : i)) : [...items, item]);
    setDraft(null);
    toast.success(t("admin.saved"));
  };

  return (
    <Section title={title}>
      {items.length === 0 && <p className="mb-3 text-sm text-muted-foreground">{t("admin.empty")}</p>}
      <ul className="mb-4 space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-2 rounded-2xl border p-3">
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">{summary(item)}</span>
            <Button size="icon" variant="ghost" aria-label={t("admin.edit")} onClick={() => openEdit(item)}>
              <Pencil />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label={t("admin.delete")}
              className="text-destructive"
              onClick={() => {
                if (!window.confirm(t("admin.deleteConfirm"))) return;
                onChange(items.filter((i) => i.id !== item.id));
                toast.success(t("admin.deleted"));
              }}
            >
              <Trash2 />
            </Button>
          </li>
        ))}
      </ul>
      <Button variant="emerald" className="w-full" onClick={() => openEdit()}>
        <Plus />
        {t("admin.add")}
      </Button>
      <Dialog open={!!draft} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent className="max-h-[90vh] max-w-sm overflow-y-auto rounded-3xl">
          <DialogTitle>{draft?.["id"] ? t("admin.edit") : t("admin.add")}</DialogTitle>
          {draft && (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                save();
              }}
            >
              {fields.map((f) => {
                const id = `adm-${f.key}`;
                const value = draft[f.key] ?? "";
                const set = (v: string) => setDraft({ ...draft, [f.key]: v });
                return (
                  <div key={f.key} className="space-y-1">
                    <Label htmlFor={id}>{t(`admin.fields.${f.key}`)}</Label>
                    {f.type === "textarea" ? (
                      <Textarea id={id} value={value} onChange={(e) => set(e.target.value)} />
                    ) : f.type === "select" ? (
                      <select
                        id={id}
                        value={value}
                        onChange={(e) => set(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                      >
                        {f.options?.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <Input
                        id={id}
                        type={f.type === "number" ? "number" : "text"}
                        value={value}
                        required={f.key === fields[0]?.key}
                        onChange={(e) => set(e.target.value)}
                      />
                    )}
                  </div>
                );
              })}
              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setDraft(null)}>
                  {t("admin.cancel")}
                </Button>
                <Button type="submit" variant="emerald" className="flex-1">
                  {t("admin.save")}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function AdminPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { data, update, reset } = useAppData();
  const [unlocked, setUnlocked] = useState(false);
  const [cargo, setCargo] = useState(data.cargo);

  useEffect(() => {
    setUnlocked(window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "1");
  }, []);
  useEffect(() => setCargo(data.cargo), [data.cargo]);

  if (!unlocked) {
    return (
      <div className="px-6 py-12">
        <PinForm onSuccess={() => setUnlocked(true)} />
      </div>
    );
  }

  return (
    <div className="space-y-4 px-4 py-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">{t("admin.title")}</h1>
          <p className="text-sm text-muted-foreground">{t("admin.subtitle")}</p>
        </div>
        <Button
          variant="charcoal"
          size="sm"
          onClick={() => {
            window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
            void navigate({ to: "/" });
          }}
        >
          <Lock />
          {t("admin.lock")}
        </Button>
      </div>

      <Tabs defaultValue="bookings">
        <TabsList className="flex h-auto w-full flex-wrap">
          {(["bookings", "assisted", "airlines", "cargo", "visa", "jobs", "ads", "moments", "reports", "settings"] as const).map((k) => (
            <TabsTrigger key={k} value={k} className="shrink-0 text-xs">
              {t(`admin.tabs.${k}`)}
            </TabsTrigger>
          ))}
          <TabsTrigger value="recovery" className="shrink-0 text-xs">{t("recovery.tab")}</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="mt-4"><AdminBookings /></TabsContent>
        <TabsContent value="assisted" className="mt-4"><AdminAssisted /></TabsContent>
        <TabsContent value="moments" className="mt-4"><AdminMoments /></TabsContent>
        <TabsContent value="reports" className="mt-4"><AdminReports /></TabsContent>
        <TabsContent value="recovery" className="mt-4"><CloudRecovery /></TabsContent>
        <TabsContent value="settings" className="mt-4"><AdminSettings /></TabsContent>

        <TabsContent value="airlines" className="mt-4">
          <CrudList
            title={t("admin.tabs.airlines")}
            items={data.airlines}
            onChange={(airlines) => update({ airlines })}
            summary={(a) => `${a.name} · AED ${a.price}`}
            fields={[
              { key: "name" },
              { key: "code" },
              { key: "price", type: "number" },
              { key: "businessPrice", type: "number" },
              { key: "taxes", type: "number" },
              { key: "durationMinutes", type: "number" },
              { key: "stops" },
              { key: "cancellation", type: "textarea" },
              { key: "meals", type: "textarea" },
            ]}
          />
        </TabsContent>

        <TabsContent value="cargo" className="mt-4">
          <Section title={t("admin.cargoSettings")}>
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                update({ cargo });
                toast.success(t("admin.saved"));
              }}
            >
              <div className="space-y-1">
                <Label htmlFor="express-rate">{t("admin.fields.expressRatePerKg")}</Label>
                <Input id="express-rate" type="number" min="0" step="0.5" value={cargo.expressRatePerKg}
                  onChange={(e) => setCargo({ ...cargo, expressRatePerKg: Number(e.target.value) || 0 })} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="express-days">{t("admin.fields.expressDays")}</Label>
                <Input id="express-days" value={cargo.expressDays}
                  onChange={(e) => setCargo({ ...cargo, expressDays: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="rate">{t("admin.fields.standardRatePerKg")}</Label>
                <Input
                  id="rate"
                  type="number"
                  step="0.5"
                  value={cargo.standardRatePerKg}
                  onChange={(e) => setCargo({ ...cargo, standardRatePerKg: Number(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="minkg">{t("admin.fields.minKg")}</Label>
                <Input
                  id="minkg"
                  type="number"
                  value={cargo.minKg}
                  onChange={(e) => setCargo({ ...cargo, minKg: Number(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="days">{t("admin.fields.standardDays")}</Label>
                <Input
                  id="days"
                  value={cargo.standardDays}
                  onChange={(e) => setCargo({ ...cargo, standardDays: e.target.value })}
                />
              </div>
              <Button type="submit" variant="emerald" className="w-full">
                {t("admin.save")}
              </Button>
            </form>
          </Section>
        </TabsContent>

        <TabsContent value="visa" className="mt-4 space-y-4">
          <CrudList
            title={t("admin.visaSteps")}
            items={data.visaSteps}
            onChange={(visaSteps) => update({ visaSteps })}
            summary={(s) => s.title}
            fields={[{ key: "title" }, { key: "description", type: "textarea" }, { key: "duration" }]}
          />
          <CrudList
            title={t("admin.visaPrices")}
            items={data.visaPrices}
            onChange={(visaPrices) => update({ visaPrices })}
            summary={(p) => `${p.type} · AED ${p.officialFee}`}
            fields={[{ key: "type" }, { key: "officialFee", type: "number" }, { key: "taxes", type: "number" }, { key: "processing" }]}
          />
        </TabsContent>

        <TabsContent value="jobs" className="mt-4">
          <CrudList
            title={t("admin.tabs.jobs")}
            items={data.jobs}
            onChange={(jobs) => update({ jobs })}
            summary={(j) => `${j.title} · ${j.location}`}
            fields={[
              { key: "title" },
              { key: "company" },
              { key: "location" },
              { key: "salary" },
              { key: "jobType" },
            ]}
          />
        </TabsContent>

        <TabsContent value="ads" className="mt-4">
          <CrudList
            title={t("admin.tabs.ads")}
            items={data.ads}
            onChange={(ads) => update({ ads })}
            summary={(a) => `${a.partner} · ${a.title}`}
            fields={[
              { key: "title" },
              { key: "partner" },
              { key: "subtitle" },
              { key: "link" },
              { key: "tone", type: "select", options: TONES },
            ]}
          />
        </TabsContent>
      </Tabs>

      <Button
        variant="outline"
        className="w-full text-destructive"
        onClick={() => {
          if (!window.confirm(t("admin.resetConfirm"))) return;
          reset();
          toast.success(t("admin.saved"));
        }}
      >
        <RotateCcw />
        {t("admin.reset")}
      </Button>
    </div>
  );
}
