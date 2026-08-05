import { useEffect, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Navbar } from "../components/layout/Navbar";
import { Button } from "../components/common/Button";
import { TaskCard } from "../components/tasks/TaskCard";
import { TaskFormModal } from "../components/tasks/TaskFormModal";
import { EmptyState } from "../components/tasks/EmptyState";
import { CategoryBar } from "../components/tasks/CategoryBar";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getCategories,
  createCategory,
  deleteCategory,
} from "../services/api";
import { cn } from "../lib/utils";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("todas");
  const [categoryFilter, setCategoryFilter] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      const [tasksData, categoriesData] = await Promise.all([getTasks(), getCategories()]);
      setTasks(tasksData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message || "No se pudieron cargar tus tareas.");
    } finally {
      setLoading(false);
    }
  }

  const categoryById = useMemo(() => {
    const map = new Map();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      done: tasks.filter((t) => t.status === "completada").length,
      pending: tasks.filter((t) => t.status === "pendiente").length,
    }),
    [tasks],
  );

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchesFilter = filter === "todas" || t.status === filter;
      const matchesCategory = !categoryFilter || t.category_id === categoryFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q || t.title.toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q);
      return matchesFilter && matchesCategory && matchesQuery;
    });
  }, [tasks, filter, categoryFilter, query]);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    setModalOpen(true);
  };

  const handleDelete = async (task) => {
    const prev = tasks;
    setTasks((t) => t.filter((x) => x.id !== task.id));
    try {
      await deleteTask(task.id);
    } catch (err) {
      setTasks(prev);
      setError(err.message || "No se pudo eliminar la tarea.");
    }
  };

  const handleSave = async (data) => {
    setError("");
    try {
      if (data.id) {
        const updated = await updateTask(data.id, {
          title: data.title,
          description: data.description,
          status: data.status,
          category_id: data.category_id,
        });
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      } else {
        const created = await createTask({
          title: data.title,
          description: data.description,
          status: data.status,
          category_id: data.category_id,
        });
        setTasks((prev) => [created, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.message || "No se pudo guardar la tarea.");
    }
  };

  const handleCreateCategory = async (category) => {
    try {
      const created = await createCategory(category);
      setCategories((prev) => [...prev, created]);
    } catch (err) {
      setError(err.message || "No se pudo crear la categoría.");
    }
  };

  const handleDeleteCategory = async (category) => {
    if (!confirm(`¿Eliminar la categoría "${category.name}"? Las tareas quedarán sin categoría.`)) return;
    try {
      await deleteCategory(category.id);
      setCategories((prev) => prev.filter((c) => c.id !== category.id));
      setTasks((prev) =>
        prev.map((t) => (t.category_id === category.id ? { ...t, category_id: null } : t)),
      );
      if (categoryFilter === category.id) setCategoryFilter(null);
    } catch (err) {
      setError(err.message || "No se pudo eliminar la categoría.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Mis tareas
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Organiza tu día y mantén el foco en lo importante.
            </p>
          </div>
          <Button size="lg" onClick={openCreate}>
            <Plus />
            Crear nueva tarea
          </Button>
        </div>

        {error && (
          <div className="mt-4 border border-destructive/30 bg-destructive/10 px-4 py-2 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="mt-6 flex divide-x divide-border border border-border bg-card">
          <Stat label="Total" value={stats.total} />
          <Stat label="Pendientes" value={stats.pending} accent="var(--warning)" />
          <Stat label="Completadas" value={stats.done} accent="var(--success)" />
        </div>

        <div className="mt-6 space-y-4">
          <CategoryBar
            categories={categories}
            activeId={categoryFilter}
            onSelect={setCategoryFilter}
            onCreate={handleCreateCategory}
            onDelete={handleDeleteCategory}
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Buscar tareas..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-10 w-full border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary"
              />
            </div>

            <div className="flex gap-5 border-b border-border sm:border-none">
              {["todas", "pendiente", "completada"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "border-b-2 pb-2 text-xs font-medium uppercase tracking-wide transition-colors sm:pb-1",
                    filter === f
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="border border-dashed border-border bg-card px-6 py-12 text-center">
              <p className="text-sm text-muted-foreground">Cargando tus tareas...</p>
            </div>
          ) : tasks.length === 0 ? (
            <EmptyState onCreate={openCreate} />
          ) : filtered.length === 0 ? (
            <div className="border border-dashed border-border bg-card px-6 py-12 text-center">
              <p className="text-sm text-muted-foreground">No hay tareas que coincidan con tu búsqueda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  category={categoryById.get(task.category_id)}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <TaskFormModal
        open={modalOpen}
        task={editing}
        categories={categories}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className="flex flex-1 flex-col gap-1 px-5 py-4">
      <p
        className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {label}
      </p>
      <p className="font-display text-3xl font-semibold" style={{ color: accent ?? "var(--foreground)" }}>
        {value}
      </p>
    </div>
  );
}
