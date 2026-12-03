# Task Manager (MERN Stack)

A full-stack Task Manager application built with **MongoDB, Express, React, and Node.js**. It allows you to create, view, edit, and delete tasks with due dates and priority levels.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB (local instance at `mongodb://localhost:27017/taskdb`)

## Features

- **Add Task:** Create new tasks via a modal dialog with task name, description/notes, due date, and priority (`low`, `medium`, `high`).
- **View Tasks:** Displays saved tasks in a scrollable task list.
- **Edit Task:** Reuse the task modal pre-filled with existing task details to update a task.
- **Delete Task:** Remove tasks directly from the task list.

## Project Structure

```text
Task-manager/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── TaskModel.js
│   ├── .env
│   ├── index.js          # Express server, MongoDB connection, schema & CRUD routes
│   └── package.json
└── frontend/
    ├── src/
    │   ├── component/
    │   │   ├── AddTask.jsx   # Modal form for creating and editing tasks
    │   │   ├── Main.jsx      # Main dashboard layout and task list container
    │   │   └── ShowTask.jsx  # Individual task card component
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── vite.config.js
    └── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://localhost:27017`

## Getting Started

### 1. Start the Backend

```bash
cd backend
npm install
npm start
```

The backend server runs on `http://localhost:5000` (using `nodemon index`).

### 2. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in your terminal (typically `http://localhost:5173`).

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Get all tasks |
| `POST` | `/` | Create a new task |
| `PUT` | `/:id` | Update an existing task by ID |
| `DELETE` | `/:id` | Delete a task by ID |

### Task Schema

| Field | Type | Details |
| :--- | :--- | :--- |
| `taskname` | `String` | Required, trimmed |
| `discription` | `String` | Optional, trimmed |
| `dueDate` | `Date` | Defaults to current date |
| `priority` | `String` | `low`, `medium`, `high` (default: `medium`) |
| `createdAt` / `updatedAt` | `Date` | Automatically managed via Mongoose `timestamps` |
