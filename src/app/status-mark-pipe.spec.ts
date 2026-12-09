import { StatusMarkPipe } from './status-mark-pipe';

describe('StatusMarkPipe', () => {
  const pipe = new StatusMarkPipe();

  it('marks a done todo with [x]', () => {
    expect(pipe.transform('done')).toBe('[x]');
  });

  it('marks an open todo with [ ]', () => {
    expect(pipe.transform('open')).toBe('[ ]');
  });
});
