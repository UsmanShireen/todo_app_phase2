import React from 'react';
import TaskCard from './task-card';

const TaskList = ({ tasks, onEdit, onDelete, onComplete, showActions = false }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No tasks found</p>
        <p className="text-gray-400 mt-2">Create your first task to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={showActions ? onEdit : undefined}
          onDelete={showActions ? onDelete : undefined}
          onComplete={showActions ? onComplete : undefined}
        />
      ))}
    </div>
  );
};

export default TaskList;