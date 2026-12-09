import { findById } from './collection-utils';
import {
  addTodo,
  createTodo,
  describeTodo,
  titleOrUnknown,
  toggleTodo,
  updateTodo,
} from './todo-utils';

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

describe('finding a todo', () => {
  const todos = [
    createTodo(1, { title: 'First', status: 'open' }),
    createTodo(2, { title: 'Second', status: 'done' }),
  ];

  it('describeTodo handles both cases', () => {
    expect(describeTodo(findById(todos, 2))).toBe('Second (done)');
    expect(describeTodo(undefined)).toBe('No such todo');
  });

  it('titleOrUnknown falls back to "unknown"', () => {
    expect(titleOrUnknown(todos, 1)).toBe('First');
    expect(titleOrUnknown(todos, 99)).toBe('unknown');
  });
});

describe('toggleTodo', () => {
  const todos = [
    createTodo(1, { title: 'First', status: 'open' }),
    createTodo(2, { title: 'Second', status: 'done' }),
  ];

  it('switches open to done and done to open for the given id only', () => {
    expect(toggleTodo(todos, 1).map((todo) => todo.status)).toEqual(['done', 'done']);
    expect(toggleTodo(todos, 2).map((todo) => todo.status)).toEqual(['open', 'open']);
  });

  it('returns a new array and leaves the original untouched', () => {
    const result = toggleTodo(todos, 1);
    expect(result).not.toBe(todos);
    expect(todos[0].status).toBe('open');
  });

  it('changes nothing for an unknown id', () => {
    expect(toggleTodo(todos, 99)).toEqual(todos);
  });
});

describe('addTodo', () => {
  const now = new Date(2026, 0, 15);
  const todos = [
    createTodo(1, { title: 'First', status: 'open' }),
    createTodo(5, { title: 'Second', status: 'done' }),
  ];

  it('appends an open todo with the next free id and the given date', () => {
    const result = addTodo(todos, 'Third', now);
    expect(result).toHaveLength(3);
    expect(result[2]).toEqual({ id: 6, title: 'Third', status: 'open', createdOn: now });
  });

  it('starts at id 1 for an empty list', () => {
    expect(addTodo([], 'First', now)[0].id).toBe(1);
  });

  it('returns a new array and keeps the old one unchanged', () => {
    const result = addTodo(todos, 'Third', now);
    expect(result).not.toBe(todos);
    expect(todos).toHaveLength(2);
  });
});
