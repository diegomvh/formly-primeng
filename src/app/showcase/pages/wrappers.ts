import { FormlyFieldConfig } from '@ngx-formly/core';
import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const FLOATLABEL_PAGE: ShowcasePage = {
  path: 'floatlabel',
  title: 'FloatLabel',
  group: 'Wrappers & Layout',
  docUrl: 'https://v21.primeng.org/floatlabel',
  description: "Add 'floatlabel' to wrappers. Choose the variant with props.floatLabelVariant.",
  examples: [
    {
      title: 'Variants over / in / on',
      fields: () =>
        row(
          (['over', 'in', 'on'] as const).map((variant) => ({
            key: variant,
            type: 'inputtext',
            wrappers: ['error', 'helptext', 'floatlabel', 'label', 'field'],
            props: { label: `Variant ${variant}`, floatLabelVariant: variant, fluid: true },
          })),
          3,
        ),
    },
  ],
};

export const IFTALABEL_PAGE: ShowcasePage = {
  path: 'iftalabel',
  title: 'IftaLabel',
  group: 'Wrappers & Layout',
  docUrl: 'https://v21.primeng.org/iftalabel',
  description: "Add 'iftalabel' to wrappers: the label is shown inside the field.",
  examples: [
    {
      title: 'Basic',
      fields: () =>
        row([
          {
            key: 'username',
            type: 'inputtext',
            wrappers: ['error', 'helptext', 'iftalabel', 'label', 'field'],
            props: { label: 'Username', helpText: 'Help text still works', fluid: true },
          },
          {
            key: 'price',
            type: 'currency',
            wrappers: ['error', 'helptext', 'iftalabel', 'label', 'field'],
            props: { label: 'Price', currency: 'EUR', locale: 'de-DE', fluid: true },
          },
        ]),
    },
  ],
};

export const ICONFIELD_PAGE: ShowcasePage = {
  path: 'iconfield',
  title: 'IconField',
  group: 'Wrappers & Layout',
  docUrl: 'https://v21.primeng.org/iconfield',
  description: "Add 'iconfield' to wrappers and set props.leftIcons / props.rightIcons.",
  examples: [
    {
      title: 'Left and right icons',
      fields: () =>
        row([
          {
            key: 'search',
            type: 'inputtext',
            wrappers: ['error', 'helptext', 'label', 'iconfield', 'field'],
            props: { label: 'Search', leftIcons: ['pi pi-search'], placeholder: 'Search', fluid: true },
          },
          {
            key: 'user',
            type: 'inputtext',
            wrappers: ['error', 'helptext', 'label', 'iconfield', 'field'],
            props: { label: 'User', leftIcons: ['pi pi-user'], rightIcons: ['pi pi-spin pi-spinner'], fluid: true },
          },
        ]),
    },
  ],
};

export const INPUTGROUP_PAGE: ShowcasePage = {
  path: 'inputgroup',
  title: 'InputGroup',
  group: 'Wrappers & Layout',
  docUrl: 'https://v21.primeng.org/inputgroup',
  description: "Add 'inputgroup' to wrappers. Addons with a click handler are rendered as buttons.",
  examples: [
    {
      title: 'Icon addons',
      fields: () =>
        row([
          {
            key: 'username',
            type: 'inputtext',
            wrappers: ['error', 'helptext', 'label', 'field', 'inputgroup'],
            props: { label: 'Username', leftAddons: [{ icon: 'pi pi-user' }], fluid: true },
          },
          {
            key: 'price',
            type: 'inputnumber',
            wrappers: ['error', 'helptext', 'label', 'field', 'inputgroup'],
            props: { label: 'Price', leftAddons: [{ icon: 'pi pi-dollar' }], rightAddons: [{ icon: 'pi pi-tag' }], fluid: true },
          },
        ]),
    },
    {
      title: 'Button addons',
      description: 'The click handler receives the field: here it clears or fills the value.',
      fields: () => [
        {
          key: 'keyword',
          type: 'inputtext',
          wrappers: ['error', 'helptext', 'label', 'field', 'inputgroup'],
          props: {
            label: 'Keyword',
            fluid: true,
            leftAddons: [{ icon: 'pi pi-times', click: (field: FormlyFieldConfig) => field.formControl?.setValue(null) }],
            rightAddons: [
              {
                icon: 'pi pi-search',
                click: (field: FormlyFieldConfig, event: Event) => {
                  logEvent('search click')(field, event);
                  field.formControl?.setValue('formly');
                },
              },
            ],
          },
        },
      ],
    },
  ],
};

export const LABELS_PAGE: ShowcasePage = {
  path: 'labels',
  title: 'Label, help text & errors',
  group: 'Wrappers & Layout',
  description: "Default wrappers for every type: ['error', 'helptext', 'label', 'field'].",
  examples: [
    {
      title: 'Help text',
      description: 'Help text is replaced by the error message when the field is invalid.',
      fields: () => [
        { key: 'name', type: 'inputtext', props: { label: 'Name', required: true, helpText: 'Your full name', fluid: true } },
      ],
    },
    {
      title: 'Required marker and hidden label',
      fields: () =>
        row([
          { key: 'a', type: 'inputtext', props: { label: 'Required, marker hidden', required: true, hideRequiredMarker: true, fluid: true } },
          { key: 'b', type: 'inputtext', props: { label: 'Hidden label', hideLabel: true, placeholder: 'No label above', fluid: true } },
        ]),
    },
    {
      title: 'Custom validation message',
      description: 'Per field messages via validation.messages.',
      fields: () => [
        {
          key: 'code',
          type: 'inputtext',
          props: { label: 'Code', required: true, pattern: '[A-Z]{3}-[0-9]{3}', placeholder: 'ABC-123', fluid: true },
          validation: { messages: { pattern: (_err, field) => `"${field.formControl?.value}" does not match ABC-123` } },
        },
      ],
    },
  ],
};

export const OBJECT_ARRAY_PAGE: ShowcasePage = {
  path: 'object-array',
  title: 'Object & Array',
  group: 'Wrappers & Layout',
  description: "Type 'object' groups fields; type 'array' repeats a fieldArray with add / remove buttons.",
  examples: [
    {
      title: 'Object',
      fields: () => [
        {
          key: 'address',
          type: 'object',
          fieldGroupClassName: 'grid grid-cols-1 md:grid-cols-2 gap-4',
          props: { label: 'Address', description: 'nested model under "address"' },
          fieldGroup: [
            { key: 'street', type: 'inputtext', props: { label: 'Street', fluid: true } },
            { key: 'city', type: 'inputtext', props: { label: 'City', fluid: true } },
            { key: 'zip', type: 'inputmask', props: { label: 'ZIP', mask: '99999', fluid: true } },
            { key: 'country', type: 'select', props: { label: 'Country', options: [{ label: 'Argentina', value: 'AR' }, { label: 'Spain', value: 'ES' }], fluid: true } },
          ],
        },
      ],
    },
    {
      title: 'Array of strings',
      description: 'min 1, max 4, two columns.',
      model: () => ({ emails: ['john@example.com'] }),
      fields: () => [
        {
          key: 'emails',
          type: 'array',
          props: { label: 'Emails', min: 1, max: 4, columns: 2, add: true, remove: true },
          fieldArray: { type: 'email', props: { fluid: true } },
        },
      ],
    },
    {
      title: 'Array of objects',
      fields: () => [
        {
          key: 'contacts',
          type: 'array',
          props: { label: 'Contacts', max: 3, add: true, remove: true },
          fieldArray: {
            fieldGroupClassName: 'grid grid-cols-1 md:grid-cols-2 gap-4',
            fieldGroup: [
              { key: 'name', type: 'inputtext', props: { label: 'Name', required: true, fluid: true } },
              { key: 'phone', type: 'phone', props: { label: 'Phone', fluid: true } },
            ],
          },
        },
      ],
    },
  ],
};
