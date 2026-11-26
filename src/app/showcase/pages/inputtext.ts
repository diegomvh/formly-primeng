import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const INPUTTEXT_PAGE: ShowcasePage = {
  path: 'inputtext',
  title: 'InputText',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/inputtext',
  description: "Types 'input', 'inputtext' and 'string' render a pInputText. 'email' extends it with a validator and an addon.",
  examples: [
    {
      title: 'Basic',
      description: 'Label, placeholder, help text and fluid width.',
      fields: () => [
        {
          key: 'name',
          type: 'inputtext',
          props: {
            label: 'Name',
            placeholder: 'Your name',
            helpText: 'Shown below the field while there are no errors.',
            fluid: true,
            focus: logEvent('focus'),
            blur: logEvent('blur'),
          },
        },
      ],
    },
    {
      title: 'Sizes and variant',
      description: "pSize 'small' | 'large' and variant 'filled'.",
      fields: () =>
        row(
          [
            { key: 'small', type: 'inputtext', props: { label: 'Small', pSize: 'small', fluid: true } },
            { key: 'normal', type: 'inputtext', props: { label: 'Normal', fluid: true } },
            { key: 'large', type: 'inputtext', props: { label: 'Large', pSize: 'large', fluid: true } },
            { key: 'filled', type: 'inputtext', props: { label: 'Filled', variant: 'filled', fluid: true } },
          ],
          2,
        ),
    },
    {
      title: 'Disabled and readonly',
      model: () => ({ disabled: 'Cannot edit', readonly: 'Read only value' }),
      fields: () =>
        row([
          { key: 'disabled', type: 'inputtext', props: { label: 'Disabled', disabled: true, fluid: true } },
          { key: 'readonly', type: 'inputtext', props: { label: 'Readonly', readonly: true, fluid: true } },
        ]),
    },
    {
      title: 'Validation',
      description: 'required + minLength/maxLength. Errors show after the field is touched.',
      fields: () => [
        {
          key: 'username',
          type: 'inputtext',
          props: {
            label: 'Username',
            placeholder: '3 to 12 characters',
            required: true,
            minLength: 3,
            maxLength: 12,
            fluid: true,
          },
        },
      ],
    },
    {
      title: "Type 'email'",
      description: 'Built-in email validator and envelope addon (inputgroup wrapper).',
      fields: () => [
        { key: 'email', type: 'email', props: { label: 'Email', placeholder: 'name@example.com', required: true, fluid: true } },
      ],
    },
  ],
};
