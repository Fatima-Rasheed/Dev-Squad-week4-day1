import express, { Request, Response } from 'express';
import cors from 'cors';
import { Task } from './types/task';

const app = express();
app.use(cors()); // Allows Frontend to connect
app.use(express.json()); // Parses JSON bodies

let tasks: Task[] = []; // In-memory storage

// GET: Fetch all tasks
app.get('/api/tasks', (req: Request, res: Response) => {
  res.json(tasks);
});

// POST: Add task + Validation
app.post('/api/tasks', (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    isCompleted: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT: Toggle completion
app.put('/api/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  task.isCompleted = !task.isCompleted;
  res.json(task);
});

// DELETE: Remove task
app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  tasks = tasks.filter(t => t.id !== req.params.id);
  res.status(204).send();
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));