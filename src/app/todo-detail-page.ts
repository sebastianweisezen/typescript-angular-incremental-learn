import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findById } from './collection-utils';
import { parseId } from './number-utils';
import { TodoService } from './todo-service';

@Component({
  selector: 'app-todo-detail-page',
  imports: [RouterLink],
  template: `
    <h2>Todo details</h2>
    @let current = todo();
    @if (current) {
      <p>Id: {{ current.id }}</p>
      <p>Title: {{ current.title }}</p>
      <p>Status: {{ current.status }}</p>
    } @else {
      <p>No todo with id "{{ id() }}".</p>
    }
    <a routerLink="/">Back to the list</a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoDetailPage {
  private readonly todoService = inject(TodoService);

  id = input.required<string>();
  todo = computed(() => {
    const id = parseId(this.id());
    return id === undefined ? undefined : findById(this.todoService.todos(), id);
  });
}
