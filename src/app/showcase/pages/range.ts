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
  description: 'Circular input. Drag, click or use the arrow keys to change the value.',
  examples: [
    {
      title: 'Basic',
      description: 'onChange, focus and blur are logged to the console.',
      model: () => ({ value: 40 }),
      fields: () => [
        {
          key: 'value',
          type: 'knob',
          props: { label: 'Value', onChange: logEvent('onChange'), focus: logEvent('focus'), blur: logEvent('blur') },
        },
      ],
    },
    {
      title: 'Min, max and step',
      model: () => ({ temperature: 21, volume: 50 }),
      fields: () =>
        row([
          { key: 'temperature', type: 'knob', props: { label: 'Temperature (10 – 30)', min: 10, max: 30 } },
          { key: 'volume', type: 'knob', props: { label: 'Volume (step 10)', step: 10 } },
        ]),
    },
    {
      title: 'Value template',
      description: "valueTemplate formats the text inside the knob; the model keeps the number.",
      model: () => ({ progress: 65, temperature: 22 }),
      fields: () =>
        row([
          { key: 'progress', type: 'knob', props: { label: 'Progress', valueTemplate: '{value}%' } },
          { key: 'temperature', type: 'knob', props: { label: 'Temperature', min: -10, max: 40, valueTemplate: '{value}°C' } },
        ]),
    },
    {
      title: 'Size and stroke width',
      model: () => ({ small: 30, normal: 50, large: 70 }),
      fields: () =>
        row(
          [
            { key: 'small', type: 'knob', props: { label: 'Small', size: 70, strokeWidth: 8 } },
            { key: 'normal', type: 'knob', props: { label: 'Default' } },
            { key: 'large', type: 'knob', props: { label: 'Large', size: 160, strokeWidth: 5 } },
          ],
          3,
        ),
    },
    {
      title: 'Colors',
      description: 'valueColor, rangeColor and textColor accept any CSS color or variable.',
      model: () => ({ danger: 80, success: 45 }),
      fields: () =>
        row([
          {
            key: 'danger',
            type: 'knob',
            props: { label: 'Danger', valueColor: 'var(--p-red-500)', rangeColor: 'var(--p-red-100)', textColor: 'var(--p-red-700)' },
          },
          {
            key: 'success',
            type: 'knob',
            props: { label: 'Success', valueColor: '#10b981', rangeColor: '#d1fae5', textColor: '#065f46' },
          },
        ]),
    },
    {
      title: 'Hidden value',
      model: () => ({ value: 60 }),
      fields: () => [{ key: 'value', type: 'knob', props: { label: 'Value', showValue: false, ariaLabel: 'Value' } }],
    },
    {
      title: 'Readonly and disabled',
      model: () => ({ readonly: 75, disabled: 25 }),
      fields: () =>
        row([
          { key: 'readonly', type: 'knob', props: { label: 'Readonly', readonly: true } },
          { key: 'disabled', type: 'knob', props: { label: 'Disabled', disabled: true } },
        ]),
    },
  ],
};
