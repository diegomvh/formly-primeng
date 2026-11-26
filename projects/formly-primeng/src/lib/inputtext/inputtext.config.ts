import { ConfigOption } from '@ngx-formly/core';
import { FormlyPrimengInputtext } from './inputtext.type';
import { EmailValidator, EmailValidatorMessage } from '../validators/email';
import {
  Ip4Validator,
  Ip4ValidatorMessage,
  Ip6Validator,
  Ip6ValidatorMessage,
} from '../validators/ip';
import { UrlValidator, UrlValidatorMessage } from '../validators/url';

export function withFormlyPrimengInputtext(): ConfigOption {
  return {
    validators: [
      { name: 'email', validation: EmailValidator },
      { name: 'ip4', validation: Ip4Validator },
      { name: 'ip6', validation: Ip6Validator },
      { name: 'url', validation: UrlValidator },
    ],
    validationMessages: [
      { name: 'email', message: EmailValidatorMessage },
      { name: 'ip4', message: Ip4ValidatorMessage },
      { name: 'ip6', message: Ip6ValidatorMessage },
      { name: 'url', message: UrlValidatorMessage },
    ],
    types: [
      {
        name: 'input',
        component: FormlyPrimengInputtext,
        wrappers: ['error', 'helptext', 'label', 'field'],
      },
      { name: 'inputtext', extends: 'input' },
      { name: 'string', extends: 'input' },
      {
        name: 'email',
        extends: 'input',
        wrappers: ['error', 'helptext', 'label', 'field', 'inputgroup'],
        defaultOptions: {
          validators: { validation: ['email'] },
          props: {
            leftAddons: [{ icon: 'pi pi-envelope' }],
          },
        },
      },
      {
        name: 'ip4',
        extends: 'input',
        defaultOptions: {
          validators: { validation: ['ip4'] },
          props: {
            placeholder: '0.0.0.0',
          },
        },
      },
      {
        name: 'ip6',
        extends: 'input',
        defaultOptions: {
          validators: { validation: ['ip6'] },
          props: {
            placeholder: '0:0:0:0:0:0:0:0',
          },
        },
      },
      {
        name: 'url',
        extends: 'input',
        defaultOptions: {
          validators: { validation: ['url'] },
          props: {
            placeholder: 'https://example.com',
          },
        },
      },
    ],
  };
}
