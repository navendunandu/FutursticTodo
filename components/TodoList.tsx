'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Todo } from '@/types/database.types';
import { TodoItem } from './TodoItem';
import { FilterIcon } from '@/components/Icons';

interface TodoListProps {
  todos: Todo[];
}

type Filter = 'all' | 'active' | 'completed';

export function TodoList({ todos }: TodoListProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.is_complete;
    if (filter === 'completed') return todo.is_complete;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.is_complete).length;
  const completedCount = todos.filter((todo) => todo.is_complete).length;

  // Calculate active tab index for animated indicator
  const getTabIndex = () => {
    if (filter === 'all') return 0;
    if (filter === 'active') return 1;
    return 2;
  };

  return (
    <div className="todo-list-container">
      <div className="filter-tabs">
        <button
          onClick={() => setFilter('all')}
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
        >
          All
          <span className="count">{todos.length}</span>
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
        >
          Active
          <span className="count">{activeCount}</span>
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
        >
          Completed
          <span className="count">{completedCount}</span>
        </button>
        <motion.div
          className="filter-indicator"
          initial={false}
          animate={{
            left: `${getTabIndex() * 33.333}%`,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
        />
      </div>

      <div className="todos-wrapper">
        <AnimatePresence mode="wait">
          {filteredTodos.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="empty-state"
            >
              <FilterIcon className="empty-icon" />
              <p className="empty-text">
                {filter === 'all' && 'No todos yet. Create one to get started!'}
                {filter === 'active' && 'No active todos. Great job!'}
                {filter === 'completed' && 'No completed todos yet.'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={filter}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="todos-list"
            >
              {filteredTodos.map((todo, index) => (
                <motion.div
                  key={todo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.2 }}
                >
                  <TodoItem todo={todo} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
