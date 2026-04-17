import React from 'react';

const priorityStyles = {
  HIGH: 'priority-high',
  MEDIUM: 'priority-medium',
  LOW: 'priority-low',
};

function TaskList({ tasks }) {
  if (!tasks.length) {
    return <p>No tasks created yet.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article key={task.id} className="task-card">
          <div className="task-card-header">
            <h3>{task.title}</h3>
            <span className={`priority-pill ${priorityStyles[task.priority] || 'priority-low'}`}>
              {task.priority}
            </span>
          </div>
          <div className="task-meta">
            <span>Deadline: {task.deadline}</span>
            <span>Importance: {task.importance}</span>
            <span>Estimated: {task.estimatedTime}h</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
