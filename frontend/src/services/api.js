import { supabase } from './supabaseClient'

const BASE_URL = import.meta.env.VITE_BACKEND_URL

async function authFetch(path, options = {}) {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Error ${res.status}`)
  }

  if (res.status === 204) return null
  return res.json()
}

// ---- Tareas ----
export const getTasks = (params = {}) => {
  const query = new URLSearchParams(params).toString()
  return authFetch(`/tasks${query ? `?${query}` : ''}`)
}
export const createTask = (task) =>
  authFetch('/tasks', { method: 'POST', body: JSON.stringify(task) })
export const updateTask = (id, updates) =>
  authFetch(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(updates) })
export const deleteTask = (id) =>
  authFetch(`/tasks/${id}`, { method: 'DELETE' })

// ---- Categorías ----
export const getCategories = () => authFetch('/categories')
export const createCategory = (category) =>
  authFetch('/categories', { method: 'POST', body: JSON.stringify(category) })
export const updateCategory = (id, updates) =>
  authFetch(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(updates) })
export const deleteCategory = (id) =>
  authFetch(`/categories/${id}`, { method: 'DELETE' })