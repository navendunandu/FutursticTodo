'use client';

import { useState, useTransition } from 'react';
import { createTodo } from '@/app/actions/todo.actions';
import { PlusIcon, SparklesIcon } from '@/components/Icons';

export function AddTodo() {
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    startTransition(async () => {
      try {
        await createTodo(input.trim());
        setInput('');
      } catch (error) {
        console.error('Failed to create todo:', error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <div className="input-wrapper">
        <SparklesIcon className="input-icon" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          disabled={isPending}
          className="todo-input"
          maxLength={500}
        />
        <button
          type="submit"
          disabled={!input.trim() || isPending}
          className="add-button"
          aria-label="Add todo"
        >
          <PlusIcon />
        </button>
      </div>
      {isPending && (
        <div className="loading-bar">
          <div className="loading-progress" />
        </div>
      )}
    </form>
  );
}
