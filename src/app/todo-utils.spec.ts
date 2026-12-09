import { createTodo, updateTodo } from './todo-utils';

describe('createTodo', () => {
  it('adds the id to the data', () => {
    const todo = createTodo(7, { title: 'Write', status: 'open' });
    expect(todo).toEqual({ id: 7, title: 'Write', status: 'open' });
  });
});

describe('updateTodo', () => {
  it('replaces only the given properties', () => {
    const original = createTodo(1, { title: 'Write', status: 'open' });
    const updated = updateTodo(original, { status: 'done' });
    expect(updated).toEqual({ id: 1, title: 'Write', status: 'done' });
  });

  it('does not change the original object', () => {
    const original = createTodo(1, { title: 'Write', status: 'open' });
    updateTodo(original, { status: 'done' });
    expect(original.status).toBe('open');
  });
});
