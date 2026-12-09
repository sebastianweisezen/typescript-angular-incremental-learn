import { InjectionToken } from '@angular/core';

export interface Clock {
  now(): Date;
}

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}

export const CLOCK = new InjectionToken<Clock>('CLOCK');
