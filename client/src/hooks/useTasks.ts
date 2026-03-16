import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Task } from '../types/task';

const API_URL = 'http://localhost:5000/api/tasks';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // 1. Fetch Tasks (GET)
  const fetchTasks = async () => {
    try {
      const response = await axios.get<Task[]>(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // 2. Add Task (POST)
  const addTask = async (title: string) => {
    const response = await axios.post<Task>(API_URL, { title });
    setTasks((prev) => [...prev, response.data]);
  };

  // 3. Toggle Task (PUT)
  const toggleTask = async (id: string) => {
    const response = await axios.put<Task>(`${API_URL}/${id}`);
    setTasks((prev) => prev.map(t => t.id === id ? response.data : t));
  };

  // 4. Delete Task (DELETE)
  const deleteTask = async (id: string) => {
    await axios.delete(`${API_URL}/${id}`);
    setTasks((prev) => prev.filter(t => t.id !== id));
  };

  useEffect(() => { fetchTasks(); }, []);

  return { tasks, addTask, toggleTask, deleteTask };
};