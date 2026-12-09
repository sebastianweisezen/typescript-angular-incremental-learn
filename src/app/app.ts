import { ChangeDetectionStrategy, Component } from '@angular/core';
import { greeting } from './greeting';

@Component({
  selector: 'app-root',
  template: `
    <h1>{{ title }}</h1>
    <p>This series has {{ stepCount }} steps. Finished: {{ isFinished }}.</p>
  `,
  styles: 'h1 { color: #1a4d8f; }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  title = greeting('TypeScript and Angular');
  stepCount = 37;
  isFinished = false;
}
