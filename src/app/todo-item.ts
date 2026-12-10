import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusMarkPipe } from './status-mark-pipe';
import { Todo } from './todo';

@Component({
  selector: 'app-todo-item',
  imports: [DatePipe, RouterLink, StatusMarkPipe],
  template: `
    <span [class.done]="todo().status === 'done'">
      {{ todo().status | statusMark }}
      {{ todo().title }}
      @if (todo().priority === 'high') {
        <strong>!</strong>
      }
      @if (todo().note) {
        <small>({{ todo().note }})</small>
      }
      @let created = todo().createdOn;
      @if (created) {
        <small>, created {{ created | date: 'mediumDate' }}</small>
      }
    </span>
    <button (click)="toggled.emit(todo().id)">Toggle</button>
    <a [routerLink]="['/todos', todo().id]">Details</a>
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
