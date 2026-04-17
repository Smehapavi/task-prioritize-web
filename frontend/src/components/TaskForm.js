import React, { useState } from 'react';

const initialForm = {
  title: '',
  deadline: '',
  importance: 3,
  estimatedTime: 1,
};

function TaskForm({ onTaskCreated }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: name === 'importance' || name === 'estimatedTime' ? Number(value) : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onTaskCreated(form);
    setForm(initialForm);
  };

  return (
    <section className="form-card">
      <h2>Create New Task</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Task Title
          <input name="title" value={form.title} onChange={handleChange} required placeholder="Enter task title" />
        </label>
        <label>
          Deadline
          <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required />
        </label>
        <label>
          Importance
          <select name="importance" value={form.importance} onChange={handleChange}>
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          Estimated Time (hours)
          <input type="number" min="1" name="estimatedTime" value={form.estimatedTime} onChange={handleChange} required />
        </label>
        <div>
          <button type="submit">Add Task</button>
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
