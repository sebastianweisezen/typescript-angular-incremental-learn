import { Todo } from './todo';

export type NewTodo = Omit<Todo, 'id'>;
export type TodoPatch = Partial<NewTodo>;

export function createTodo(id: number, data: NewTodo): Todo {
  return { id, ...data };
}

export function updateTodo(todo: Todo, patch: TodoPatch): Todo {
  return { ...todo, ...patch };
}
