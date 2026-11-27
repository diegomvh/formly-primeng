import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';
import { WORDS } from '../data/words';
import { CITIES, GROUPED_CITIES } from '../data/options';

const startsWith = (text: string, query: string) => text.toLowerCase().startsWith(query.toLowerCase());

function complete(field: FormlyFieldConfig, event: AutoCompleteCompleteEvent) {
  field.props!.options = WORDS.filter((word) => startsWith(word, event.query));
}

function completeCity(field: FormlyFieldConfig, event: AutoCompleteCompleteEvent) {
  field.props!.options = CITIES.filter((city) => startsWith(city.name, event.query));
}

/** Keeps the groups that have matching cities, with only those cities. */
function completeGrouped(field: FormlyFieldConfig, event: AutoCompleteCompleteEvent) {
  field.props!.options = GROUPED_CITIES.map((group) => ({
    ...group,
    items: group.items.filter((city) => startsWith(city.label, event.query)),
  })).filter((group) => group.items.length > 0);
}

/** 1000 items, for virtual scroll. */
const ITEMS = Array.from({ length: 1000 }, (_, i) => `Item #${i + 1}`);

function completeItem(field: FormlyFieldConfig, event: AutoCompleteCompleteEvent) {
  field.props!.options = ITEMS.filter((item) => item.toLowerCase().includes(event.query.toLowerCase()));
}

export const AUTOCOMPLETE_PAGE: ShowcasePage = {
  path: 'autocomplete',
  title: 'AutoComplete',
  group: 'Selection',
  docUrl: 'https://v21.primeng.org/autocomplete',
  description: 'completeMethod receives the field and the query; set field.props.options with the suggestions.',
  examples: [
    {
      title: 'Basic',
      description: 'onSelect, onFocus, onBlur, onShow and onHide are logged to the console.',
      fields: () => [
        {
          key: 'word',
          type: 'autocomplete',
          props: {
            label: 'Word',
            placeholder: 'Type a fruit, vegetable or animal',
            completeMethod: complete,
            fluid: true,
            onSelect: logEvent('onSelect'),
            onFocus: logEvent('onFocus'),
            onBlur: logEvent('onBlur'),
            onShow: logEvent('onShow'),
            onHide: logEvent('onHide'),
          },
        },
      ],
    },
    {
      title: 'Dropdown and force selection',
      description:
        "Only values from the suggestions are accepted. dropdownMode 'blank' searches with an empty query; 'current' searches with the typed text.",
      fields: () =>
        row([
          {
            key: 'blank',
            type: 'autocomplete',
            props: {
              label: "dropdownMode: 'blank'",
              completeMethod: complete,
              dropdown: true,
              forceSelection: true,
              showClear: true,
              fluid: true,
              onDropdownClick: logEvent('onDropdownClick'),
              onClear: logEvent('onClear'),
            },
          },
          {
            key: 'current',
            type: 'autocomplete',
            props: {
              label: "dropdownMode: 'current'",
              completeMethod: complete,
              dropdown: true,
              dropdownMode: 'current',
              forceSelection: true,
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Search behavior',
      description:
        'minQueryLength and delay control when a search starts. completeOnFocus searches as soon as the input gets focus and autoHighlight highlights the first suggestion.',
      fields: () =>
        row([
          {
            key: 'slow',
            type: 'autocomplete',
            props: {
              label: '3 characters, 1s delay',
              placeholder: 'Type at least 3 letters',
              completeMethod: complete,
              minQueryLength: 3,
              delay: 1000,
              fluid: true,
            },
          },
          {
            key: 'onFocus',
            type: 'autocomplete',
            props: {
              label: 'completeOnFocus, autoHighlight',
              placeholder: 'Focus to see suggestions',
              completeMethod: complete,
              completeOnFocus: true,
              autoHighlight: true,
              fluid: true,
            },
          },
        ]),
    },
    {
      title: 'Multiple',
      description: 'unique (on by default) prevents choosing the same word twice. onUnselect is logged to the console.',
      fields: () => [
        {
          key: 'words',
          type: 'autocomplete',
          props: { label: 'Words', completeMethod: complete, multiple: true, fluid: true, onUnselect: logEvent('onUnselect') },
        },
      ],
    },
    {
      title: 'Free input (tags)',
      description:
        'With multiple and typeahead false, typed text becomes an item on Enter, on comma (separator), on Tab (addOnTab) and on blur (addOnBlur). onAdd is logged to the console.',
      model: () => ({ tags: ['angular', 'formly'] }),
      fields: () => [
        {
          key: 'tags',
          type: 'autocomplete',
          props: {
            label: 'Tags',
            placeholder: 'Type a tag',
            multiple: true,
            typeahead: false,
            separator: ',',
            addOnTab: true,
            addOnBlur: true,
            fluid: true,
            onAdd: logEvent('onAdd'),
          },
        },
      ],
    },
    {
      title: 'Objects and dataKey',
      description: 'optionLabel shows the city name and the model stores the object. dataKey matches the initial value by code.',
      model: () => ({ cities: [{ name: 'Rome', code: 'RM' }] }),
      fields: () => [
        {
          key: 'cities',
          type: 'autocomplete',
          props: {
            label: 'Cities',
            completeMethod: completeCity,
            optionLabel: 'name',
            optionDisabled: 'inactive',
            dataKey: 'code',
            multiple: true,
            dropdown: true,
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Groups',
      description: 'group with optionGroupLabel and optionGroupChildren (defaults to label and items).',
      fields: () => [
        {
          key: 'city',
          type: 'autocomplete',
          props: {
            label: 'City',
            placeholder: 'Type a city',
            completeMethod: completeGrouped,
            group: true,
            optionLabel: 'label',
            dropdown: true,
            fluid: true,
          },
        },
      ],
    },
    {
      title: 'Virtual scroll',
      description: '1000 items. Open the dropdown to see them all; only the visible rows are rendered.',
      fields: () => [
        {
          key: 'item',
          type: 'autocomplete',
          props: {
            label: 'Item',
            placeholder: 'Type a number',
            completeMethod: completeItem,
            dropdown: true,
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
          key: 'word',
          type: 'autocomplete',
          props: { label: 'Word', completeMethod: complete, showEmptyMessage: true, emptyMessage: 'Nothing found', fluid: true },
        },
      ],
    },
    {
      title: 'Size and variant',
      fields: () =>
        row(
          [
            { key: 'small', type: 'autocomplete', props: { label: 'Small', completeMethod: complete, size: 'small', fluid: true } },
            { key: 'large', type: 'autocomplete', props: { label: 'Large', completeMethod: complete, size: 'large', fluid: true } },
            { key: 'filled', type: 'autocomplete', props: { label: 'Filled', completeMethod: complete, variant: 'filled', fluid: true } },
          ],
          3,
        ),
    },
    {
      title: 'Readonly and disabled',
      model: () => ({ readonly: 'banana', disabled: 'cherry' }),
      fields: () =>
        row([
          { key: 'readonly', type: 'autocomplete', props: { label: 'Readonly', completeMethod: complete, readonly: true, fluid: true } },
          { key: 'disabled', type: 'autocomplete', props: { label: 'Disabled', completeMethod: complete, disabled: true, fluid: true } },
        ]),
    },
  ],
};
