import { motion } from "framer-motion";
import { ReactNode } from "react";
import { accentMap } from "@/lib/accent";
import type { ServiceAccent } from "@/data/services";

type Props = {
  image: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  height?: "tall" | "screen";
  accent?: ServiceAccent;
};

export const PageHero = ({
  image,
  eyebrow,
  title,
  subtitle,
  children,
  height = "tall",
  accent = "gold",
}: Props) => {
  const a = accentMap[accent];
  return (
    <section
      className={`relative w-full overflow-hidden ${height === "screen" ? "h-screen" : "h-[70vh] min-h-[520px]"}`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center animate-kenburns"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, hsl(${a.overlayHsl} / 0.25) 0%, transparent 40%, hsl(222 60% 10% / 0.85) 100%)`,
        }}
      />

      <div className="relative h-full container-custom flex items-end pb-20 md:pb-28">
        <div className="max-w-3xl text-primary-foreground">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className={`h-[2px] w-10 ${a.bar}`} />
              <span className={`${a.text} uppercase tracking-[0.3em] text-xs font-medium`}>{eyebrow}</span>
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-5"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
