import { of, delay } from 'rxjs';
import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';
import { CITIES, GROUPED_CITIES } from '../data/options';

/** 1000 options, for virtual scroll. */
const manyItems = () => Array.from({ length: 1000 }, (_, i) => ({ label: `Item #${i + 1}`, value: i + 1 }));

export const MULTISELECT_PAGE: ShowcasePage = {
  path: 'multiselect',
  title: 'MultiSelect',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/multiselect',
  description: 'Selects several options from a list. The model stores an array of values. Options can be an array or an Observable.',
  examples: [
    {
      title: 'Basic',
      description: 'onChange, onFocus, onBlur, onPanelShow, onPanelHide and onClear are logged to the console.',
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: {
            label: 'Cities',
            placeholder: 'Select cities',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            fluid: true,
            onChange: logEvent('onChange'),
            onFocus: logEvent('onFocus'),
            onBlur: logEvent('onBlur'),
            onPanelShow: logEvent('onPanelShow'),
            onPanelHide: logEvent('onPanelHide'),
            onClear: logEvent('onClear'),
          },
        },
      ],
    },
    {
      title: 'Chips',
      description: "display: 'chip' shows each item as a removable chip. onRemove is logged to the console.",
      model: () => ({ cities: ['NY', 'RM', 'PRS'] }),
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: {
            label: 'Cities',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            display: 'chip',
            fluid: true,
            onRemove: logEvent('onRemove'),
          },
        },
      ],
    },
    {
      title: 'Selected items label',
      description: 'Above maxSelectedLabels items, selectedItemsLabel is shown instead of the list.',
      model: () => ({ default: ['NY', 'RM', 'LDN', 'IST'], custom: ['NY', 'RM', 'LDN'] }),
      fields: () =>
        row([
          {
            key: 'default',
            type: 'multiselect',
            props: { label: 'Default (3)', options: CITIES, optionLabel: 'name', optionValue: 'code', fluid: true },
          },
          {
            key: 'custom',
            type: 'multiselect',
            props: {
              label: 'maxSelectedLabels: 2',
              options: CITIES,
              optionLabel: 'name',
              optionValue: 'code',
              maxSelectedLabels: 2,
              selectedItemsLabel: '{0} cities selected',
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Selection limit',
      description: 'Up to 2 cities. The remaining options are disabled once the limit is reached.',
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: {
            label: 'Pick 2 cities',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            selectionLimit: 2,
            showToggleAll: false,
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Header',
      description: 'showToggleAll hides the "select all" checkbox; showHeader hides the whole header.',
      fields: () =>
        row([
          {
            key: 'noToggle',
            type: 'multiselect',
            props: { label: 'Without toggle all', options: CITIES, optionLabel: 'name', optionValue: 'code', filter: true, showToggleAll: false, fluid: true },
          },
          {
            key: 'noHeader',
            type: 'multiselect',
            props: { label: 'Without header', options: CITIES, optionLabel: 'name', optionValue: 'code', showHeader: false, fluid: true },
          },
        ]),
    },
    {
      title: 'Groups',
      description: 'group with optionGroupLabel and optionGroupChildren (defaults to label and items).',
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: { label: 'Cities', placeholder: 'Select cities', options: GROUPED_CITIES, group: true, display: 'chip', fluid: true },
        },
      ],
    },
    {
      title: 'Filter',
      description: "filterMatchMode 'startsWith' and a custom placeholder and empty message. onFilter is logged to the console.",
      fields: () =>
        row([
          {
            key: 'contains',
            type: 'multiselect',
            props: {
              label: 'contains (default)',
              options: CITIES,
              optionLabel: 'name',
              optionValue: 'code',
              optionDisabled: 'inactive',
              filter: true,
              filterPlaceHolder: 'Search cities',
              fluid: true,
              onFilter: logEvent('onFilter'),
            },
          },
          {
            key: 'startsWith',
            type: 'multiselect',
            props: {
              label: 'startsWith, reset on hide',
              options: CITIES,
              optionLabel: 'name',
              optionValue: 'code',
              filter: true,
              filterMatchMode: 'startsWith',
              resetFilterOnHide: true,
              emptyFilterMessage: 'No city starts with that',
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Object values and dataKey',
      description: 'Without optionValue the model stores the whole object. dataKey matches the initial value by code, not by reference.',
      model: () => ({ cities: [{ name: 'Rome', code: 'RM' }] }),
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: { label: 'Cities', options: CITIES, optionLabel: 'name', dataKey: 'code', fluid: true },
        },
      ],
    },
    {
      title: 'Async options and loading',
      description: 'Options from an Observable (resolved after 1.5s), and a field with loading set.',
      fields: () =>
        row([
          {
            key: 'async',
            type: 'multiselect',
            props: { label: 'Async', placeholder: 'Select cities', options: of(CITIES).pipe(delay(1500)), optionLabel: 'name', optionValue: 'code', fluid: true },
          },
          {
            key: 'loading',
            type: 'multiselect',
            props: { label: 'Loading', placeholder: 'Loading…', options: [], loading: true, fluid: true },
          },
        ]),
    },
    {
      title: 'Virtual scroll',
      description: '1000 options. Only the visible rows are rendered.',
      fields: () => [
        {
          key: 'items',
          type: 'multiselect',
          props: {
            label: 'Items',
            placeholder: 'Select items',
            options: manyItems(),
            filter: true,
            virtualScroll: true,
            virtualScrollItemSize: 40,
            scrollHeight: '250px',
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Empty message',
      fields: () => [
        {
          key: 'cities',
          type: 'multiselect',
          props: { label: 'Cities', placeholder: 'Select cities', options: [], emptyMessage: 'No cities available', fluid: true },
        },
      ],
    },
    {
      title: 'Size and variant',
      fields: () =>
        row(
          [
            { key: 'small', type: 'multiselect', props: { label: 'Small', options: CITIES, optionLabel: 'name', optionValue: 'code', size: 'small', fluid: true } },
            { key: 'large', type: 'multiselect', props: { label: 'Large', options: CITIES, optionLabel: 'name', optionValue: 'code', size: 'large', fluid: true } },
            { key: 'filled', type: 'multiselect', props: { label: 'Filled', options: CITIES, optionLabel: 'name', optionValue: 'code', variant: 'filled', fluid: true } },
          ],
          3,
        ),
    },
    {
      title: 'Required, readonly and disabled',
      description: 'Required fields hide the clear button unless showClear is set.',
      model: () => ({ requiredClear: ['NY'], readonly: ['RM', 'LDN'], disabled: ['PRS'] }),
      fields: () =>
        row([
          { key: 'required', type: 'multiselect', props: { label: 'Required', options: CITIES, optionLabel: 'name', optionValue: 'code', required: true, fluid: true } },
          {
            key: 'requiredClear',
            type: 'multiselect',
            props: { label: 'Required, showClear', options: CITIES, optionLabel: 'name', optionValue: 'code', required: true, showClear: true, fluid: true },
          },
          { key: 'readonly', type: 'multiselect', props: { label: 'Readonly', options: CITIES, optionLabel: 'name', optionValue: 'code', readonly: true, fluid: true } },
          { key: 'disabled', type: 'multiselect', props: { label: 'Disabled', options: CITIES, optionLabel: 'name', optionValue: 'code', disabled: true, fluid: true } },
        ]),
    },
  ],
};
