import React from 'react';
import { CheckCircle, Clock, Loader } from 'lucide-react';

interface StatusBadgeProps {
  status: 'Pending' | 'In Progress' | 'Completed';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = {
    Pending: {
      bg: 'bg-slate-100',
      text: 'text-slate-800',
      border: 'border-slate-200',
      icon: Clock,
    },
    'In Progress': {
      bg: 'bg-blue-100',
      text: 'text-blue-800',
      border: 'border-blue-200',
      icon: Loader,
    },
    Completed: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      border: 'border-green-200',
      icon: CheckCircle,
    },
  };

  const Icon = config[status].icon;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${config[status].bg} ${config[status].text} ${config[status].border}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {status}
    </div>
  );
};

export default StatusBadge;
