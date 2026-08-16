# Task Management RESTful API

A modular, lightweight RESTful API built with Node.js and Express for managing task lifecycles and to-do lists. Features interactive API documentation via OpenAPI / Swagger UI, structured in-memory state management, and a strictly decoupled layered architecture.


## Architecture & Project Structure

The project implements a clean Separation of Concerns (SoC), isolating routing, business logic, and in-memory data operations into distinct layers.

├── controllers/          # Business logic, request/response lifecycle, HTTP status codes
│   └── taskController.js
├── routes/               # REST endpoint definitions and controller bindings
│   └── taskRoutes.js
├── openapi.json
├── app.js                # Express app setup, middleware, and route mounting
├── server.js             # Server startup and port binding
├── package.json
└── README.md

## 🧠 Architectural Retrospective: Human Developer vs. AI Generation

This section details the evolutionary design decisions, trade-offs, and structural differences observed between the human-driven implementation and standard AI-generated scaffolding.

### 1. In-Memory Scope & The "Overthinking" Advantage
* **Initial Plan vs. Requirements:**
* The project was initially conceived around a full database layer (Mongoose/MongoDB), reflected in early design thinking and initial commits.
* Once confirmed that a persistent database wasn't strictly required, the storage layer shifted to an efficient in-memory model.
  
* **Why the Extra Code Exists:**
*  Even without a database, the controller layer retains explicit validation, defensive ID lookups,
*   detailed HTTP status management (`200`, `201`, `400`, `404`), and strict structural separation rather than taking shortcuts with inline handlers.

### 2. Commit Flow & Structural Philosophy
* **AI Approach:** AI models generate clean, single-pass structures that take the shortest path to satisfy the prompt without intermediate scaffolding.
* This produces concise, linear code blocks with minimal boilerplate.
* 
* **Human Engineering Approach:** The developer's workflow reflects real-world engineering iteration: planning for scale,
*  decoupling routes from controllers early on, and refining implementation scope based on project constraints.

# Endpoints

| HTTP Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Retrieve all tasks | `200`, `500` |
| `GET` | `/api/tasks/:id` | Retrieve a single task by ID | `200`, `400`, `404` |
| `POST` | `/api/tasks` | Create a new task | `201`, `400` |
| `PUT` | `/api/tasks/:id` | Update an existing task by ID | `200`, `400`, `404` |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | `200`, `404` |
| `GET` | `/api-docs` | Interactive Swagger UI API documentation | `200` |



## 🛠️ Tech Stack & Dependencies

* **Runtime:** Node.js
* **Framework:** Express.js
* **API Documentation:** OpenAPI 3.0 & Swagger UI Express
* **State Management:** In-Memory Array Store
