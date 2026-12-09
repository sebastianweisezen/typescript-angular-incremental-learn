import { catchError, map, Observable, of } from 'rxjs';

export function doubled(source$: Observable<number>): Observable<number> {
  return source$.pipe(map((value) => value * 2));
}

export function withFallback<T>(source$: Observable<T>, fallback: T): Observable<T> {
  return source$.pipe(catchError(() => of(fallback)));
}
