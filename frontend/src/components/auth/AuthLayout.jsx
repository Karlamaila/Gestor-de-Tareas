import { Logo } from "../common/Logo";

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        {/* Tarjeta estilo página de cuaderno: margen rojo a la izquierda, borde fino, sin sombra difusa */}
        <div
          className="relative border border-border bg-card p-7 shadow-[var(--shadow-soft)] sm:p-8"
          style={{ borderLeftWidth: "3px", borderLeftColor: "var(--destructive)" }}
        >
          <div className="mb-6 space-y-1 pl-3">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
          <div className="pl-3">{children}</div>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
      </div>
    </div>
  );
}
