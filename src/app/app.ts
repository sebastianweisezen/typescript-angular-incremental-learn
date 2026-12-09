import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { findById } from './collection-utils';
import { Subscription, timer } from 'rxjs';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { greeting } from './greeting';
import { isEven } from './number-utils';
import { TodoItem } from './todo-item';
import { TodoService } from './todo-service';
import { doubled } from './rx-utils';
import { loadStateLabel } from './load-state';
import { parseTodo } from './todo-guard';
import { describeTodo, titleOrUnknown } from './todo-utils';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, TodoItem],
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
    <input [formControl]="titleControl" placeholder="New to-do title" />
    <button (click)="add()" [disabled]="titleControl.invalid">Add todo</button>
    @if (titleControl.invalid && titleControl.touched) {
      <small>A title is required.</small>
    }
    <p>Seeded at {{ seededAt }}</p>
    <p>Todo 2: {{ found() }}</p>
    <p>Todo 99: {{ missing() }} (title: {{ fallbackTitle() }})</p>
    <p>From JSON: {{ parsedGood }}; {{ parsedBad }}</p>
    <button (click)="startTicker()">Start ticker</button>
    <button (click)="stopTicker()">Stop ticker</button>
    <p>Ticker: {{ tick() }}</p>
    <button (click)="load(false)">Load</button>
    <button (click)="load(true)">Load (fails)</button>
    <p>State: {{ label() }}</p>
    @let current = loadState();
    @switch (current.kind) {
      @case ('idle') {
        <p>Press Load to fetch todos from the (fake) server.</p>
      }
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
  private readonly todoService = inject(TodoService);
  todos = this.todoService.todos;
  seededAt = this.todoService.seededAt;
  found = computed(() => describeTodo(findById(this.todos(), 2)));
  missing = computed(() => describeTodo(findById(this.todos(), 99)));
  fallbackTitle = computed(() => titleOrUnknown(this.todos(), 99));
  parsedGood = describeTodo(parseTodo('{"id":9,"title":"From JSON","status":"open"}'));
  parsedBad = describeTodo(parseTodo('{"id":"nine"}'));
  loadState = this.todoService.loadState;
  label = computed(() => loadStateLabel(this.loadState()));
  titleControl = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  tick = signal(0);
  private tickerSubscription: Subscription | undefined;
  count = signal(0);
  countIsEven = computed(() => isEven(this.count()));

  increment(): void {
    this.count.update((value) => value + 1);
  }

  add(): void {
    if (this.titleControl.invalid) {
      return;
    }
    this.todoService.add(this.titleControl.value);
    this.titleControl.reset();
  }

  toggle(id: number): void {
    this.todoService.toggle(id);
  }

  load(shouldFail: boolean): Promise<void> {
    return this.todoService.load(shouldFail);
  }

  startTicker(): void {
    this.stopTicker();
    this.tickerSubscription = doubled(timer(0, 1000)).subscribe((value) => this.tick.set(value));
  }

  stopTicker(): void {
    this.tickerSubscription?.unsubscribe();
    this.tickerSubscription = undefined;
  }

  reset(): void {
    this.count.set(0);
  }
}
