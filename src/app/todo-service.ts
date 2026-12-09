import { Injectable, signal } from '@angular/core';
import { SystemClock } from './clock';
import { Priority, Todo } from './todo';
import { TodoStore } from './todo-store';
import { toggleTodo } from './todo-utils';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly store = new TodoStore(new SystemClock());
  private readonly state = signal<Todo[]>(this.seed());

  readonly todos = this.state.asReadonly();
  readonly seededAt = this.store.lastChangedAt()?.toLocaleTimeString() ?? 'never';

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
