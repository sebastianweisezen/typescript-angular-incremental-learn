import { greeting } from './greeting';

describe('greeting', () => {
  it('puts the name after "Hello, "', () => {
    expect(greeting('World')).toBe('Hello, World');
  });

  it('keeps an empty name', () => {
    expect(greeting('')).toBe('Hello, ');
  });
});
