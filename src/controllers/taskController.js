/**
 * taskController.js
 * ------------------------------------------------------------------
 * Handles the request/response cycle for the /api/tasks resource.
 * Controllers stay thin: parse input, call the model, shape the
 * response. Business rules that need to grow later belong here,
 * not scattered across routes.
 * ------------------------------------------------------------------
 */

const taskModel = require("../models/taskModel");

/** GET /api/tasks — list all tasks, optional ?completed=true|false filter */
function listTasks(req, res) {
  const { completed } = req.query;
  const tasks = taskModel.getAll({ completed });

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
}

/** GET /api/tasks/:id — fetch a single task */
function getTask(req, res) {
  const task = taskModel.getById(req.taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: `No task found with id ${req.taskId}.`,
    });
  }

  res.status(200).json({ success: true, data: task });
}

/** POST /api/tasks — create a new task (validated by middleware first) */
function createTask(req, res) {
  const { title, description, priority } = req.body;
  const task = taskModel.create({ title, description, priority });

  res.status(201).json({
    success: true,
    message: "Task created.",
    data: task,
  });
}

/** PUT /api/tasks/:id — update an existing task */
function updateTask(req, res) {
  const updated = taskModel.update(req.taskId, req.body);

  if (!updated) {
    return res.status(404).json({
      success: false,
      error: `No task found with id ${req.taskId}.`,
    });
  }

  res.status(200).json({
    success: true,
    message: "Task updated.",
    data: updated,
  });
}

/** DELETE /api/tasks/:id — remove a task */
function deleteTask(req, res) {
  const wasDeleted = taskModel.remove(req.taskId);

  if (!wasDeleted) {
    return res.status(404).json({
      success: false,
      error: `No task found with id ${req.taskId}.`,
    });
  }

  // 204 No Content: successful deletion, nothing to return.
  res.status(204).send();
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
