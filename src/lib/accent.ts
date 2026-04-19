import type { ServiceAccent } from "@/data/services";

export type AccentTokens = {
  gradient: string;          // tailwind bg-gradient-* class
  gradientText: string;      // text-gradient-* class
  bar: string;               // bg-* solid color class for thin bars
  text: string;              // text-* class
  ring: string;              // border color class
  shadow: string;            // box shadow utility
  overlayFrom: string;       // for hero gradient via inline style helper
  overlayHsl: string;        // raw hsl for inline gradients
};

export const accentMap: Record<ServiceAccent, AccentTokens> = {
  gold: {
    gradient: "bg-gradient-gold",
    gradientText: "text-gradient-gold",
    bar: "bg-accent",
    text: "text-accent",
    ring: "border-accent/40",
    shadow: "shadow-gold",
    overlayFrom: "from-accent/30",
    overlayHsl: "40 55% 53%",
  },
  teal: {
    gradient: "bg-gradient-teal",
    gradientText: "text-gradient-teal",
    bar: "bg-teal",
    text: "text-teal",
    ring: "border-teal/40",
    shadow: "shadow-elegant",
    overlayFrom: "from-teal/30",
    overlayHsl: "178 65% 38%",
  },
  terracotta: {
    gradient: "bg-gradient-terracotta",
    gradientText: "text-gradient-terracotta",
    bar: "bg-terracotta",
    text: "text-terracotta",
    ring: "border-terracotta/40",
    shadow: "shadow-elegant",
    overlayFrom: "from-terracotta/30",
    overlayHsl: "14 70% 52%",
  },
  emerald: {
    gradient: "bg-gradient-emerald",
    gradientText: "text-gradient-emerald",
    bar: "bg-emerald",
    text: "text-emerald",
    ring: "border-emerald/40",
    shadow: "shadow-elegant",
    overlayFrom: "from-emerald/30",
    overlayHsl: "158 60% 35%",
  },
  royal: {
    gradient: "bg-gradient-royal",
    gradientText: "text-gradient-royal",
    bar: "bg-royal",
    text: "text-royal",
    ring: "border-royal/40",
    shadow: "shadow-elegant",
    overlayFrom: "from-royal/30",
    overlayHsl: "248 55% 48%",
  },
};
