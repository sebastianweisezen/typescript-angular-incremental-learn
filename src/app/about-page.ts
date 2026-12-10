import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about-page',
  template: `
    <h2>About</h2>
    <p>This app is deliberately useless. Its only job is to teach TypeScript and Angular.</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {}
