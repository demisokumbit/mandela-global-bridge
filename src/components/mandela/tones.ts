import type { Tone } from "@/lib/mandela";

export const TONES: Tone[] = ["emerald", "gold", "red", "charcoal"];

export const toneClasses: Record<Tone, { tile: string; soft: string; accent: string }> = {
  emerald: {
    tile: "bg-emerald-gradient text-emerald-foreground",
    soft: "bg-emerald-soft text-emerald",
    accent: "text-gold",
  },
  gold: {
    tile: "bg-gold-gradient text-gold-foreground",
    soft: "bg-gold-soft text-gold-foreground",
    accent: "text-flag-red",
  },
  red: {
    tile: "bg-red-gradient text-flag-red-foreground",
    soft: "bg-flag-red-soft text-flag-red",
    accent: "text-gold",
  },
  charcoal: {
    tile: "bg-charcoal-gradient text-charcoal-foreground",
    soft: "bg-charcoal text-gold",
    accent: "text-gold",
  },
};
