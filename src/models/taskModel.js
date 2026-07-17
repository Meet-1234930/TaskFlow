/**
 * taskModel.js
 * ------------------------------------------------------------------
 * In-memory "database" for tasks.
 *
 * Project 2 is scoped to API logic, not persistence — so data lives
 * in memory and resets when the server restarts. The functions below
 * are written the way a real data-access layer would be, so swapping
 * this file for a real database module (MongoDB, PostgreSQL, etc.)
 * later means changing ONE file, not the routes or controllers.
 * ------------------------------------------------------------------
 */

let tasks = [
  {
    id: 1,
    title: "Set up project repository",
    description: "Initialize git and push the starter scaffold.",
    completed: true,
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Design API endpoints",
    description: "Plan REST routes following resource-noun conventions.",
    completed: false,
    priority: "medium",
    createdAt: new Date().toISOString(),
  },
];

let nextId = 3;

/** Return every task, optionally filtered by completion status. */
function getAll({ completed } = {}) {
  if (completed === undefined) return tasks;
  const isCompleted = completed === "true";
  return tasks.filter((task) => task.completed === isCompleted);
}

/** Find a single task by numeric id. Returns undefined if not found. */
function getById(id) {
  return tasks.find((task) => task.id === id);
}

/** Create and store a new task, returning the created record. */
function create({ title, description = "", priority = "medium" }) {
  const task = {
    id: nextId++,
    title,
    description,
    completed: false,
    priority,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
}

/** Partially update an existing task. Returns the updated record or null. */
function update(id, updates) {
  const task = getById(id);
  if (!task) return null;

  const allowedFields = ["title", "description", "completed", "priority"];
  allowedFields.forEach((field) => {
    if (updates[field] !== undefined) task[field] = updates[field];
  });

  return task;
}

/** Delete a task by id. Returns true if a task was removed. */
function remove(id) {
  const initialLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== id);
  return tasks.length < initialLength;
}

module.exports = { getAll, getById, create, update, remove };
