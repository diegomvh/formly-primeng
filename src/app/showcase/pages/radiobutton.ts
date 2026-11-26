import { ShowcasePage } from '../example';
import { SIMPLE_OPTIONS, SIZES } from '../data/options';

export const RADIOBUTTON_PAGE: ShowcasePage = {
  path: 'radiobutton',
  title: 'RadioButton',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/radiobutton',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'option', type: 'radiobutton', props: { label: 'Option', options: SIMPLE_OPTIONS } }],
    },
    {
      title: 'Disabled option and initial value',
      model: () => ({ size: 'M' }),
      fields: () => [
        {
          key: 'size',
          type: 'radiobutton',
          props: { label: 'Size', required: true, options: SIZES.map((o) => ({ ...o, disabled: o.value === 'L' })) },
        },
      ],
    },
  ],
};
