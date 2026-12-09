import { Pipe, PipeTransform } from '@angular/core';
import { TodoStatus } from './todo';

@Pipe({ name: 'statusMark' })
export class StatusMarkPipe implements PipeTransform {
  transform(status: TodoStatus): string {
    return status === 'done' ? '[x]' : '[ ]';
  }
}
