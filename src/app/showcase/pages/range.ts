import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const SLIDER_PAGE: ShowcasePage = {
  path: 'slider',
  title: 'Slider',
  group: 'Range & Value',
  docUrl: 'https://v21.primeng.org/slider',
  examples: [
    {
      title: 'Basic',
      model: () => ({ volume: 30 }),
      fields: () => [{ key: 'volume', type: 'slider', props: { label: 'Volume', min: 0, max: 100, onSlideEnd: logEvent('onSlideEnd') } }],
    },
    {
      title: 'Step, min and max',
      model: () => ({ price: 500 }),
      fields: () => [{ key: 'price', type: 'slider', props: { label: 'Price (100 - 1000, step 50)', min: 100, max: 1000, step: 50 } }],
    },
    {
      title: 'Range',
      model: () => ({ range: [20, 80] }),
      fields: () => [{ key: 'range', type: 'slider', props: { label: 'Range', range: true, min: 0, max: 100 } }],
    },
    {
      title: 'Vertical',
      model: () => ({ level: 50 }),
      fields: () => [{ key: 'level', type: 'slider', props: { label: 'Level', orientation: 'vertical', min: 0, max: 100 }, className: 'h-40 block' }],
    },
  ],
};

export const RATING_PAGE: ShowcasePage = {
  path: 'rating',
  title: 'Rating',
  group: 'Range & Value',
  docUrl: 'https://v21.primeng.org/rating',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'rating', type: 'rating', props: { label: 'Rating', onRate: logEvent('onRate') } }],
    },
    {
      title: 'Ten stars and required',
      fields: () => [{ key: 'rating', type: 'rating', props: { label: 'Score', stars: 10, required: true } }],
    },
    {
      title: 'Readonly and disabled',
      model: () => ({ readonly: 4, disabled: 2 }),
      fields: () =>
        row([
          { key: 'readonly', type: 'rating', props: { label: 'Readonly', readonly: true } },
          { key: 'disabled', type: 'rating', props: { label: 'Disabled', disabled: true } },
        ]),
    },
  ],
};

export const KNOB_PAGE: ShowcasePage = {
  path: 'knob',
  title: 'Knob',
  group: 'Range & Value',
  docUrl: 'https://v21.primeng.org/knob',
  examples: [
    {
      title: 'Basic',
      model: () => ({ value: 40 }),
      fields: () => [{ key: 'value', type: 'knob', props: { label: 'Value', onFocus: logEvent('onFocus') } }],
    },
    {
      title: 'Disabled',
      model: () => ({ value: 75 }),
      fields: () => [{ key: 'value', type: 'knob', props: { label: 'Value', disabled: true } }],
    },
  ],
};
