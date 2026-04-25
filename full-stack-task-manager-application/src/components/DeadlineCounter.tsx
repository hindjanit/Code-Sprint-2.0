import React, { useState, useEffect } from 'react';
import { formatDistanceToNow, isPast } from 'date-fns';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';

interface DeadlineCounterProps {
  deadline: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

const DeadlineCounter: React.FC<DeadlineCounterProps> = ({ deadline, status }) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    const updateCounter = () => {
      const deadlineDate = new Date(deadline);
      const overdue = isPast(deadlineDate) && status !== 'Completed';

      setIsOverdue(overdue);
      setTimeLeft(formatDistanceToNow(deadlineDate, { addSuffix: !overdue }));
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, [deadline, status]);

  if (status === 'Completed') {
    return (
      <div className="flex items-center gap-2 text-green-600 text-xs">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>Completed</span>
      </div>
    );
  }

  if (isOverdue) {
    return (
      <div className="flex items-center gap-2 text-red-600 text-xs font-semibold">
        <AlertCircle className="w-3.5 h-3.5" />
        <span>Overdue {timeLeft}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-amber-600 text-xs">
      <Clock className="w-3.5 h-3.5" />
      <span>{timeLeft}</span>
    </div>
  );
};

export default DeadlineCounter;
