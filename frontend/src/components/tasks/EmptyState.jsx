import { Plus } from "lucide-react";
import { Button } from "../common/Button";

export function EmptyState({ onCreate }) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-border bg-card px-6 py-16 text-center">
      <p className="font-display text-lg font-semibold text-foreground">No tienes tareas aún</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Cuando crees tu primera tarea aparecerá aquí. Empieza organizando tu día.
      </p>
      <Button className="mt-6" onClick={onCreate}>
        <Plus />
        Crear primera tarea
      </Button>
    </div>
  );
}
