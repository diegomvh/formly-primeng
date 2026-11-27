import { of, delay } from 'rxjs';
import { TreeNode } from 'primeng/api';
import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';
import { FILES } from '../data/tree';

/** Fresh copy per field: TreeSelect marks nodes as expanded in place. */
const files = (): TreeNode[] => structuredClone(FILES);

/** 50 folders with 20 files each, for virtual scroll. */
const largeTree = (): TreeNode[] =>
  Array.from({ length: 50 }, (_, i) => ({
    key: `${i}`,
    label: `Folder ${i + 1}`,
    icon: 'pi pi-fw pi-folder',
    children: Array.from({ length: 20 }, (_, j) => ({
      key: `${i}-${j}`,
      label: `File ${i + 1}.${j + 1}`,
      icon: 'pi pi-fw pi-file',
    })),
  }));

export const TREESELECT_PAGE: ShowcasePage = {
  path: 'treeselect',
  title: 'TreeSelect',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/treeselect',
  description:
    'Selects nodes from a tree of TreeNode options. The model stores a plain copy of the selected node (without parent and children), or an array of them in multiple and checkbox modes. Nodes are matched by key.',
  examples: [
    {
      title: 'Basic',
      description: 'onChange, onNodeSelect, onNodeExpand, onNodeCollapse, onShow, onHide and onClear are logged to the console.',
      fields: () => [
        {
          key: 'file',
          type: 'treeselect',
          props: {
            label: 'File',
            placeholder: 'Select a file',
            options: files(),
            fluid: true,
            onChange: logEvent('onChange'),
            onNodeSelect: logEvent('onNodeSelect'),
            onNodeExpand: logEvent('onNodeExpand'),
            onNodeCollapse: logEvent('onNodeCollapse'),
            onShow: logEvent('onShow'),
            onHide: logEvent('onHide'),
            onClear: logEvent('onClear'),
          },
        },
      ],
    },
    {
      title: 'Initial value',
      description: 'The model only needs the key of each node.',
      model: () => ({
        file: { key: '0-0-1', label: 'Resume.doc' },
        files: [
          { key: '2-0-0', label: 'Scarface' },
          { key: '2-1-0', label: 'Goodfellas' },
        ],
      }),
      fields: () =>
        row([
          { key: 'file', type: 'treeselect', props: { label: 'Single', options: files(), fluid: true } },
          {
            key: 'files',
            type: 'treeselect',
            props: { label: 'Multiple', options: files(), selectionMode: 'multiple', display: 'chip', fluid: true },
          },
        ]),
    },
    {
      title: 'Multiple selection',
      description: 'Click toggles each node. With metaKeySelection, Ctrl/Cmd is needed to add to the selection.',
      fields: () =>
        row([
          {
            key: 'toggle',
            type: 'treeselect',
            props: { label: 'Toggle', placeholder: 'Select files', options: files(), selectionMode: 'multiple', fluid: true },
          },
          {
            key: 'metaKey',
            type: 'treeselect',
            props: {
              label: 'metaKeySelection',
              placeholder: 'Ctrl/Cmd + click',
              options: files(),
              selectionMode: 'multiple',
              metaKeySelection: true,
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Checkbox selection',
      description:
        'By default, checking a folder checks its children and checking all children checks the folder. The second field turns propagation off.',
      fields: () =>
        row([
          {
            key: 'propagated',
            type: 'treeselect',
            props: {
              label: 'Propagated',
              placeholder: 'Select files',
              options: files(),
              selectionMode: 'checkbox',
              display: 'chip',
              fluid: true,
              onNodeSelect: logEvent('onNodeSelect'),
              onNodeUnselect: logEvent('onNodeUnselect'),
            },
          },
          {
            key: 'independent',
            type: 'treeselect',
            props: {
              label: 'Without propagation',
              placeholder: 'Select files',
              options: files(),
              selectionMode: 'checkbox',
              display: 'chip',
              propagateSelectionDown: false,
              propagateSelectionUp: false,
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Filter',
      description:
        "Search 'work'. lenient keeps the children of a matching folder; strict shows only the nodes that match. onFilter is logged to the console.",
      fields: () =>
        row([
          {
            key: 'lenient',
            type: 'treeselect',
            props: {
              label: 'Lenient (default)',
              options: files(),
              filter: true,
              filterPlaceholder: 'Search files',
              fluid: true,
              onFilter: logEvent('onFilter'),
            },
          },
          {
            key: 'strict',
            type: 'treeselect',
            props: {
              label: 'Strict, filter kept on hide',
              options: files(),
              filter: true,
              filterMode: 'strict',
              filterPlaceholder: 'Search files',
              resetFilterOnHide: false,
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Async options and loading',
      description: 'Options from an Observable (resolved after 1.5s). loading shows a mask or an icon.',
      fields: () =>
        row(
          [
            {
              key: 'async',
              type: 'treeselect',
              props: { label: 'Async', placeholder: 'Select a file', options: of(files()).pipe(delay(1500)), fluid: true },
            },
            {
              key: 'mask',
              type: 'treeselect',
              props: { label: 'Loading (mask)', placeholder: 'Loading…', options: [], loading: true, fluid: true },
            },
            {
              key: 'icon',
              type: 'treeselect',
              props: { label: 'Loading (icon)', placeholder: 'Loading…', options: [], loading: true, loadingMode: 'icon', fluid: true },
            },
          ],
          3,
        ),
    },
    {
      title: 'Virtual scroll',
      description: '50 folders with 20 files each. Only the visible rows are rendered.',
      fields: () => [
        {
          key: 'file',
          type: 'treeselect',
          props: {
            label: 'File',
            placeholder: 'Select a file',
            options: largeTree(),
            filter: true,
            scrollHeight: '250px',
            virtualScroll: true,
            virtualScrollItemSize: 35,
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Empty message',
      fields: () => [
        {
          key: 'file',
          type: 'treeselect',
          props: { label: 'File', placeholder: 'Select a file', options: [], emptyMessage: 'No files available', fluid: true },
        },
      ],
    },
    {
      title: 'Size and variant',
      fields: () =>
        row(
          [
            { key: 'small', type: 'treeselect', props: { label: 'Small', options: files(), size: 'small', fluid: true } },
            { key: 'large', type: 'treeselect', props: { label: 'Large', options: files(), size: 'large', fluid: true } },
            { key: 'filled', type: 'treeselect', props: { label: 'Filled', options: files(), variant: 'filled', fluid: true } },
          ],
          3,
        ),
    },
    {
      title: 'Required, clear and disabled',
      description: 'Required fields hide the clear button unless showClear is set.',
      model: () => ({ disabled: { key: '1-0', label: 'Meeting' } }),
      fields: () =>
        row(
          [
            { key: 'required', type: 'treeselect', props: { label: 'Required', options: files(), required: true, fluid: true } },
            {
              key: 'requiredClear',
              type: 'treeselect',
              props: { label: 'Required, showClear', options: files(), required: true, showClear: true, fluid: true },
            },
            { key: 'disabled', type: 'treeselect', props: { label: 'Disabled', options: files(), disabled: true, fluid: true } },
          ],
          3,
        ),
    },
  ],
};
