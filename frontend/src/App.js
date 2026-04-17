import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API_URL = 'http://localhost:8080/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    const response = await fetch(API_URL);
    if (response.ok) {
      const data = await response.json();
      setTasks(data);
    }
    setLoading(false);
  };

  const handleTaskCreated = async (task) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });

    if (response.ok) {
      await fetchTasks();
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>Smart Task Prioritizer</h1>
        <p>Create tasks and watch priority sort them automatically.</p>
      </header>

      <TaskForm onTaskCreated={handleTaskCreated} />

      <section className="task-section">
        <h2>Task List</h2>
        {loading ? <p>Loading tasks...</p> : <TaskList tasks={tasks} />}
      </section>
    </div>
  );
}

export default App;
