import { Link } from "react-router-dom";
import { UserPlus, Tags, CheckCircle2, Search, ShieldCheck, LayoutGrid } from "lucide-react";
import { Logo } from "../components/common/Logo";
import { Button } from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <PublicNav loggedIn={!!user} />
      <Hero loggedIn={!!user} />
      <HowItWorks />
      <Features />
      <Footer />
    </div>
  );
}

function PublicNav({ loggedIn }) {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-3">
          {loggedIn ? (
            <Link to="/dashboard">
              <Button size="sm">Ir a mi panel</Button>
            </Link>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Iniciar sesión
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Crear cuenta</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function Hero({ loggedIn }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] text-primary"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Gestión de tareas, sin complicaciones
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Organiza tu trabajo como llevarías un buen cuaderno.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Crea tus tareas, agrúpalas por categoría y lleva el control de lo que está
            pendiente y lo que ya terminaste — todo en un solo lugar, ordenado de verdad.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {loggedIn ? (
              <Link to="/dashboard">
                <Button size="lg">Ir a mi panel</Button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg">Crear cuenta gratis</Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline">
                    Ya tengo cuenta
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <ProductIllustration />
      </div>
    </section>
  );
}

function ProductIllustration() {
  const rows = [
    { label: "Preparar presentación", tag: "Trabajo", done: false, color: "var(--warning)" },
    { label: "Revisar apuntes de clase", tag: "Estudio", done: true, color: "var(--success)" },
    { label: "Llamar al dentista", tag: "Personal", done: false, color: "var(--warning)" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="border border-border bg-card shadow-[var(--shadow-elevated)]"
        style={{ borderLeftWidth: "3px", borderLeftColor: "var(--primary)" }}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="font-display text-sm font-semibold text-foreground">Mis tareas</span>
          <span
            className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            3 tareas
          </span>
        </div>
        <ul>
          {rows.map((row, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center border-2"
                  style={{ borderColor: row.color, backgroundColor: row.done ? row.color : "transparent" }}
                >
                  {row.done && <CheckCircle2 className="h-3.5 w-3.5 text-card" strokeWidth={3} />}
                </span>
                <span
                  className={`text-sm ${row.done ? "text-muted-foreground line-through" : "text-foreground"}`}
                >
                  {row.label}
                </span>
              </div>
              <span
                className="ink-stamp shrink-0 px-2 py-0.5 text-[9px]"
                style={{ color: row.color }}
              >
                {row.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Sello decorativo, firma visual del proyecto */}
      <div
        className="ink-stamp absolute -right-4 -top-4 hidden select-none px-3 py-1.5 text-xs sm:block"
        style={{ color: "var(--primary)", backgroundColor: "var(--background)" }}
      >
        Hecho
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      icon: UserPlus,
      title: "Crea tu cuenta",
      text: "Regístrate con tu correo en segundos. Tu sesión queda protegida de principio a fin.",
    },
    {
      n: "02",
      icon: Tags,
      title: "Organiza por categorías",
      text: "Agrupa tus tareas como quieras: trabajo, estudio, personal, o las que tú definas.",
    },
    {
      n: "03",
      icon: CheckCircle2,
      title: "Marca tu progreso",
      text: "Ve de un vistazo cuántas tareas tienes pendientes y cuántas ya completaste.",
    },
  ];

  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p
          className="text-xs font-medium uppercase tracking-[0.2em] text-primary"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Cómo funciona
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
          Tres pasos, nada más.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="relative border-t-2 border-border pt-5">
              <span
                className="absolute -top-3 left-0 bg-card pr-3 text-2xl font-semibold text-muted-foreground/40"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {step.n}
              </span>
              <step.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: LayoutGrid,
      title: "Categorías a tu medida",
      text: "Crea, renombra o elimina categorías cuando quieras. Cada una con su propio color.",
    },
    {
      icon: Search,
      title: "Búsqueda y filtros",
      text: "Encuentra cualquier tarea al instante, filtrando por estado o por categoría.",
    },
    {
      icon: ShieldCheck,
      title: "Tu cuenta, protegida",
      text: "Autenticación real: solo tú puedes ver y editar tus propias tareas.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="border border-border bg-card p-6">
            <item.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
            <h3 className="mt-4 font-display text-base font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <Logo showText={false} />
        <p className="text-xs text-muted-foreground" style={{ fontFamily: "var(--font-mono)" }}>
          Gestor de Tareas — Proyecto académico
        </p>
      </div>
    </footer>
  );
}
