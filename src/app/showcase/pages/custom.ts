import { FormlyFieldConfig } from '@ngx-formly/core';
import { ShowcasePage } from '../example';
import { row } from '../layout';

export const CUSTOM_PAGE: ShowcasePage = {
  path: 'custom',
  title: 'Custom types & expressions',
  group: 'Advanced',
  description: "Preset types shipped by the library ('email', 'phone', 'mobile', 'currency'…) and dynamic behaviour with formly expressions.",
  examples: [
    {
      title: 'Preset types',
      description: 'Each preset brings its own validator, mask, mode and addon.',
      fields: () =>
        row([
          { key: 'email', type: 'email', props: { label: 'Email', placeholder: 'Email', fluid: true } },
          { key: 'phone', type: 'phone', props: { label: 'Phone', fluid: true } },
          { key: 'mobile', type: 'mobile', props: { label: 'Mobile', fluid: true } },
          { key: 'salary', type: 'currency', props: { label: 'Salary', currency: 'USD', fluid: true } },
        ]),
    },
    {
      title: 'Expressions',
      description: 'Company fields are shown only when "Has company" is checked; the VAT number becomes required for EU countries.',
      fields: () => [
        {
          fieldGroupClassName: 'grid grid-cols-1 md:grid-cols-2 gap-4',
          fieldGroup: <FormlyFieldConfig[]>[
            { key: 'hasCompany', type: 'checkbox', className: 'md:col-span-2', props: { label: 'Has company', binary: true } },
            {
              key: 'company',
              type: 'inputtext',
              props: { label: 'Company', fluid: true },
              expressions: { hide: '!model.hasCompany', 'props.required': 'model.hasCompany' },
            },
            {
              key: 'country',
              type: 'select',
              props: {
                label: 'Country',
                fluid: true,
                options: [
                  { label: 'Argentina', value: 'AR' },
                  { label: 'Spain', value: 'ES' },
                  { label: 'Germany', value: 'DE' },
                ],
              },
              expressions: { hide: '!model.hasCompany' },
            },
            {
              key: 'vat',
              type: 'inputtext',
              props: { label: 'VAT number', fluid: true },
              expressions: {
                hide: '!model.hasCompany',
                'props.required': "['ES', 'DE'].includes(model.country)",
                'props.helpText': "['ES', 'DE'].includes(model.country) ? 'Required in the EU' : 'Optional'",
              },
            },
          ],
        },
      ],
    },
  ],
};
