import { loadStateLabel } from './load-state';

describe('loadStateLabel', () => {
  it('describes every state', () => {
    expect(loadStateLabel({ kind: 'idle' })).toBe('idle');
    expect(loadStateLabel({ kind: 'loading' })).toBe('loading');
    expect(loadStateLabel({ kind: 'loaded', data: [1, 2, 3] })).toBe('loaded (3 items)');
    expect(loadStateLabel({ kind: 'error', message: 'offline' })).toBe('error: offline');
  });
});
