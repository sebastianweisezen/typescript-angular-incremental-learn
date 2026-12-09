export type LoadState<T> =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'loaded'; data: T }
  | { kind: 'error'; message: string };

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}

export function loadStateLabel<T>(state: LoadState<T[]>): string {
  switch (state.kind) {
    case 'idle':
      return 'idle';
    case 'loading':
      return 'loading';
    case 'loaded':
      return `loaded (${state.data.length} items)`;
    case 'error':
      return `error: ${state.message}`;
    default:
      return assertNever(state);
  }
}
