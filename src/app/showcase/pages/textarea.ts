import { ShowcasePage } from '../example';

export const TEXTAREA_PAGE: ShowcasePage = {
  path: 'textarea',
  title: 'Textarea',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/textarea',
  examples: [
    {
      title: 'Basic',
      fields: () => [{ key: 'comment', type: 'textarea', props: { label: 'Comment', placeholder: 'Write something…', fluid: true } }],
    },
    {
      title: 'Auto resize',
      description: 'Grows with the content.',
      fields: () => [{ key: 'notes', type: 'textarea', props: { label: 'Notes', autoResize: true, rows: 2, fluid: true } }],
    },
    {
      title: 'Rows / cols and maxLength',
      fields: () => [
        { key: 'bio', type: 'textarea', props: { label: 'Bio (max 200)', rows: 6, cols: 40, maxLength: 200, required: true } },
      ],
    },
  ],
};
