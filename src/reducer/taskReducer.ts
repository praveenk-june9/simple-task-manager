import type { Task } from '../types/task';

type Action =
  | { type: 'ADD'; payload: Omit<Task, 'id'> }
  | { type: 'DELETE'; payload: string }
  | { type: 'EDIT'; payload: Task }
  | { type: 'SET'; payload: Task[] };

export function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.payload, id: crypto.randomUUID() }];

    case 'DELETE':
      return state.filter(t => t.id !== action.payload);

    case 'EDIT':
      return state.map(t =>
        t.id === action.payload.id ? action.payload : t
      );

    case 'SET':
      return action.payload;

    default:
      return state;
  }
}