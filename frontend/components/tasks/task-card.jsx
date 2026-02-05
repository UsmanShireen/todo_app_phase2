import React from 'react';
import Button from '@/components/ui/button';
import { format } from 'date-fns';

const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {
  const handleCompleteToggle = () => {
    if (onComplete) {
      onComplete(task.id, !task.completed);
    }
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMM dd, yyyy');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <div className="flex items-center mb-2">
            {onComplete ? (
              <input
                type="checkbox"
                checked={task.completed}
                onChange={handleCompleteToggle}
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
              />
            ) : (
              <div className="h-5 w-5 flex items-center justify-center">
                <div className={`w-4 h-4 rounded border ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}`} />
              </div>
            )}
            <h3 className={`ml-3 text-lg font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {task.title}
            </h3>
          </div>

          <p className={`text-gray-600 mb-3 ${task.completed ? 'line-through' : ''}`}>
            {task.description}
          </p>

          <div className="flex items-center text-sm text-gray-500">
            <span>Created: {formatDate(task.created_at)}</span>
            {task.updated_at !== task.created_at && (
              <span className="ml-3">Updated: {formatDate(task.updated_at)}</span>
            )}
          </div>
        </div>

        {onEdit && onDelete && (
          <div className="flex space-x-2 ml-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(task)}
              className="text-blue-600 hover:text-blue-800"
              aria-label="Edit task"
            >
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="text-red-600 hover:text-red-800"
              aria-label="Delete task"
            >
              Delete
            </Button>
          </div>
        )}
      </div>

      <div className="mt-3">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
          task.completed
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;