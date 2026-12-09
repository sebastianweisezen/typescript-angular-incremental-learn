import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { CLOCK, SystemClock } from './clock';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), { provide: CLOCK, useClass: SystemClock }],
};
