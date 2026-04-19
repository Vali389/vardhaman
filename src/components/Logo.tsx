import { Link } from "react-router-dom";

export const Logo = ({ light = false }: { light?: boolean }) => (
  <Link to="/" className="flex items-center gap-3 group">
    <div className="relative h-10 w-10 flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="h-10 w-10" fill="none" aria-hidden>
        <path
          d="M6 4 L14 4 L20 22 L26 4 L34 4 L24 30 L16 30 Z"
          fill={light ? "hsl(var(--primary-foreground))" : "hsl(var(--primary))"}
        />
        <path d="M22 12 L30 12 L26 24 Z" fill="hsl(var(--accent))" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span className={`font-display font-bold text-lg tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
        Vardhaman
      </span>
      <span className={`text-[10px] tracking-[0.25em] uppercase ${light ? "text-accent-glow" : "text-accent"}`}>
        Alliance
      </span>
    </div>
  </Link>
);
