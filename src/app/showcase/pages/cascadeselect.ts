import { ShowcasePage, logEvent } from '../example';
import { COUNTRIES } from '../data/countries';

const base = {
  label: 'City',
  placeholder: 'Select a city',
  options: COUNTRIES,
  optionLabel: 'cname',
  optionGroupLabel: 'name',
  optionGroupChildren: ['states', 'cities'],
  fluid: true,
};

export const CASCADESELECT_PAGE: ShowcasePage = {
  path: 'cascadeselect',
  title: 'CascadeSelect',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/cascadeselect',
  examples: [
    {
      title: 'Basic',
      description: 'Country → state → city. The whole city object is stored.',
      fields: () => [{ key: 'city', type: 'cascadeselect', props: { ...base, onGroupChange: logEvent('onGroupChange') } }],
    },
    {
      title: 'optionValue and required',
      description: 'Only the city code is stored.',
      fields: () => [{ key: 'city', type: 'cascadeselect', props: { ...base, optionValue: 'code', required: true } }],
    },
  ],
};
