# TaskFlow API

A RESTful backend API for managing tasks, built as **Project 2: Backend API Development** for the DecodeLabs Full Stack Internship. It handles routing, input validation, and standardized JSON responses using proper HTTP status codes — the "nervous system" that will later connect to a real database and a frontend client.

## 📖 Description

TaskFlow is a task-management API where clients can create, read, update, and delete tasks. It's built with **Node.js and Express**, using an in-memory data store (no database yet — that's the next milestone), and demonstrates the core disciplines of backend engineering:

- **RESTful routing** — resources are nouns (`/tasks`), HTTP methods are verbs (`GET`, `POST`, `PUT`, `DELETE`)
- **Input validation** — every request body and URL parameter is checked before it reaches business logic ("never trust the client")
- **Consistent JSON responses** — every response follows the same `{ success, data/error }` shape
- **Correct HTTP status codes** — `200`, `201`, `204`, `400`, `404`, `429`, `500` used semantically, not arbitrarily
- **Centralized error handling** — one place catches unknown routes and unexpected crashes
- **Rate limiting** — basic protection against request flooding
- **Automated tests** — a smoke-test suite covering the main success and failure paths

## 📁 Project Structure

```
Project 2/
├── server.js                    # Entry point — starts the HTTP server
├── package.json                  # Dependencies and npm scripts
├── .env.example                   # Sample environment variables
├── .gitignore
├── requests.http                   # Manual API requests (VS Code REST Client)
├── src/
│   ├── app.js                       # Express app: middleware, routes, error handling
│   ├── routes/
│   │   └── taskRoutes.js               # Maps HTTP verbs + paths to controllers
│   ├── controllers/
│   │   └── taskController.js            # Request/response logic
│   ├── middleware/
│   │   ├── validateTask.js               # Input validation
│   │   └── errorHandler.js                # 404 + global error handler
│   └── models/
│       └── taskModel.js                    # In-memory data layer (swap for a DB later)
├── tests/
│   └── task.test.js                          # Smoke tests (Node's built-in test runner)
└── README.md
```

## 🚀 How to Run

**Requirements:** [Node.js](https://nodejs.org) v18 or higher (for native `fetch` support in tests).

```bash
# 1. Move into the project folder
cd "Project 2"

# 2. Install dependencies
npm install

# 3. (Optional) Create your own .env from the example
cp .env.example .env

# 4. Start the server
npm start
```

You should see:
```
🚀 TaskFlow API running at http://localhost:5000
   Health check: http://localhost:5000/api/health
```

**For development** (auto-restarts on file changes):
```bash
npm run dev
```

**Run the test suite:**
```bash
npm test
```

## 🧪 Trying the API

Once the server is running, use `curl`, [Postman](https://postman.com), or the included `requests.http` file (works with VS Code's **REST Client** extension).

```bash
# Health check
curl http://localhost:5000/api/health

# Get all tasks
curl http://localhost:5000/api/tasks

# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Ship the API", "priority": "high"}'

# Update a task
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a task
curl -X DELETE http://localhost:5000/api/tasks/1
```

## 📚 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success | Error(s) |
|---|---|---|---|---|
| GET | `/health` | API health check | `200` | — |
| GET | `/tasks` | List all tasks (optional `?completed=true\|false`) | `200` | — |
| GET | `/tasks/:id` | Get a single task | `200` | `400`, `404` |
| POST | `/tasks` | Create a task | `201` | `400` |
| PUT | `/tasks/:id` | Update a task | `200` | `400`, `404` |
| DELETE | `/tasks/:id` | Delete a task | `204` | `400`, `404` |

### Task object

```json
{
  "id": 1,
  "title": "Set up project repository",
  "description": "Initialize git and push the starter scaffold.",
  "completed": false,
  "priority": "medium",
  "createdAt": "2026-07-16T05:53:50.616Z"
}
```

`priority` accepts: `"low"`, `"medium"`, `"high"`.

### Example: successful creation

**Request**
```http
POST /api/tasks
Content-Type: application/json

{ "title": "Write the README", "priority": "high" }
```

**Response — `201 Created`**
```json
{
  "success": true,
  "message": "Task created.",
  "data": {
    "id": 3,
    "title": "Write the README",
    "description": "",
    "completed": false,
    "priority": "high",
    "createdAt": "2026-07-16T05:53:51.564Z"
  }
}
```

### Example: validation failure

**Request**
```http
POST /api/tasks
Content-Type: application/json

{ "description": "missing a title" }
```

**Response — `400 Bad Request`**
```json
{
  "success": false,
  "error": "Validation failed.",
  "details": ["title is required and must be a non-empty string."]
}
```

## 🛠 Tech Stack

| Layer | Tool |
|---|---|
| Runtime | Node.js |
| Framework | Express |
| Validation | Custom middleware |
| Logging | Morgan |
| Rate limiting | express-rate-limit |
| Testing | Node's built-in test runner (`node --test`) |

## ✅ Project Checklist (matches DecodeLabs Project 2 brief)

- [x] API endpoints for GET and POST (plus PUT/DELETE for a complete resource)
- [x] Handles user input and returns structured responses
- [x] Validates request data before processing
- [x] Uses semantic HTTP status codes (`200`, `201`, `204`, `400`, `404`, `429`)
- [x] README documenting setup and endpoints

## 🔭 Next Steps (Future Milestones)

- Swap `taskModel.js` for a real database (MongoDB/PostgreSQL) without touching routes or controllers
- Add authentication (JWT) and authorization middleware
- Add pagination to `GET /tasks`
- Deploy to a hosting provider (Render, Railway, or similar) and add the live URL here

---

Built for the DecodeLabs Full Stack Development Internship, 2026 batch.
