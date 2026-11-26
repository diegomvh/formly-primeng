import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { ShowcasePage, logEvent } from '../example';
import { WORDS } from '../data/words';

function complete(field: FormlyFieldConfig, event: AutoCompleteCompleteEvent) {
  field.props!.options = WORDS.filter((word) => word.toLowerCase().startsWith(event.query.toLowerCase()));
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
      fields: () => [
        {
          key: 'word',
          type: 'autocomplete',
          props: { label: 'Word', placeholder: 'Type a fruit, vegetable or animal', completeMethod: complete, fluid: true, onSelect: logEvent('onSelect') },
        },
      ],
    },
    {
      title: 'Dropdown and force selection',
      description: 'Only values from the suggestions are accepted.',
      fields: () => [
        {
          key: 'word',
          type: 'autocomplete',
          props: {
            label: 'Word',
            completeMethod: complete,
            dropdown: true,
            forceSelection: true,
            showClear: true,
            fluid: true,
            onDropdownClick: logEvent('onDropdownClick'),
            onClear: logEvent('onClear'),
          },
        },
      ],
    },
    {
      title: 'Multiple',
      fields: () => [
        {
          key: 'words',
          type: 'autocomplete',
          props: { label: 'Words', completeMethod: complete, multiple: true, fluid: true, onUnselect: logEvent('onUnselect') },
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
  ],
};
