import { cn } from "../../lib/utils";

export function Logo({ className, showText = true }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="flex h-9 w-9 items-center justify-center border-2 text-primary"
        style={{ borderColor: "var(--primary)", fontFamily: "var(--font-display)" }}
      >
        <span className="text-lg font-semibold leading-none">G</span>
      </div>
      {showText && (
        <div className="leading-tight">
          <p className="font-display text-base font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
            Gestor de Tareas
          </p>
          <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "var(--font-mono)" }}>
            Organiza tu día
          </p>
        </div>
      )}
    </div>
  );
}
