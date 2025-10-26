'use client';

import { useState, useTransition } from 'react';
import { toggleTodo, updateTodo, deleteTodo } from '@/app/actions/todo.actions';
import type { Todo } from '@/types/database.types';
import { CheckIcon, EditIcon, TrashIcon, SaveIcon, XIcon } from '@/components/Icons';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.todo);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      try {
        await toggleTodo(todo.id, !todo.is_complete);
      } catch (error) {
        console.error('Failed to toggle todo:', error);
      }
    });
  };

  const handleUpdate = () => {
    if (!editText.trim() || editText === todo.todo) {
      setIsEditing(false);
      setEditText(todo.todo);
      return;
    }

    startTransition(async () => {
      try {
        await updateTodo(todo.id, editText.trim());
        setIsEditing(false);
      } catch (error) {
        console.error('Failed to update todo:', error);
        setEditText(todo.todo);
      }
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteTodo(todo.id);
      } catch (error) {
        console.error('Failed to delete todo:', error);
      }
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.todo);
  };

  return (
    <div className={`todo-item ${todo.is_complete ? 'completed' : ''} ${isPending ? 'pending' : ''}`}>
      <button
        onClick={handleToggle}
        disabled={isPending || isEditing}
        className="checkbox"
        aria-label={todo.is_complete ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.is_complete && <CheckIcon />}
      </button>

      {isEditing ? (
        <div className="edit-wrapper">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleUpdate();
              if (e.key === 'Escape') handleCancel();
            }}
            disabled={isPending}
            className="edit-input"
            maxLength={500}
            autoFocus
          />
          <div className="edit-actions">
            <button
              onClick={handleUpdate}
              disabled={isPending || !editText.trim()}
              className="action-button save"
              aria-label="Save"
            >
              <SaveIcon />
            </button>
            <button
              onClick={handleCancel}
              disabled={isPending}
              className="action-button cancel"
              aria-label="Cancel"
            >
              <XIcon />
            </button>
          </div>
        </div>
      ) : (
        <>
          <span className="todo-text">{todo.todo}</span>
          <div className="todo-actions">
            <button
              onClick={() => setIsEditing(true)}
              disabled={isPending || todo.is_complete === true}
              className="action-button edit"
              aria-label="Edit"
            >
              <EditIcon />
            </button>
            <button
              onClick={handleDelete}
              disabled={isPending}
              className="action-button delete"
              aria-label="Delete"
            >
              <TrashIcon />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
