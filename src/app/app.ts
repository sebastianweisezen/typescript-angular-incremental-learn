import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: '<h1>Hello, TypeScript and Angular</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
