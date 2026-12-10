import { catchError, map, Observable, of, startWith } from 'rxjs';
import { LoadState } from './load-state';

export function doubled(source$: Observable<number>): Observable<number> {
  return source$.pipe(map((value) => value * 2));
}

export function withFallback<T>(source$: Observable<T>, fallback: T): Observable<T> {
  return source$.pipe(catchError(() => of(fallback)));
}

export function errorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String(error.message);
  }
  return 'Unknown error';
}

export function toLoadState<T>(source$: Observable<T>): Observable<LoadState<T>> {
  return source$.pipe(
    map((data): LoadState<T> => ({ kind: 'loaded', data })),
    catchError((error: unknown) =>
      of<LoadState<T>>({ kind: 'error', message: errorMessage(error) }),
    ),
    startWith<LoadState<T>>({ kind: 'loading' }),
  );
}
