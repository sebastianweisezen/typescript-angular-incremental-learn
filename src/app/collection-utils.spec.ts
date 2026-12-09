import { findById } from './collection-utils';

describe('findById', () => {
  it('finds an item of any type that has a numeric id', () => {
    const users = [
      { id: 1, name: 'Ada' },
      { id: 2, name: 'Linus' },
    ];
    expect(findById(users, 2)?.name).toBe('Linus');
  });

  it('returns undefined when there is no such id', () => {
    expect(findById([{ id: 1 }], 5)).toBeUndefined();
  });

  it('works for an empty array', () => {
    expect(findById([], 1)).toBeUndefined();
  });
});
