import { delay, fetchTodos, loadTodos } from './fake-api';

describe('delay', () => {
  it('resolves after the given time', async () => {
    const start = Date.now();
    await delay(30);
    expect(Date.now() - start).toBeGreaterThanOrEqual(25);
  });
});

describe('fetchTodos', () => {
  it('resolves with two todos', async () => {
    const todos = await fetchTodos(0, false);
    expect(todos.map((todo) => todo.id)).toEqual([1, 2]);
  });

  it('rejects when told to fail', async () => {
    await expect(fetchTodos(0, true)).rejects.toThrow('The server is not reachable');
  });
});

describe('loadTodos', () => {
  it('returns a loaded state on success', async () => {
    const state = await loadTodos(0, false);
    expect(state.kind).toBe('loaded');
  });

  it('turns a failure into an error state instead of throwing', async () => {
    expect(await loadTodos(0, true)).toEqual({
      kind: 'error',
      message: 'The server is not reachable',
    });
  });
});
