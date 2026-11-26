import { ShowcasePage } from '../example';

export const PASSWORD_PAGE: ShowcasePage = {
  path: 'password',
  title: 'Password',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/password',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'password', type: 'password', props: { label: 'Password', placeholder: 'Password', fluid: true } }],
    },
    {
      title: 'Toggle mask and validation',
      fields: () => [
        {
          key: 'password',
          type: 'password',
          props: { label: 'Password (min 8)', toggleMask: true, required: true, minLength: 8, fluid: true },
        },
      ],
    },
  ],
};
