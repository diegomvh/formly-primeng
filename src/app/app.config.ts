import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { FormlyFieldConfig, provideFormlyCore } from '@ngx-formly/core';

import { withFormlyPrimeNG } from 'formly-primeng';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideFormlyCore([
      ...withFormlyPrimeNG(),
      {
        validationMessages: [
          { name: 'required', message: 'This field is required' },
          { name: 'minLength', message: (_err: any, field: FormlyFieldConfig) => `Should have at least ${field.props?.minLength} characters` },
          { name: 'maxLength', message: (_err: any, field: FormlyFieldConfig) => `Should have at most ${field.props?.maxLength} characters` },
          { name: 'min', message: (_err: any, field: FormlyFieldConfig) => `Should be greater than or equal to ${field.props?.min}` },
          { name: 'max', message: (_err: any, field: FormlyFieldConfig) => `Should be less than or equal to ${field.props?.max}` },
          { name: 'pattern', message: 'Invalid format' },
        ],
      },
    ]),
    provideRouter(routes, withComponentInputBinding()),
    providePrimeNG({
      theme: {
        preset: Aura
      }
    })
  ]
};
