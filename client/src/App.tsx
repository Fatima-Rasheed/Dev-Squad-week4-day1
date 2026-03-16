import React, { useState } from 'react';
import { useTasks } from './hooks/useTasks';

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [taskTitle, setTaskTitle] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      alert("Please enter a task title!");
      return;
    }
    addTask(taskTitle);
    setTaskTitle(''); 
  };

  const completedCount = tasks.filter(t => t.isCompleted).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app-container">
      <h1>Task Master</h1>
      
      {/* Stats Display */}
      <div className="stats-bar">
        <span className="stat-done">✅ Done: <strong>{completedCount}</strong></span>
        <span className="stat-pending">⏳ Pending: <strong>{pendingCount}</strong></span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAdd} className="input-group">
        <input 
          type="text" 
          value={taskTitle} 
          onChange={(e) => setTaskTitle(e.target.value)}
          placeholder="Add a new mission..."
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

      {/* Task List */}
      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <input 
                type="checkbox" 
                checked={task.isCompleted} 
                onChange={() => toggleTask(task.id)} 
              />
              <span 
                onClick={() => toggleTask(task.id)}
                className={`task-text ${task.isCompleted ? 'completed' : ''}`}
              >
                {task.title}
              </span>
            </div>
            <button onClick={() => deleteTask(task.id)} className="delete-btn">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;