import { ShowcasePage, logEvent } from '../example';
import { CITIES, SIMPLE_OPTIONS } from '../data/options';

export const LISTBOX_PAGE: ShowcasePage = {
  path: 'listbox',
  title: 'Listbox',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/listbox',
  examples: [
    {
      title: 'Basic',
      fields: () => [
        { key: 'option', type: 'listbox', props: { label: 'Option', options: SIMPLE_OPTIONS, fluid: true, change: logEvent('change') } },
      ],
    },
    {
      title: 'Filter and disabled options',
      fields: () => [
        {
          key: 'city',
          type: 'listbox',
          props: {
            label: 'City',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            optionDisabled: 'inactive',
            filter: true,
            fluid: true,
          },
        },
      ],
    },
  ],
};
