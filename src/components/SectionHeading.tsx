import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
};

export const SectionHeading = ({ eyebrow, title, subtitle, align = "center", light = false }: Props) => (
  <Reveal className={`mb-14 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}>
    {eyebrow && (
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""} mb-4`}>
        <span className="h-[2px] w-8 bg-accent" />
        <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold">{eyebrow}</span>
        <span className="h-[2px] w-8 bg-accent" />
      </div>
    )}
    <h2 className={`font-display text-3xl md:text-5xl font-bold leading-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-4 text-base md:text-lg leading-relaxed ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
        {subtitle}
      </p>
    )}
  </Reveal>
);
