import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { findById } from './collection-utils';
import { greeting } from './greeting';
import { isEven } from './number-utils';
import { Priority, Todo } from './todo';
import { TodoItem } from './todo-item';
import { TodoStore } from './todo-store';
import { SystemClock } from './clock';
import { LoadState, loadStateLabel } from './load-state';
import { parseTodo } from './todo-guard';
import { describeTodo, titleOrUnknown, toggleTodo } from './todo-utils';

@Component({
  selector: 'app-root',
  imports: [TodoItem],
  template: `
    <h1>{{ title }}</h1>
    <p>This series has {{ stepCount }} steps. Finished: {{ isFinished }}.</p>
    <button (click)="increment()">Clicked {{ count() }} times</button>
    <button (click)="reset()">Reset</button>
    <p>The count is even: {{ countIsEven() }}</p>
    <ul>
      @for (todo of todos(); track todo.id) {
        <li><app-todo-item [todo]="todo" (toggled)="toggle($event)" /></li>
      }
    </ul>
    <p>Seeded at {{ seededAt }}</p>
    <p>Todo 2: {{ found() }}</p>
    <p>Todo 99: {{ missing() }} (title: {{ fallbackTitle() }})</p>
    <p>From JSON: {{ parsedGood }}; {{ parsedBad }}</p>
    <button (click)="state.set({ kind: 'loading' })">Loading</button>
    <button (click)="showLoaded()">Loaded</button>
    <button (click)="state.set({ kind: 'error', message: 'offline' })">Error</button>
    <p>State: {{ label() }}</p>
    @let current = state();
    @switch (current.kind) {
      @case ('loading') {
        <p>Please wait...</p>
      }
      @case ('loaded') {
        <p>Got {{ current.data.length }} todos.</p>
      }
      @case ('error') {
        <p>Something went wrong: {{ current.message }}</p>
      }
    }
  `,
  styles: `
    h1 {
      color: #1a4d8f;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  title = greeting('TypeScript and Angular');
  stepCount = 37;
  isFinished = false;
  private readonly store = new TodoStore(new SystemClock());
  todos = signal<Todo[]>(this.seed());
  seededAt = this.store.lastChangedAt()?.toLocaleTimeString() ?? 'never';
  found = computed(() => describeTodo(findById(this.todos(), 2)));
  missing = computed(() => describeTodo(findById(this.todos(), 99)));
  fallbackTitle = computed(() => titleOrUnknown(this.todos(), 99));
  parsedGood = describeTodo(parseTodo('{"id":9,"title":"From JSON","status":"open"}'));
  parsedBad = describeTodo(parseTodo('{"id":"nine"}'));
  state = signal<LoadState<Todo[]>>({ kind: 'loading' });
  label = computed(() => loadStateLabel(this.state()));
  count = signal(0);
  countIsEven = computed(() => isEven(this.count()));

  increment(): void {
    this.count.update((value) => value + 1);
  }

  private seed(): Todo[] {
    this.store.add({ title: 'Read the commit message', status: 'done', note: 'it is the lesson' });
    this.store.add({ title: 'Run the app', status: 'done', priority: Priority.High });
    this.store.add({ title: 'Change one line and observe', status: 'open' });
    return this.store.all();
  }

  toggle(id: number): void {
    this.todos.update((list) => toggleTodo(list, id));
  }

  showLoaded(): void {
    this.state.set({ kind: 'loaded', data: this.todos() });
  }

  reset(): void {
    this.count.set(0);
  }
}
