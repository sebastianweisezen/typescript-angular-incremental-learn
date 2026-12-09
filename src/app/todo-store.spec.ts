import { Clock } from './clock';
import { TodoStore } from './todo-store';

class FixedClock implements Clock {
  now(): Date {
    return new Date(2026, 0, 15, 9, 30);
  }
}

describe('TodoStore', () => {
  it('starts empty and has no change time', () => {
    const store = new TodoStore(new FixedClock());
    expect(store.all()).toEqual([]);
    expect(store.lastChangedAt()).toBeUndefined();
  });

  it('gives each added todo the next id', () => {
    const store = new TodoStore(new FixedClock());
    const first = store.add({ title: 'A', status: 'open' });
    const second = store.add({ title: 'B', status: 'done' });
    expect([first.id, second.id]).toEqual([1, 2]);
    expect(store.all().map((todo) => todo.title)).toEqual(['A', 'B']);
  });

  it('takes the change time from the clock it was given', () => {
    const store = new TodoStore({ now: () => new Date(2026, 0, 15, 9, 30) });
    store.add({ title: 'A', status: 'open' });
    expect(store.lastChangedAt()).toEqual(new Date(2026, 0, 15, 9, 30));
    expect(store.all()[0].createdOn).toEqual(new Date(2026, 0, 15, 9, 30));
  });
});
