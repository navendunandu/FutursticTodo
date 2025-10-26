'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database.types';

type TodoTable = Database['public']['Tables']['todo'];

/**
 * Fetch all todos from the database
 * @returns Array of todos sorted by creation date (newest first)
 */
export async function getTodos() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('todo')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching todos:', error);
    throw new Error('Failed to fetch todos');
  }

  return data;
}

/**
 * Create a new todo
 * @param todoText - The text content of the todo
 */
export async function createTodo(todoText: string) {
  const supabase = await createClient();

  const newTodo: any = { todo: todoText, is_complete: false };

  const { data, error } = await supabase
    .from('todo')
    // @ts-expect-error - Supabase type inference issue with insert
    .insert([newTodo])
    .select()
    .single();

  if (error) {
    console.error('Error creating todo:', error);
    throw new Error('Failed to create todo');
  }

  revalidatePath('/');
  return data;
}

/**
 * Toggle the completion status of a todo
 * @param id - The ID of the todo to toggle
 * @param isComplete - The new completion status
 */
export async function toggleTodo(id: number, isComplete: boolean) {
  const supabase = await createClient();

  const updateData: any = { is_complete: isComplete };

  const { data, error } = await supabase
    .from('todo')
    // @ts-expect-error - Supabase type inference issue with update
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error toggling todo:', error);
    throw new Error('Failed to toggle todo');
  }

  revalidatePath('/');
  return data;
}

/**
 * Update a todo's text
 * @param id - The ID of the todo to update
 * @param todoText - The new text content
 */
export async function updateTodo(id: number, todoText: string) {
  const supabase = await createClient();

  const updateData: any = { todo: todoText };

  const { data, error } = await supabase
    .from('todo')
    // @ts-expect-error - Supabase type inference issue with update
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating todo:', error);
    throw new Error('Failed to update todo');
  }

  revalidatePath('/');
  return data;
}

/**
 * Delete a todo
 * @param id - The ID of the todo to delete
 */
export async function deleteTodo(id: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from('todo')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting todo:', error);
    throw new Error('Failed to delete todo');
  }

  revalidatePath('/');
}

/**
 * Delete all completed todos
 */
export async function deleteCompletedTodos() {
  const supabase = await createClient();

  const { error } = await supabase
    .from('todo')
    .delete()
    .eq('is_complete', true);

  if (error) {
    console.error('Error deleting completed todos:', error);
    throw new Error('Failed to delete completed todos');
  }

  revalidatePath('/');
}
