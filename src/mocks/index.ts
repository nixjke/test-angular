import { worker } from './browser';
import { isDevMode } from '@angular/core';

if (isDevMode()) {
  worker.start({
    onUnhandledRequest: 'bypass'
  }).then(r => console.log('Service worker register: ', r));
}

export { worker };
