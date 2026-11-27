import { BehaviorSubject, of, delay } from 'rxjs';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { SelectLazyLoadEvent } from 'primeng/select';
import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';
import { CITIES, GROUPED_CITIES, SIMPLE_OPTIONS } from '../data/options';

/** 1000 options, for virtual scroll. */
const manyItems = () => Array.from({ length: 1000 }, (_, i) => ({ label: `Item #${i + 1}`, value: i + 1 }));

/**
 * 1000 empty slots filled by onLazyLoad with each requested range, after 500ms.
 * Options are a BehaviorSubject so that emitting a new array updates the field.
 */
function lazyItems() {
  const items$ = new BehaviorSubject<({ label: string; value: number } | undefined)[]>(Array.from({ length: 1000 }));
  const onLazyLoad = (field: FormlyFieldConfig, { first, last }: SelectLazyLoadEvent) => {
    console.log(`[${String(field.key)}] onLazyLoad`, { first, last });
    setTimeout(() => {
      const items = [...items$.value];
      for (let i = first; i < last; i++) {
        items[i] ??= { label: `Item #${i + 1}`, value: i + 1 };
      }
      items$.next(items);
    }, 500);
  };
  return { options: items$, onLazyLoad };
}

export const SELECT_PAGE: ShowcasePage = {
  path: 'select',
  title: 'Select',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/select',
  description: "Types 'select' and 'enum'. Options can be an array or an Observable.",
  examples: [
    {
      title: 'Basic',
      description:
        "Options with { label, value }. A clear button is shown when the field isn't required. onChange, onFocus, onBlur, onShow, onHide and onClear are logged to the console.",
      fields: () => [
        {
          key: 'option',
          type: 'select',
          props: {
            label: 'Option',
            placeholder: 'Select an option',
            options: SIMPLE_OPTIONS,
            fluid: true,
            onChange: logEvent('onChange'),
            onFocus: logEvent('onFocus'),
            onBlur: logEvent('onBlur'),
            onShow: logEvent('onShow'),
            onHide: logEvent('onHide'),
            onClear: logEvent('onClear'),
          },
        },
      ],
    },
    {
      title: 'optionLabel / optionValue / optionDisabled',
      description: 'Tokyo is disabled through optionDisabled. checkmark marks the selected option in the list.',
      fields: () => [
        {
          key: 'city',
          type: 'select',
          props: {
            label: 'City',
            placeholder: 'Select a city',
            options: CITIES,
            optionLabel: 'name',
            optionValue: 'code',
            optionDisabled: 'inactive',
            checkmark: true,
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Editable',
      description: 'Pick a city or type any other one; the model stores the typed text.',
      fields: () => [
        {
          key: 'city',
          type: 'select',
          props: { label: 'City', placeholder: 'Select or type a city', options: CITIES, optionLabel: 'name', optionValue: 'name', editable: true, fluid: true },
        },
      ],
    },
    {
      title: 'Groups',
      description: 'group with optionGroupLabel and optionGroupChildren (defaults to label and items).',
      fields: () => [
        {
          key: 'city',
          type: 'select',
          props: { label: 'City', placeholder: 'Select a city', options: GROUPED_CITIES, group: true, fluid: true },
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
            type: 'select',
            props: {
              label: 'contains (default)',
              placeholder: 'Search a city',
              options: CITIES,
              optionLabel: 'name',
              filter: true,
              filterBy: 'name',
              filterPlaceholder: 'Search cities',
              fluid: true,
              onFilter: logEvent('onFilter'),
            },
          },
          {
            key: 'startsWith',
            type: 'select',
            props: {
              label: 'startsWith, reset on hide',
              placeholder: 'Search a city',
              options: CITIES,
              optionLabel: 'name',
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
      model: () => ({ city: { name: 'Rome', code: 'RM' } }),
      fields: () => [
        { key: 'city', type: 'select', props: { label: 'City', options: CITIES, optionLabel: 'name', dataKey: 'code', fluid: true } },
      ],
    },
    {
      title: 'Async options and loading',
      description: 'Options from an Observable (resolved after 1s), and a field with loading set.',
      fields: () =>
        row([
          {
            key: 'city',
            type: 'select',
            props: {
              label: 'Async',
              placeholder: 'Select a city',
              options: of(CITIES).pipe(delay(1000)),
              optionLabel: 'name',
              optionValue: 'code',
              fluid: true,
            },
          },
          { key: 'loading', type: 'select', props: { label: 'Loading', placeholder: 'Loading…', options: [], loading: true, fluid: true } },
        ]),
    },
    {
      title: 'Virtual scroll',
      description: '1000 options. Only the visible rows are rendered.',
      fields: () => [
        {
          key: 'item',
          type: 'select',
          props: {
            label: 'Item',
            placeholder: 'Select an item',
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
      title: 'Lazy loading',
      description: 'With lazy and virtualScroll, onLazyLoad (logged to the console) loads only the rows being scrolled into view.',
      fields: () => [
        {
          key: 'item',
          type: 'select',
          props: {
            label: 'Item',
            placeholder: 'Select an item',
            ...lazyItems(),
            lazy: true,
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
          key: 'city',
          type: 'select',
          props: { label: 'City', placeholder: 'Select a city', options: [], emptyMessage: 'No cities available', fluid: true },
        },
      ],
    },
    {
      title: 'Size and variant',
      fields: () =>
        row(
          [
            { key: 'small', type: 'select', props: { label: 'Small', options: CITIES, optionLabel: 'name', optionValue: 'code', size: 'small', fluid: true } },
            { key: 'large', type: 'select', props: { label: 'Large', options: CITIES, optionLabel: 'name', optionValue: 'code', size: 'large', fluid: true } },
            { key: 'filled', type: 'select', props: { label: 'Filled', options: CITIES, optionLabel: 'name', optionValue: 'code', variant: 'filled', fluid: true } },
          ],
          3,
        ),
    },
    {
      title: 'Required, readonly and disabled',
      description: 'Required fields hide the clear button unless showClear is set.',
      model: () => ({ requiredClear: 'NY', readonly: 'RM', disabled: 'PRS' }),
      fields: () =>
        row([
          { key: 'required', type: 'select', props: { label: 'Required', options: CITIES, optionLabel: 'name', optionValue: 'code', required: true, fluid: true } },
          {
            key: 'requiredClear',
            type: 'select',
            props: { label: 'Required, showClear', options: CITIES, optionLabel: 'name', optionValue: 'code', required: true, showClear: true, fluid: true },
          },
          { key: 'readonly', type: 'select', props: { label: 'Readonly', options: CITIES, optionLabel: 'name', optionValue: 'code', readonly: true, fluid: true } },
          { key: 'disabled', type: 'select', props: { label: 'Disabled', options: CITIES, optionLabel: 'name', optionValue: 'code', disabled: true, fluid: true } },
        ]),
    },
  ],
};
