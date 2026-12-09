import { TodoService } from './todo-service';

describe('TodoService', () => {
  it('starts with the seeded todos', () => {
    const service = new TodoService();
    expect(service.todos().map((todo) => todo.title)).toEqual([
      'Read the commit message',
      'Run the app',
      'Change one line and observe',
    ]);
  });

  it('toggle changes the todos signal', () => {
    const service = new TodoService();
    service.toggle(3);
    expect(service.todos()[2].status).toBe('done');
    service.toggle(3);
    expect(service.todos()[2].status).toBe('open');
  });
});
