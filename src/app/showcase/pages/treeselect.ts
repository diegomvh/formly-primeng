import { ShowcasePage, logEvent } from '../example';
import { FILES } from '../data/tree';

export const TREESELECT_PAGE: ShowcasePage = {
  path: 'treeselect',
  title: 'TreeSelect',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/treeselect',
  examples: [
    {
      title: 'Basic',
      fields: () => [
        {
          key: 'file',
          type: 'treeselect',
          props: { label: 'File', placeholder: 'Select a file', options: FILES, fluid: true, change: logEvent('change') },
        },
      ],
    },
    {
      title: 'Filter and required',
      fields: () => [
        { key: 'file', type: 'treeselect', props: { label: 'File', options: FILES, filter: true, required: true, fluid: true } },
      ],
    },
  ],
};
