import { Injectable, inject, signal } from '@angular/core';
import { CLOCK } from './clock';
import { loadTodos } from './fake-api';
import { LoadState } from './load-state';
import { Priority, Todo } from './todo';
import { TodoStore } from './todo-store';
import { addTodo, toggleTodo } from './todo-utils';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly clock = inject(CLOCK);
  private readonly store = new TodoStore(this.clock);
  private readonly state = signal<Todo[]>(this.seed());

  private readonly loadStateSignal = signal<LoadState<Todo[]>>({ kind: 'idle' });

  readonly todos = this.state.asReadonly();
  readonly loadState = this.loadStateSignal.asReadonly();
  readonly seededAt = this.store.lastChangedAt()?.toLocaleTimeString() ?? 'never';

  async load(shouldFail: boolean): Promise<void> {
    this.loadStateSignal.set({ kind: 'loading' });
    const result = await loadTodos(1000, shouldFail);
    this.loadStateSignal.set(result);
    if (result.kind === 'loaded') {
      this.state.set(result.data);
    }
  }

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
