import { ShowcasePage, logEvent } from '../example';

export const EDITOR_PAGE: ShowcasePage = {
  path: 'editor',
  title: 'Editor',
  group: 'Inputs',
  docUrl: 'https://v21.primeng.org/editor',
  description: 'Quill based rich text editor.',
  examples: [
    {
      title: 'Basic',
      fields: () => [
        {
          key: 'content',
          type: 'editor',
          props: { label: 'Content', placeholder: 'Write here…', style: { height: '200px' }, onTextChange: logEvent('onTextChange') },
        },
      ],
    },
    {
      title: 'Custom toolbar',
      description: 'Restricted formats and toolbar modules.',
      model: () => ({ content: '<p><strong>Bold</strong> and <em>italic</em> only.</p>' }),
      fields: () => [
        {
          key: 'content',
          type: 'editor',
          props: {
            label: 'Content',
            style: { height: '160px' },
            formats: ['bold', 'italic', 'underline', 'list'],
            modules: { toolbar: [['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }]] },
          },
        },
      ],
    },
    {
      title: 'Readonly',
      model: () => ({ content: '<h3>Readonly</h3><p>This content cannot be edited.</p>' }),
      fields: () => [{ key: 'content', type: 'editor', props: { label: 'Content', readonly: true, style: { height: '120px' } } }],
    },
  ],
};
