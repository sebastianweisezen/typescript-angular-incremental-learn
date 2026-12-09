import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { greeting } from './greeting';
import { isEven } from './number-utils';

@Component({
  selector: 'app-root',
  template: `
    <h1>{{ title }}</h1>
    <p>This series has {{ stepCount }} steps. Finished: {{ isFinished }}.</p>
    <button (click)="increment()">Clicked {{ count() }} times</button>
    <button (click)="reset()">Reset</button>
    <p>The count is even: {{ countIsEven() }}</p>
  `,
  styles: 'h1 { color: #1a4d8f; }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  title = greeting('TypeScript and Angular');
  stepCount = 37;
  isFinished = false;
  count = signal(0);
  countIsEven = computed(() => isEven(this.count()));

  increment(): void {
    this.count.update((value) => value + 1);
  }

  reset(): void {
    this.count.set(0);
  }
}
