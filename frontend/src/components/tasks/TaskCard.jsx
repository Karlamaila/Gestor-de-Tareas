import { Pencil, Trash2 } from "lucide-react";
import { Button } from "../common/Button";
import { cn } from "../../lib/utils";

export function TaskCard({ task, category, onEdit, onDelete }) {
  const isDone = task.status === "completada";

  return (
    <article className="group relative flex flex-col justify-between gap-4 border border-border bg-card p-5 transition-colors duration-150 hover:border-primary/40">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "font-display text-lg font-semibold leading-snug text-foreground",
              isDone && "text-muted-foreground line-through decoration-muted-foreground/50",
            )}
          >
            {task.title}
          </h3>
          <StatusStamp status={task.status} />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {task.description}
        </p>
        {category && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: category.color }} />
            {category.name}
          </span>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 border-t border-border pt-3">
        <Button variant="ghost" size="sm" onClick={() => onEdit?.(task)} aria-label={`Editar ${task.title}`}>
          <Pencil />
          Editar
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete?.(task)}
          aria-label={`Eliminar ${task.title}`}
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 />
          Eliminar
        </Button>
      </div>
    </article>
  );
}

function StatusStamp({ status }) {
  const isDone = status === "completada";
  return (
    <span
      className={cn(
        "ink-stamp shrink-0 px-2 py-0.5 text-[10px] font-semibold",
        isDone ? "text-success" : "text-warning",
      )}
    >
      {isDone ? "Hecho" : "Pendiente"}
    </span>
  );
}
