import type { Tone } from "@/lib/mandela";

export const TONES: Tone[] = ["emerald", "gold", "red", "charcoal"];

/** Flag colors are used only for chips, icons, badges and borders — never behind body text. */
export const toneClasses: Record<Tone, { chip: string; text: string; border: string; soft: string }> = {
  emerald: {
    chip: "bg-emerald text-emerald-foreground",
    text: "text-emerald",
    border: "border-emerald",
    soft: "bg-emerald-soft",
  },
  gold: {
    chip: "bg-gold text-gold-foreground",
    text: "text-gold-foreground",
    border: "border-gold",
    soft: "bg-gold-soft",
  },
  red: {
    chip: "bg-flag-red text-flag-red-foreground",
    text: "text-flag-red",
    border: "border-flag-red",
    soft: "bg-flag-red-soft",
  },
  charcoal: {
    chip: "bg-charcoal text-gold",
    text: "text-charcoal",
    border: "border-charcoal",
    soft: "bg-muted",
  },
};
