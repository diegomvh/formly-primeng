import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const CHECKBOX_PAGE: ShowcasePage = {
  path: 'checkbox',
  title: 'Checkbox',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/checkbox',
  description: "Types 'checkbox' and 'boolean'.",
  examples: [
    {
      title: 'Binary',
      fields: () => [
        { key: 'accept', type: 'checkbox', props: { label: 'Accept terms', binary: true, required: true, change: logEvent('change') } },
      ],
    },
    {
      title: 'trueValue / falseValue',
      description: "Stores 'yes' / 'no' instead of booleans.",
      model: () => ({ newsletter: 'no' }),
      fields: () => [
        { key: 'newsletter', type: 'checkbox', props: { label: 'Newsletter', binary: true, trueValue: 'yes', falseValue: 'no' } },
      ],
    },
    {
      title: 'Variant, size and states',
      model: () => ({ disabled: true }),
      fields: () =>
        row(
          [
            { key: 'small', type: 'checkbox', props: { label: 'Small', binary: true, size: 'small' } },
            { key: 'large', type: 'checkbox', props: { label: 'Large', binary: true, size: 'large' } },
            { key: 'filled', type: 'checkbox', props: { label: 'Filled', binary: true, variant: 'filled' } },
            { key: 'indeterminate', type: 'checkbox', props: { label: 'Indeterminate', binary: true, indeterminate: true } },
            { key: 'disabled', type: 'checkbox', props: { label: 'Disabled', binary: true, disabled: true } },
          ],
          3,
        ),
    },
    {
      title: "Type 'boolean'",
      fields: () => [{ key: 'active', type: 'boolean', props: { label: 'Active', binary: true } }],
    },
  ],
};
