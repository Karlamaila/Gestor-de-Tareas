import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Textarea } from "../common/Textarea";
import { cn } from "../../lib/utils";

export function TaskFormModal({ open, task, categories = [], onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pendiente");
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(task?.title ?? "");
      setDescription(task?.description ?? "");
      setStatus(task?.status ?? "pendiente");
      setCategoryId(task?.category_id ?? "");
    }
  }, [open, task]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: task?.id,
      title: title.trim(),
      description: description.trim(),
      status,
      category_id: categoryId || null,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg border border-border bg-card shadow-[var(--shadow-elevated)] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              {task ? "Editar tarea" : "Nueva tarea"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {task ? "Actualiza los detalles de tu tarea." : "Añade una tarea a tu lista."}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5">
          <Input
            label="Título"
            name="title"
            placeholder="Ej. Preparar presentación"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Textarea
            label="Descripción"
            name="description"
            placeholder="Describe brevemente la tarea..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="space-y-1.5">
            <span className="text-sm font-medium text-foreground">Estado</span>
            <div className="grid grid-cols-2 gap-2">
              {["pendiente", "completada"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={cn(
                    "flex items-center justify-center gap-2 border px-3 py-2.5 text-sm font-medium capitalize transition-colors",
                    status === s
                      ? "border-primary bg-primary-soft text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="category" className="text-sm font-medium text-foreground">
              Categoría
            </label>
            <select
              id="category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="h-11 w-full border border-input bg-card px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:border-primary"
            >
              <option value="">Sin categoría</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
