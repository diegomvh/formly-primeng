import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const INPUTMASK_PAGE: ShowcasePage = {
  path: 'inputmask',
  title: 'InputMask',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/inputmask',
  description: "Type 'inputmask' plus 'phone' and 'mobile' presets with a phone validator and addon.",
  examples: [
    {
      title: 'Custom masks',
      fields: () =>
        row([
          { key: 'ssn', type: 'inputmask', props: { label: 'SSN', mask: '999-99-9999', placeholder: '999-99-9999', fluid: true } },
          { key: 'serial', type: 'inputmask', props: { label: 'Serial', mask: 'a*-999-a999', placeholder: 'a*-999-a999', fluid: true } },
        ]),
    },
    {
      title: "Types 'phone' and 'mobile'",
      fields: () =>
        row([
          { key: 'phone', type: 'phone', props: { label: 'Phone', fluid: true } },
          { key: 'mobile', type: 'mobile', props: { label: 'Mobile', fluid: true } },
        ]),
    },
    {
      title: 'Unmask and events',
      description: 'The model stores the raw value; onComplete is logged when the mask is filled.',
      fields: () => [
        {
          key: 'card',
          type: 'inputmask',
          props: {
            label: 'Card number',
            mask: '9999 9999 9999 9999',
            unmask: true,
            fluid: true,
            onComplete: logEvent('onComplete'),
          },
        },
      ],
    },
  ],
};
