import { ShowcasePage, logEvent } from '../example';
import { CITIES } from '../data/options';

export const MULTISELECT_PAGE: ShowcasePage = {
  path: 'multiselect',
  title: 'MultiSelect',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/multiselect',
  examples: [
    {
      title: 'Basic',
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: {
            label: 'Cities',
            placeholder: 'Select cities',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            fluid: true,
            change: logEvent('change'),
          },
        },
      ],
    },
    {
      title: 'Filter, disabled options and required',
      model: () => ({ cities: ['RM'] }),
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: {
            label: 'Cities',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            optionDisabled: 'inactive',
            filter: true,
            required: true,
            fluid: true,
          },
        },
      ],
    },
  ],
};
