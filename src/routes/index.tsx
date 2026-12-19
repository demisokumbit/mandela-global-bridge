import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  Boxes,
  Heart,
  Landmark,
  MessageCircle,
  Newspaper,
  Plane,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { AdCarousel } from "@/components/mandela/AdCarousel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n";
import { OFFICIAL_AGENTS, type Moment } from "@/lib/mandela";
import { pageHead } from "@/lib/seo";
import { useAppData } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mandela Global Bridge — Ethiopia & UAE" },
      {
        name: "description",
        content:
          "Official verified platform: visas, passports, flights, cargo and Dubai travel support for the Ethiopian community.",
      },
      { property: "og:title", content: "Mandela Global Bridge — Ethiopia & UAE" },
      {
        property: "og:description",
        content: "Official verified platform for visas, flights, cargo and travel support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LIKES_KEY = "mandela.likes.v1";

type QuickCard = {
  to: string;
  icon: typeof Plane;
  titleKey: string;
  priceKey?: string;
  accent: string;
};

const quickCards: QuickCard[] = [
  { to: "/visa", icon: Landmark, titleKey: "quick.visa", accent: "bg-emerald-soft text-emerald" },
  { to: "/documents", icon: ShieldCheck, titleKey: "quick.passport", priceKey: "quick.passportHint", accent: "bg-gold-soft text-gold-foreground" },
  { to: "/flights", icon: Plane, titleKey: "quick.flights", accent: "bg-flag-red-soft text-flag-red" },
  { to: "/cargo", icon: Boxes, titleKey: "quick.cargo", accent: "bg-emerald-soft text-emerald" },
  { to: "/concierge", icon: Sparkles, titleKey: "quick.arrival", priceKey: "quick.arrivalHint", accent: "bg-gold-soft text-gold-foreground" },
  { to: "/news", icon: Newspaper, titleKey: "quick.tourism", accent: "bg-flag-red-soft text-flag-red" },
];

function AgentChecker() {
  const { t } = useI18n();
  const [code, setCode] = useState("");
  const [result, setResult] = useState<{ ok: boolean; label: string } | null>(null);

  const check = () => {
    const key = code.trim().toUpperCase();
    if (!key) return;
    const role = OFFICIAL_AGENTS[key];
    setResult(role ? { ok: true, label: role } : { ok: false, label: key });
  };

  return (
    <section className="px-4 pt-4">
      <div className="flex items-center gap-2 rounded-2xl border border-emerald/30 bg-emerald-soft px-3 py-2">
        <BadgeCheck className="size-4 shrink-0 text-emerald" />
        <p className="text-[11px] font-extrabold uppercase tracking-wide text-emerald">
          {t("verify.badge")}
        </p>
      </div>
      <div className="mt-2 rounded-2xl border bg-card p-3 shadow-card">
        <p className="text-xs font-bold">{t("verify.title")}</p>
        <div className="mt-2 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setResult(null);
              }}
              onKeyDown={(e) => e.key === "Enter" && check()}
              placeholder="MGB-AGT-0000"
              aria-label={t("verify.placeholder")}
              className="pl-9 uppercase"
            />
          </div>
          <Button type="button" variant="emerald" onClick={check}>
            {t("verify.check")}
          </Button>
        </div>
        {result && (
          <div
            role="status"
            className={cn(
              "mt-2 rounded-xl border px-3 py-2 text-xs font-semibold",
              result.ok
                ? "border-emerald/40 bg-emerald-soft text-emerald"
                : "border-destructive/40 bg-flag-red-soft text-destructive",
            )}
          >
            {result.ok
              ? t("verify.ok", { role: result.label })
              : t("verify.notFound", { code: result.label })}
          </div>
        )}
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{t("verify.warning")}</p>
      </div>
    </section>
  );
}

function QuickAccess() {
  const { t } = useI18n();
  return (
    <section className="pt-5">
      <h2 className="px-4 text-lg font-bold">{t("home.servicesTitle")}</h2>
      <div className="mt-3 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {quickCards.map((c) => (
          <Link
            key={c.titleKey}
            to={c.to}
            className="flex w-28 shrink-0 flex-col items-center gap-2 rounded-2xl border bg-card p-3 text-center shadow-card transition active:scale-[0.97]"
          >
            <span className={cn("grid size-11 place-items-center rounded-xl [&_svg]:size-5", c.accent)}>
              <c.icon />
            </span>
            <span className="text-xs font-bold leading-tight">{t(c.titleKey)}</span>
            {c.priceKey && <span className="text-[10px] font-semibold text-muted-foreground">{t(c.priceKey)}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}

function FeedCard({ m }: { m: Moment }) {
  const { t, td } = useI18n();
  const { update } = useAppData();
  const [liked, setLiked] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    try {
      const liked = JSON.parse(window.localStorage.getItem(LIKES_KEY) ?? "[]") as string[];
      setLiked(liked.includes(m.id));
    } catch {
      /* ignore corrupted storage */
    }
  }, [m.id]);

  const toggleLike = () => {
    const next = !liked;
    setLiked(next);
    try {
      const raw = (JSON.parse(window.localStorage.getItem(LIKES_KEY) ?? "[]") as string[]).filter(
        (id) => (next ? id !== m.id : true),
      );
      window.localStorage.setItem(LIKES_KEY, JSON.stringify(next ? [...raw, m.id] : raw));
    } catch {
      /* ignore corrupted storage */
    }
    update((prev) => ({
      moments: prev.moments.map((x) =>
        x.id === m.id ? { ...x, likes: Math.max(0, (x.likes ?? 0) + (next ? 1 : -1)) } : x,
      ),
    }));
  };

  const comment = () => {
    if (!text.trim()) return;
    const c = {
      id: crypto.randomUUID(),
      author: t("moments.guest"),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    update((prev) => ({
      moments: prev.moments.map((x) => (x.id === m.id ? { ...x, comments: [...x.comments, c] } : x)),
    }));
    setText("");
  };

  return (
    <article className="overflow-hidden rounded-3xl border bg-card shadow-card">
      {m.image && <img src={m.image} alt="" className="aspect-video w-full object-cover" />}
      <div className="space-y-2 p-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-soft text-emerald">
            <BadgeCheck className="size-4" />
          </span>
          <p className="min-w-0 flex-1 truncate text-sm font-bold">{m.author}</p>
          <span className="shrink-0 rounded-full border border-gold px-2 py-0.5 text-[10px] font-extrabold text-gold-foreground">
            {t("feed.verifiedBadge")}
          </span>
        </div>
        <p className="text-sm leading-relaxed">{td(m.text)}</p>
        <div className="flex items-center gap-4 border-t pt-2">
          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={liked}
            className={cn(
              "flex items-center gap-1.5 text-xs font-bold transition active:scale-95",
              liked ? "text-destructive" : "text-muted-foreground",
            )}
          >
            <Heart className={cn("size-4", liked && "fill-destructive")} />
            {m.likes ?? 0}
          </button>
          <span className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
            <MessageCircle className="size-4" />
            {m.comments.length}
          </span>
        </div>
        {m.comments.length > 0 && (
          <div className="space-y-1">
            {m.comments.map((c) => (
              <p key={c.id} className="text-xs">
                <span className="font-bold">{c.author}: </span>
                {td(c.text)}
              </p>
            ))}
          </div>
        )}
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            comment();
          }}
        >
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("moments.comment")} className="h-9" />
          <Button type="submit" size="icon" variant="emerald" aria-label={t("moments.send")} className="size-9">
            <Send className="size-4" />
          </Button>
        </form>
      </div>
    </article>
  );
}

function VerifiedFeed() {
  const { t } = useI18n();
  const { data } = useAppData();
  const feed = useMemo(
    () =>
      data.moments
        .filter((m) => m.status === "approved")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [data.moments],
  );

  return (
    <section className="space-y-3 px-4 pt-6">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-lg font-bold">{t("feed.title")}</h2>
        <Link to="/moments" className="text-xs font-bold text-emerald">
          {t("feed.openMoments")}
        </Link>
      </div>
      <p className="rounded-2xl border border-gold/50 bg-gold-soft px-3 py-2 text-[11px] font-semibold leading-relaxed text-gold-foreground">
        {t("feed.onlyVerified")}
      </p>
      {feed.length === 0 && <p className="text-center text-sm text-muted-foreground">{t("moments.empty")}</p>}
      {feed.map((m) => (
        <FeedCard key={m.id} m={m} />
      ))}
    </section>
  );
}

function Index() {
  const { t } = useI18n();
  return (
    <div className="space-y-1 pb-4">
      <AgentChecker />
      <QuickAccess />
      <div className="px-4 pt-4">
        <AdCarousel />
      </div>
      <VerifiedFeed />
      <section className="px-4 pt-6">
        <Link
          to="/transparency"
          className="flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-card transition active:scale-[0.98]"
        >
          <Sun className="size-7 shrink-0 text-emerald" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">{t("home.trustTitle")}</span>
            <span className="block text-xs text-muted-foreground">{t("transparency.subtitle")}</span>
          </span>
        </Link>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">{t("sos.numbers")}</p>
      </section>
    </div>
  );
}
