/**
 * validateTask.js
 * ------------------------------------------------------------------
 * "Never trust the client." Every request body is checked here
 * before it reaches the controller or model. Two layers, as the
 * brief describes it:
 *   1. Syntactic validation — is the shape/type correct?
 *   2. Semantic validation  — does the value make sense?
 * ------------------------------------------------------------------
 */

const VALID_PRIORITIES = ["low", "medium", "high"];

/** Validates the body of POST /api/tasks (title required). */
function validateCreateTask(req, res, next) {
  const errors = collectTaskErrors(req.body, { requireTitle: true });

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: "Validation failed.",
      details: errors,
    });
  }

  next();
}

/** Validates the body of PUT /api/tasks/:id (all fields optional). */
function validateUpdateTask(req, res, next) {
  if (Object.keys(req.body || {}).length === 0) {
    return res.status(400).json({
      success: false,
      error: "Request body cannot be empty. Provide at least one field to update.",
    });
  }

  const errors = collectTaskErrors(req.body, { requireTitle: false });

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: "Validation failed.",
      details: errors,
    });
  }

  next();
}

/** Validates that :id is a positive integer, and attaches it as req.taskId. */
function validateIdParam(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      error: "Task id must be a positive integer.",
    });
  }

  req.taskId = id;
  next();
}

/** Shared field-level checks for create and update payloads. */
function collectTaskErrors(body = {}, { requireTitle }) {
  const errors = [];

  if (requireTitle && (!body.title || typeof body.title !== "string" || !body.title.trim())) {
    errors.push("title is required and must be a non-empty string.");
  } else if (body.title !== undefined && (typeof body.title !== "string" || !body.title.trim())) {
    errors.push("title must be a non-empty string.");
  }

  if (body.description !== undefined && typeof body.description !== "string") {
    errors.push("description must be a string.");
  }

  if (body.priority !== undefined && !VALID_PRIORITIES.includes(body.priority)) {
    errors.push(`priority must be one of: ${VALID_PRIORITIES.join(", ")}.`);
  }

  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    errors.push("completed must be a boolean (true or false).");
  }

  return errors;
}

module.exports = { validateCreateTask, validateUpdateTask, validateIdParam };
