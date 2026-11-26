import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const TOGGLEBUTTON_PAGE: ShowcasePage = {
  path: 'togglebutton',
  title: 'ToggleButton',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/togglebutton',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'enabled', type: 'togglebutton', props: { label: 'Enabled', change: logEvent('change') } }],
    },
    {
      title: 'Disabled',
      model: () => ({ enabled: true }),
      fields: () => [{ key: 'enabled', type: 'togglebutton', props: { label: 'Enabled', disabled: true } }],
    },
  ],
};

export const TOGGLESWITCH_PAGE: ShowcasePage = {
  path: 'toggleswitch',
  title: 'ToggleSwitch',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/toggleswitch',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'notifications', type: 'toggleswitch', props: { label: 'Notifications' } }],
    },
    {
      title: 'trueValue / falseValue',
      description: "Stores 'on' / 'off'.",
      model: () => ({ mode: 'off' }),
      fields: () => [{ key: 'mode', type: 'toggleswitch', props: { label: 'Mode', trueValue: 'on', falseValue: 'off' } }],
    },
    {
      title: 'Disabled',
      model: () => ({ a: true, b: false }),
      fields: () =>
        row([
          { key: 'a', type: 'toggleswitch', props: { label: 'On', disabled: true } },
          { key: 'b', type: 'toggleswitch', props: { label: 'Off', disabled: true } },
        ]),
    },
  ],
};
