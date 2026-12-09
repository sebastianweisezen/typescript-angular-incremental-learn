export type TodoStatus = 'open' | 'done';

export const Priority = { Low: 'low', High: 'high' } as const;
export type Priority = (typeof Priority)[keyof typeof Priority];

export interface Todo {
  readonly id: number;
  title: string;
  status: TodoStatus;
  priority?: Priority;
  note?: string;
  createdOn?: Date;
}
