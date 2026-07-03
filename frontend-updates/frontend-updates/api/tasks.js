const API_BASE = "http://localhost:4000/api/tasks";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const tasksApi = {
  list: () => fetch(API_BASE).then(handle),

  create: (task) =>
    fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    }).then(handle),

  update: (id, task) =>
    fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    }).then(handle),

  toggle: (id) =>
    fetch(`${API_BASE}/${id}/toggle`, { method: "PATCH" }).then(handle),

  remove: (id) =>
    fetch(`${API_BASE}/${id}`, { method: "DELETE" }).then(handle),
};
