import { LoadState } from './load-state';
import { Todo } from './todo';
import { createTodo } from './todo-utils';

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchTodos(delayMs: number, shouldFail: boolean): Promise<Todo[]> {
  await delay(delayMs);
  if (shouldFail) {
    throw new Error('The server is not reachable');
  }
  return [
    createTodo(1, { title: 'Loaded after a delay', status: 'open' }),
    createTodo(2, { title: 'Also loaded after a delay', status: 'done' }),
  ];
}

export async function loadTodos(delayMs: number, shouldFail: boolean): Promise<LoadState<Todo[]>> {
  try {
    return { kind: 'loaded', data: await fetchTodos(delayMs, shouldFail) };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return { kind: 'error', message };
  }
}
