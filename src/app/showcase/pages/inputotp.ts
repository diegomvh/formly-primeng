import { ShowcasePage, logEvent } from '../example';

export const INPUTOTP_PAGE: ShowcasePage = {
  path: 'inputotp',
  title: 'InputOtp',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/inputotp',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'code', type: 'inputotp', props: { label: 'Code', onChange: logEvent('onChange') } }],
    },
    {
      title: 'Integer only and required',
      fields: () => [{ key: 'pin', type: 'inputotp', props: { label: 'PIN', integerOnly: true, required: true } }],
    },
  ],
};
