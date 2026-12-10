import { Todo } from './todo';

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === 'string';
}

export function isTodo(value: unknown): value is Todo {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'status' in value &&
    (value.status === 'open' || value.status === 'done') &&
    (!('note' in value) || isOptionalString(value.note))
  );
}

export function parseTodo(json: string): Todo | undefined {
  const data: unknown = JSON.parse(json);
  return isTodo(data) ? data : undefined;
}

export function parseTodoList(data: unknown): Todo[] {
  if (!Array.isArray(data) || !data.every(isTodo)) {
    throw new Error('The data is not a list of todos');
  }
  return data;
}
