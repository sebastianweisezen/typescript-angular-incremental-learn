export type TodoStatus = 'open' | 'done';

export interface Todo {
  readonly id: number;
  title: string;
  status: TodoStatus;
  note?: string;
}
