import { isTodo, parseTodo, parseTodoList } from './todo-guard';

describe('isTodo', () => {
  it('accepts a complete todo, with or without a note', () => {
    expect(isTodo({ id: 1, title: 'A', status: 'open' })).toBe(true);
    expect(isTodo({ id: 1, title: 'A', status: 'done', note: 'n' })).toBe(true);
  });

  it('rejects wrong shapes and wrong types', () => {
    expect(isTodo(undefined)).toBe(false);
    expect(isTodo(null)).toBe(false);
    expect(isTodo('text')).toBe(false);
    expect(isTodo({ id: '1', title: 'A', status: 'open' })).toBe(false);
    expect(isTodo({ id: 1, title: 'A', status: 'finished' })).toBe(false);
    expect(isTodo({ id: 1, title: 'A', status: 'open', note: 5 })).toBe(false);
  });
});

describe('parseTodo', () => {
  it('returns the todo for valid JSON of the right shape', () => {
    expect(parseTodo('{"id":9,"title":"X","status":"open"}')?.title).toBe('X');
  });

  it('returns undefined for valid JSON of the wrong shape', () => {
    expect(parseTodo('{"id":"x"}')).toBeUndefined();
  });
});

describe('parseTodoList', () => {
  const good = { id: 1, title: 'A', status: 'open' };

  it('returns a list in which every element is a todo', () => {
    expect(parseTodoList([good, { ...good, id: 2 }])).toHaveLength(2);
    expect(parseTodoList([])).toEqual([]);
  });

  it('throws when the data is not an array', () => {
    expect(() => parseTodoList(good)).toThrow('The data is not a list of todos');
  });

  it('throws when one element has the wrong shape', () => {
    expect(() => parseTodoList([good, { id: 'x' }])).toThrow('The data is not a list of todos');
  });
});
