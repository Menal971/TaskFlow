import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

// Maps a Postgres row (snake_case) to the shape the frontend components use (camelCase)
const toClientTask = (row) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  priority: row.priority,
  completed: row.completed,
  dueDate: row.due_date,
});

const VALID_PRIORITIES = ["low", "medium", "high"];

// GET /api/tasks - list all tasks, newest first
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM tasks ORDER BY created_at DESC"
    );
    res.json(rows.map(toClientTask));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// POST /api/tasks - create a new task
router.post("/", async (req, res) => {
  const { title, description = "", priority = "medium", dueDate } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  if (!VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: "Priority must be low, medium, or high" });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO tasks (title, description, priority, due_date)
       VALUES ($1, $2, $3, COALESCE($4, now()))
       RETURNING *`,
      [title.trim(), description, priority, dueDate || null]
    );
    res.status(201).json(toClientTask(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

// PUT /api/tasks/:id - full update (used when editing via TaskModal)
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description = "", priority = "medium", completed = false, dueDate } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  if (!VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: "Priority must be low, medium, or high" });
  }

  try {
    const { rows } = await pool.query(
      `UPDATE tasks
       SET title = $1, description = $2, priority = $3, completed = $4,
           due_date = COALESCE($5, due_date), updated_at = now()
       WHERE id = $6
       RETURNING *`,
      [title.trim(), description, priority, completed, dueDate || null, id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Task not found" });
    res.json(toClientTask(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// PATCH /api/tasks/:id/toggle - flip completed state
router.patch("/:id/toggle", async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query(
      `UPDATE tasks
       SET completed = NOT completed, updated_at = now()
       WHERE id = $1
       RETURNING *`,
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Task not found" });
    res.json(toClientTask(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to toggle task" });
  }
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
    if (rowCount === 0) return res.status(404).json({ error: "Task not found" });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;
