import { findById } from './collection-utils';
import { Todo } from './todo';

export type NewTodo = Omit<Todo, 'id'>;
export type TodoPatch = Partial<NewTodo>;

export function createTodo(id: number, data: NewTodo): Todo {
  return { id, ...data };
}

export function updateTodo(todo: Todo, patch: TodoPatch): Todo {
  return { ...todo, ...patch };
}

export function describeTodo(todo: Todo | undefined): string {
  if (todo === undefined) {
    return 'No such todo';
  }
  return `${todo.title} (${todo.status})`;
}

export function titleOrUnknown(todos: Todo[], id: number): string {
  return findById(todos, id)?.title ?? 'unknown';
}

export function toggleTodo(todos: Todo[], id: number): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? updateTodo(todo, { status: todo.status === 'done' ? 'open' : 'done' }) : todo,
  );
}

export function addTodo(todos: Todo[], title: string, createdOn: Date): Todo[] {
  const nextId = Math.max(0, ...todos.map((todo) => todo.id)) + 1;
  return [...todos, createTodo(nextId, { title, status: 'open', createdOn })];
}
