import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const INPUTNUMBER_PAGE: ShowcasePage = {
  path: 'inputnumber',
  title: 'InputNumber',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/inputnumber',
  description: "Types 'number', 'inputnumber', 'integer', 'decimal' and 'currency'.",
  examples: [
    {
      title: 'Basic with min / max',
      fields: () => [
        {
          key: 'quantity',
          type: 'inputnumber',
          props: { label: 'Quantity (1 - 100)', min: 1, max: 100, fluid: true, onInput: logEvent('onInput') },
        },
      ],
    },
    {
      title: 'Integer and decimal',
      fields: () =>
        row([
          { key: 'integer', type: 'integer', props: { label: 'Integer', fluid: true } },
          {
            key: 'decimal',
            type: 'decimal',
            props: { label: 'Decimal (2-4 digits)', minFractionDigits: 2, maxFractionDigits: 4, fluid: true },
          },
        ]),
    },
    {
      title: 'Currency and locale',
      model: () => ({ usd: 1500, eur: 2350.5, ars: 99999 }),
      fields: () =>
        row(
          [
            { key: 'usd', type: 'currency', props: { label: 'USD (en-US)', currency: 'USD', locale: 'en-US', fluid: true } },
            { key: 'eur', type: 'currency', props: { label: 'EUR (de-DE)', currency: 'EUR', locale: 'de-DE', fluid: true } },
            {
              key: 'ars',
              type: 'currency',
              props: { label: 'ARS code (es-AR)', currency: 'ARS', currencyDisplay: 'code', locale: 'es-AR', fluid: true },
            },
          ],
          3,
        ),
    },
    {
      title: 'Suffix',
      fields: () =>
        row([
          { key: 'weight', type: 'inputnumber', props: { label: 'Weight', suffix: ' kg', fluid: true } },
          { key: 'percent', type: 'inputnumber', props: { label: 'Discount', suffix: ' %', min: 0, max: 100, fluid: true } },
        ]),
    },
    {
      title: 'Required',
      fields: () => [{ key: 'age', type: 'integer', props: { label: 'Age', required: true, min: 18, fluid: true } }],
    },
  ],
};
