import React, { useState } from 'react';
import { Task } from '../types';
import PriorityBadge from './PriorityBadge';
import StatusBadge from './StatusBadge';
import DeadlineCounter from './DeadlineCounter';
import { Trash2, Edit2, Check } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: 'Pending' | 'In Progress' | 'Completed') => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <div
      className="group bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-blue-300 transition duration-200"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="flex-1 text-sm font-semibold text-gray-800 line-clamp-2">
          {task.title}
        </h3>
        {showActions && (
          <div className="flex gap-1 flex-shrink-0">
            <button
              onClick={() => onStatusChange(task._id, 'Completed')}
              className="p-1.5 text-green-600 hover:bg-green-50 rounded transition"
              title="Mark as completed"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition"
              title="Edit task"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="p-1.5 text-red-600 hover:bg-red-50 rounded transition"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Badges */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <PriorityBadge priority={task.priority} />
        <StatusBadge status={task.status} />
      </div>

      {/* Deadline */}
      <div className="border-t border-gray-100 pt-3">
        <DeadlineCounter deadline={task.deadline} status={task.status} />
      </div>
    </div>
  );
};

export default TaskCard;
