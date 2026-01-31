const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON body
app.use(express.json());

// In-memory tasks storage
let tasks = [
    {id: "1", title: "study node.js", description: "Complete node.js", status: "pending"},
    {id: "2", title: "write blog", description: "Write a blog about express", status: "pending"},
    {id: "3", title: "read book", description: "Read 'Clean Code'", status: "completed"},
];

// Home route
app.get("/", (req, res) => {
  res.send("Task Manager API is running");
});

// CREATE Task (POST)
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title || !description) {
    return res
      .status(400)
      .json({ message: "Title and description are required" });
  }

  const newTask = {
    id: Date.now().toString(),
    title,
    description,
    status: status || "pending",
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// READ All Tasks (GET)
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// READ One Task (GET by ID)
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

// UPDATE Task (PUT)
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, status } = req.body;

  task.title = title || task.title;
  task.description = description || task.description;
  task.status = status || task.status;

  res.json(task);
});

// DELETE Task (DELETE)
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(index, 1);
  res.json({ message: "Task deleted successfully" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
