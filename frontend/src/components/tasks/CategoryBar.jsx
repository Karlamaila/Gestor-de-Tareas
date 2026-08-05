import { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "../../lib/utils";

const PALETTE = ["#B08A3E", "#4B6B4C", "#3A5A78", "#8A4B6B", "#6B5B95"];

export function CategoryBar({ categories, activeId, onSelect, onCreate, onDelete }) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const color = PALETTE[categories.length % PALETTE.length];
    await onCreate({ name: name.trim(), color });
    setName("");
    setAdding(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
          activeId === null
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border text-muted-foreground hover:border-primary/40",
        )}
      >
        Todas
      </button>

      {categories.map((cat) => (
        <span
          key={cat.id}
          className={cn(
            "group flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
            activeId === cat.id
              ? "border-primary text-primary"
              : "border-border text-muted-foreground hover:border-primary/40",
          )}
        >
          <button onClick={() => onSelect(cat.id)} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
            {cat.name}
          </button>
          <button
            onClick={() => onDelete(cat)}
            className="hidden text-muted-foreground/60 hover:text-destructive group-hover:inline"
            aria-label={`Eliminar categoría ${cat.name}`}
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}

      {adding ? (
        <form onSubmit={handleCreate} className="flex items-center gap-1">
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => !name && setAdding(false)}
            placeholder="Nombre..."
            className="h-7 w-28 rounded-full border border-border bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
          />
        </form>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-1 rounded-full border border-dashed border-border px-3 py-1 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground"
        >
          <Plus className="h-3 w-3" />
          Categoría
        </button>
      )}
    </div>
  );
}
