import { Todo } from './todo';

export type NewTodo = Omit<Todo, 'id'>;
export type TodoPatch = Partial<NewTodo>;

export function createTodo(id: number, data: NewTodo): Todo {
  return { id, ...data };
}

export function updateTodo(todo: Todo, patch: TodoPatch): Todo {
  return { ...todo, ...patch };
}

export function findTodoById(todos: Todo[], id: number): Todo | undefined {
  return todos.find((todo) => todo.id === id);
}

export function describeTodo(todo: Todo | undefined): string {
  if (todo === undefined) {
    return 'No such todo';
  }
  return `${todo.title} (${todo.status})`;
}

export function titleOrUnknown(todos: Todo[], id: number): string {
  return findTodoById(todos, id)?.title ?? 'unknown';
}
