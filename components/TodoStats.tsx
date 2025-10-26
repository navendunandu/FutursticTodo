'use client';

import { useTransition } from 'react';
import { deleteCompletedTodos } from '@/app/actions/todo.actions';
import { TrashIcon } from '@/components/Icons';

interface TodoStatsProps {
  totalCount: number;
  activeCount: number;
  completedCount: number;
}

export function TodoStats({ totalCount, activeCount, completedCount }: TodoStatsProps) {
  const [isPending, startTransition] = useTransition();

  const handleClearCompleted = () => {
    if (completedCount === 0) return;
    
    startTransition(async () => {
      try {
        await deleteCompletedTodos();
      } catch (error) {
        console.error('Failed to delete completed todos:', error);
      }
    });
  };

  const completionPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="todo-stats">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total</span>
          <span className="stat-value">{totalCount}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active</span>
          <span className="stat-value active">{activeCount}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Completed</span>
          <span className="stat-value completed">{completedCount}</span>
        </div>
      </div>

      {totalCount > 0 && (
        <div className="progress-section">
          <div className="progress-header">
            <span className="progress-label">Progress</span>
            <span className="progress-percentage">{Math.round(completionPercentage)}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      )}

      {completedCount > 0 && (
        <button
          onClick={handleClearCompleted}
          disabled={isPending}
          className="clear-completed-btn"
        >
          <TrashIcon />
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
}
