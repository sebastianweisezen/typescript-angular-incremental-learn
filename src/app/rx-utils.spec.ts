import { lastValueFrom, Observable, of, throwError, toArray } from 'rxjs';
import { doubled, errorMessage, toLoadState, withFallback } from './rx-utils';

describe('doubled', () => {
  it('doubles every value that the source emits', async () => {
    const values = await lastValueFrom(doubled(of(1, 2, 3)).pipe(toArray()));
    expect(values).toEqual([2, 4, 6]);
  });

  it('does nothing until somebody subscribes', () => {
    let started = 0;
    const source$ = new Observable<number>((subscriber) => {
      started++;
      subscriber.next(1);
      subscriber.complete();
    });
    const result$ = doubled(source$);
    expect(started).toBe(0);
    result$.subscribe();
    expect(started).toBe(1);
  });
});
describe('withFallback', () => {
  it('passes values through when there is no error', async () => {
    expect(await lastValueFrom(withFallback(of(5), -1))).toBe(5);
  });

  it('replaces an error with the fallback value', async () => {
    const failing = throwError(() => new Error('boom'));
    expect(await lastValueFrom(withFallback(failing, -1))).toBe(-1);
  });
});

describe('errorMessage', () => {
  it('reads the message of an Error or of any object that has one', () => {
    expect(errorMessage(new Error('boom'))).toBe('boom');
    expect(errorMessage({ message: 'Http failure' })).toBe('Http failure');
  });

  it('falls back for everything else', () => {
    expect(errorMessage('text')).toBe('Unknown error');
    expect(errorMessage(null)).toBe('Unknown error');
  });
});

describe('toLoadState', () => {
  it('emits loading first and then loaded with the data', async () => {
    const states = await lastValueFrom(toLoadState(of([1, 2])).pipe(toArray()));
    expect(states).toEqual([{ kind: 'loading' }, { kind: 'loaded', data: [1, 2] }]);
  });

  it('turns a failure into an error state', async () => {
    const failing = throwError(() => new Error('offline'));
    const states = await lastValueFrom(toLoadState(failing).pipe(toArray()));
    expect(states).toEqual([{ kind: 'loading' }, { kind: 'error', message: 'offline' }]);
  });
});
