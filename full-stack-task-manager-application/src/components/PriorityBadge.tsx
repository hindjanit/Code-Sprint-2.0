import React from 'react';

interface PriorityBadgeProps {
  priority: 'Low' | 'Medium' | 'High';
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const styles = {
    Low: 'bg-blue-100 text-blue-800 border-blue-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    High: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${styles[priority]}`}
    >
      {priority}
    </span>
  );
};

export default PriorityBadge;
