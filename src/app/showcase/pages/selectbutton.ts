import { ShowcasePage, logEvent } from '../example';
import { SIZES } from '../data/options';

export const SELECTBUTTON_PAGE: ShowcasePage = {
  path: 'selectbutton',
  title: 'SelectButton',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/selectbutton',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'size', type: 'selectbutton', props: { label: 'Size', options: SIZES, change: logEvent('change') } }],
    },
    {
      title: 'Initial value and required',
      model: () => ({ size: 'L' }),
      fields: () => [{ key: 'size', type: 'selectbutton', props: { label: 'Size', options: SIZES, required: true } }],
    },
  ],
};
