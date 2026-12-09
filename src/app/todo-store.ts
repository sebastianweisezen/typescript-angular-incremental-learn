import { Clock } from './clock';
import { Todo } from './todo';
import { createTodo, NewTodo } from './todo-utils';

export class TodoStore {
  private readonly clock: Clock;
  private todos: Todo[] = [];
  private nextId = 1;
  private changedAt: Date | undefined;

  constructor(clock: Clock) {
    this.clock = clock;
  }

  add(data: NewTodo): Todo {
    const todo = createTodo(this.nextId, { ...data, createdOn: this.clock.now() });
    this.nextId += 1;
    this.todos = [...this.todos, todo];
    this.changedAt = this.clock.now();
    return todo;
  }

  all(): Todo[] {
    return this.todos;
  }

  lastChangedAt(): Date | undefined {
    return this.changedAt;
  }
}
