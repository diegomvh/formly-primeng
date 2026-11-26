import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const COLORPICKER_PAGE: ShowcasePage = {
  path: 'colorpicker',
  title: 'ColorPicker',
  group: 'Date & Color',
  docUrl: 'https://v21.primeng.org/colorpicker',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'color', type: 'colorpicker', props: { label: 'Color', onChange: logEvent('onChange') } }],
    },
    {
      title: 'Inline',
      model: () => ({ color: '6466f1' }),
      fields: () => [{ key: 'color', type: 'colorpicker', props: { label: 'Color', inline: true } }],
    },
    {
      title: 'RGB and HSB formats',
      description: 'The model stores an object instead of a hex string.',
      fields: () =>
        row([
          { key: 'rgb', type: 'colorpicker', props: { label: 'RGB', format: 'rgb' } },
          { key: 'hsb', type: 'colorpicker', props: { label: 'HSB', format: 'hsb' } },
        ]),
    },
  ],
};
