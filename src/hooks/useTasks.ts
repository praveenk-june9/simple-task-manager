import { useTaskContext } from './useTaskContext';
import type { Task } from '../types/task';

export function useTasks() {
  const { tasks, dispatch } = useTaskContext();

  const addTask = (task: Omit<Task, 'id'>) =>
    dispatch({ type: 'ADD', payload: task });

  const deleteTask = (id: string) =>
    dispatch({ type: 'DELETE', payload: id });

  const editTask = (task: Task) =>
    dispatch({ type: 'EDIT', payload: task });

  return { tasks, addTask, deleteTask, editTask };
}