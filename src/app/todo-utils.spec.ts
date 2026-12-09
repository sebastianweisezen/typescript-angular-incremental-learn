import { createTodo, describeTodo, findTodoById, titleOrUnknown, updateTodo } from './todo-utils';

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

  it('findTodoById returns the todo or undefined', () => {
    expect(findTodoById(todos, 2)?.title).toBe('Second');
    expect(findTodoById(todos, 99)).toBeUndefined();
  });

  it('describeTodo handles both cases', () => {
    expect(describeTodo(findTodoById(todos, 2))).toBe('Second (done)');
    expect(describeTodo(undefined)).toBe('No such todo');
  });

  it('titleOrUnknown falls back to "unknown"', () => {
    expect(titleOrUnknown(todos, 1)).toBe('First');
    expect(titleOrUnknown(todos, 99)).toBe('unknown');
  });
});
