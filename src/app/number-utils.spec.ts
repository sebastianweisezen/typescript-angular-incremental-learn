import { isEven } from './number-utils';

describe('isEven', () => {
  it('is true for 0 and other even numbers', () => {
    expect(isEven(0)).toBe(true);
    expect(isEven(4)).toBe(true);
  });

  it('is false for odd numbers', () => {
    expect(isEven(1)).toBe(false);
    expect(isEven(7)).toBe(false);
  });
});
