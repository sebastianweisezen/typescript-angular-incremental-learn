import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Todo } from './todo';

@Component({
  selector: 'app-todo-item',
  template: `
    <span [class.done]="todo().status === 'done'">
      @if (todo().status === 'done') {
        [x]
      } @else {
        [ ]
      }
      {{ todo().title }}
      @if (todo().priority === 'high') {
        <strong>!</strong>
      }
      @if (todo().note) {
        <small>({{ todo().note }})</small>
      }
    </span>
  `,
  styles: `
    .done {
      text-decoration: line-through;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItem {
  todo = input.required<Todo>();
}
