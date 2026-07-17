/**
 * taskRoutes.js
 * ------------------------------------------------------------------
 * REST routes for the "tasks" resource.
 * Naming follows: resources are nouns, HTTP methods are verbs.
 *
 *   GET    /api/tasks       -> list all tasks
 *   GET    /api/tasks/:id   -> get one task
 *   POST   /api/tasks       -> create a task
 *   PUT    /api/tasks/:id   -> update a task
 *   DELETE /api/tasks/:id   -> delete a task
 * ------------------------------------------------------------------
 */

const express = require("express");
const router = express.Router();

const {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const {
  validateCreateTask,
  validateUpdateTask,
  validateIdParam,
} = require("../middleware/validateTask");

router.get("/", listTasks);
router.get("/:id", validateIdParam, getTask);
router.post("/", validateCreateTask, createTask);
router.put("/:id", validateIdParam, validateUpdateTask, updateTask);
router.delete("/:id", validateIdParam, deleteTask);

module.exports = router;
