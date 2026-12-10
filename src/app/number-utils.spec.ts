import { isEven, parseId } from './number-utils';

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

describe('parseId', () => {
  it('reads a whole number from text', () => {
    expect(parseId('2')).toBe(2);
    expect(parseId('101')).toBe(101);
  });

  it('returns undefined for anything else', () => {
    expect(parseId(undefined)).toBeUndefined();
    expect(parseId('')).toBeUndefined();
    expect(parseId('abc')).toBeUndefined();
    expect(parseId('-1')).toBeUndefined();
    expect(parseId('1.5')).toBeUndefined();
  });
});
