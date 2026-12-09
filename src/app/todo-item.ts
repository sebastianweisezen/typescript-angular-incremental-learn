import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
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
      @let created = todo().createdOn;
      @if (created) {
        <small>, created {{ created.toLocaleDateString() }}</small>
      }
    </span>
    <button (click)="toggled.emit(todo().id)">Toggle</button>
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
  toggled = output<number>();
}
