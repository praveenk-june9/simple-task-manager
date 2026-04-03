import { createContext } from 'react';
import type { Task } from '../types/task';

export type TaskContextType = {
  tasks: Task[];
  dispatch: React.Dispatch<any>;
};

export const TaskContext = createContext<TaskContextType | null>(null);