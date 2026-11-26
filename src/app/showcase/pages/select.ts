import { of, delay } from 'rxjs';
import { ShowcasePage, logEvent } from '../example';
import { CITIES, SIMPLE_OPTIONS } from '../data/options';

export const SELECT_PAGE: ShowcasePage = {
  path: 'select',
  title: 'Select',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/select',
  description: "Types 'select' and 'enum'. Options can be an array or an Observable.",
  examples: [
    {
      title: 'Basic',
      description: "Options with { label, value }. A clear button is shown when the field isn't required.",
      fields: () => [
        {
          key: 'option',
          type: 'select',
          props: { label: 'Option', placeholder: 'Select an option', options: SIMPLE_OPTIONS, fluid: true, onClear: logEvent('onClear') },
        },
      ],
    },
    {
      title: 'optionLabel / optionValue / optionDisabled',
      fields: () => [
        {
          key: 'city',
          type: 'select',
          props: {
            label: 'City',
            placeholder: 'Select a city',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            optionDisabled: 'inactive',
            required: true,
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Filter',
      fields: () => [
        {
          key: 'city',
          type: 'select',
          props: {
            label: 'City',
            placeholder: 'Search a city',
            options: CITIES,
            optionLabel: 'name',
            filter: true,
            filterBy: 'name',
            fluid: true,
            onFilter: logEvent('onFilter'),
          },
        },
      ],
    },
    {
      title: 'Async options',
      description: 'Options from an Observable (resolved after 1s).',
      fields: () => [
        {
          key: 'city',
          type: 'select',
          props: {
            label: 'City',
            placeholder: 'Loading…',
            options: of(CITIES).pipe(delay(1000)),
            optionLabel: 'name',
            optionValue: 'code',
            fluid: true,
          },
        },
      ],
    },
  ],
};
