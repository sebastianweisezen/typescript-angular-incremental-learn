import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Todo } from './todo';
import { TodoItem } from './todo-item';

function createItem(todo: Todo) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(TodoItem);
  fixture.componentRef.setInput('todo', todo);
  fixture.detectChanges();
  const element: HTMLElement = fixture.nativeElement;
  return { fixture, element };
}

describe('TodoItem', () => {
  const open: Todo = { id: 7, title: 'Write a test', status: 'open' };

  it('shows the status mark and the title', () => {
    const { element } = createItem(open);
    expect(element.textContent).toContain('[ ]');
    expect(element.textContent).toContain('Write a test');
  });

  it('shows no priority marker for a normal to-do', () => {
    expect(createItem(open).element.querySelector('strong')).toBeNull();
  });

  it('emits its id when the toggle button is clicked', () => {
    const { fixture, element } = createItem(open);
    const ids: number[] = [];
    fixture.componentInstance.toggled.subscribe((id) => ids.push(id));

    element.querySelector('button')?.click();

    expect(ids).toEqual([7]);
  });

  it('links to the detail page of its to-do', () => {
    const { element } = createItem(open);
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/todos/7');
  });

  it('shows a done to-do with the done mark', () => {
    const { element } = createItem({ ...open, status: 'done' });
    expect(element.textContent).toContain('[x]');
  });
});
