import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Images, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ImageUpload } from "@/components/mandela/ImageUpload";
import { PageHeader, Section } from "@/components/mandela/PageHeader";
import { Segmented } from "@/components/mandela/Segmented";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import type { Moment } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";

export const Route = createFileRoute("/moments")({
  head: () => pageHead("Moments", "Travel stories and verified cargo deliveries from our community."),
  component: MomentsPage,
});

function MomentCard({ m }: { m: Moment }) {
  const { t, td } = useI18n();
  const { update } = useAppData();
  const [text, setText] = useState("");
  return (
    <article className="overflow-hidden rounded-3xl border bg-card shadow-card">
      {m.image && <img src={m.image} alt="" className="aspect-video w-full object-cover" />}
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="font-bold">{m.author}</p>
          <span className="inline-flex items-center gap-1 rounded-full border border-gold px-2 py-0.5 text-[11px] font-bold">
            {m.kind === "delivery" && <BadgeCheck className="size-3.5 text-emerald" />}
            {t(`moments.${m.kind}`)}
          </span>
        </div>
        <p className="text-sm">{td(m.text)}</p>
        {m.status === "pending" && <p className="text-xs font-semibold text-flag-red">{t("moments.pending")}</p>}
        {m.status === "approved" && (
          <div className="space-y-2 border-t pt-2">
            <p className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
              <MessageCircle className="size-3.5" />
              {t("moments.comments")} ({m.comments.length})
            </p>
            {m.comments.map((c) => (
              <p key={c.id} className="text-xs">
                <span className="font-bold">{c.author}: </span>
                {td(c.text)}
              </p>
            ))}
            <form
              className="flex gap-2 pr-11"
              onSubmit={(e) => {
                e.preventDefault();
                if (!text.trim()) return;
                const comment = { id: crypto.randomUUID(), author: t("moments.guest"), text: text.trim(), createdAt: new Date().toISOString() };
                update((prev) => ({
                  moments: prev.moments.map((x) => (x.id === m.id ? { ...x, comments: [...x.comments, comment] } : x)),
                }));
                setText("");
              }}
            >
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("moments.comment")} className="h-9" />
              <Button type="submit" size="sm" variant="emerald">{t("moments.send")}</Button>
            </form>
          </div>
        )}
      </div>
    </article>
  );
}

function MomentsPage() {
  const { t } = useI18n();
  const { data, update } = useAppData();
  const [author, setAuthor] = useState("");
  const [kind, setKind] = useState<Moment["kind"]>("story");
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const visible = data.moments.filter((m) => m.status === "approved" || (m.ownedHere && m.status === "pending"));

  return (
    <div>
      <PageHeader icon={<Images />} title={t("moments.title")} subtitle={t("moments.subtitle")} tone="gold" />
      <div className="-mt-5 space-y-4 px-4">
        <Section title={t("moments.share")}>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!author.trim() || !text.trim()) return;
              const m: Moment = {
                id: crypto.randomUUID(), author: author.trim(), kind, text: text.trim(),
                ...(image ? { image } : {}), status: "pending", createdAt: new Date().toISOString(), ownedHere: true, comments: [],
              };
              update((prev) => ({ moments: [m, ...prev.moments] }));
              setText(""); setImage("");
              toast.success(t("moments.pendingToast"));
            }}
          >
            <Input required value={author} onChange={(e) => setAuthor(e.target.value)} placeholder={t("moments.author")} aria-label={t("moments.author")} />
            <Segmented label={t("moments.kind")} value={kind} onChange={setKind}
              options={[{ value: "story", label: t("moments.story") }, { value: "delivery", label: t("moments.delivery") }]} />
            <Textarea required value={text} onChange={(e) => setText(e.target.value)} placeholder={t("moments.text")} aria-label={t("moments.text")} />
            <ImageUpload id="moment-photo" label={t("moments.photo")} value={image} onChange={setImage} />
            <Button type="submit" variant="emerald" className="w-full">{t("moments.post")}</Button>
          </form>
        </Section>
        {visible.length === 0 && <p className="text-center text-sm text-muted-foreground">{t("moments.empty")}</p>}
        {visible.map((m) => <MomentCard key={m.id} m={m} />)}
      </div>
    </div>
  );
}
