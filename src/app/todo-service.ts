import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, tap } from 'rxjs';
import { CLOCK } from './clock';
import { Priority, Todo } from './todo';
import { parseTodoList } from './todo-guard';
import { TodoStore } from './todo-store';
import { addTodo, toggleTodo } from './todo-utils';
import { toLoadState } from './rx-utils';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly clock = inject(CLOCK);
  private readonly http = inject(HttpClient);
  private readonly store = new TodoStore(this.clock);
  private readonly state = signal<Todo[]>(this.seed());

  readonly todos = this.state.asReadonly();
  readonly seededAt = this.store.lastChangedAt()?.toLocaleTimeString() ?? 'never';
  readonly loadState = toSignal(
    toLoadState(
      this.http.get<unknown>('todos.json').pipe(
        map(parseTodoList),
        tap((loaded) => this.state.update((list) => [...list, ...loaded])),
      ),
    ),
    { initialValue: { kind: 'loading' } },
  );

  add(title: string): void {
    this.state.update((list) => addTodo(list, title, this.clock.now()));
  }

  toggle(id: number): void {
    this.state.update((list) => toggleTodo(list, id));
  }

  private seed(): Todo[] {
    this.store.add({ title: 'Read the commit message', status: 'done', note: 'it is the lesson' });
    this.store.add({ title: 'Run the app', status: 'done', priority: Priority.High });
    this.store.add({ title: 'Change one line and observe', status: 'open' });
    return this.store.all();
  }
}
