import { getTodos } from './actions/todo.actions';
import { AddTodo } from '@/components/AddTodo';
import { TodoList } from '@/components/TodoList';
import { TodoStats } from '@/components/TodoStats';
import type { Todo } from '@/types/database.types';

export default async function Home() {
  const todos = (await getTodos()) as Todo[];
  
  console.log('Fetched todos:', todos); // Debug log
  
  const activeCount = todos.filter(todo => !todo.is_complete).length;
  const completedCount = todos.filter(todo => todo.is_complete).length;

  return (
    <div className="todo-app-container">
      <div className="todo-app-wrapper">
        <header className="app-header">
          <h1 className="app-title">FutureTodo</h1>
          <p className="app-subtitle">Organize your tasks with style</p>
        </header>

        <AddTodo />
        
        <TodoStats 
          totalCount={todos.length}
          activeCount={activeCount}
          completedCount={completedCount}
        />

        <TodoList todos={todos} />
      </div>
    </div>
  );
}
