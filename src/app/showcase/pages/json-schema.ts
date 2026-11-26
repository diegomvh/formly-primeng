import { FormlyJsonschema } from '@ngx-formly/core/json-schema';
import { ShowcasePage } from '../example';

const PROFILE_SCHEMA = {
  type: 'object',
  widget: {
    formlyConfig: {
      fieldGroupClassName: 'grid grid-cols-3 gap-4',
    },
  },
  properties: {
    name: { type: 'string', title: 'Name', widget: { formlyConfig: { props: { fluid: true } } } },
    age: { type: 'number', title: 'Age', widget: { formlyConfig: { props: { fluid: true } } } },
    emails: {
      type: 'array', title: 'Emails',
      widget: { formlyConfig: { props: { min: 1, max: 4, columns: 2 } } },
      items: {
        type: 'string',
        format: 'email',
        widget: { formlyConfig: { props: { fluid: true } } },
      },
    },
    isActive: {
      type: 'boolean',
      widget: { formlyConfig: { props: { label: 'Active', binary: true } } },
    },
    role: {
      type: 'string', title: 'Role',
      widget: { formlyConfig: { props: { fluid: true } } },
      enum: ['Admin', 'User', 'Guest'],
    },
    preferences: {
      type: 'object',
      widget: {
        formlyConfig: {
          fieldGroupClassName: 'grid grid-cols-12 gap-4',
        },
      },
      properties: {
        theme: {
          type: 'string', title: 'Theme',
          widget: { formlyConfig: { className: 'col-span-8', props: { fluid: true } } },
        },
        notifications: {
          type: 'boolean',
          widget: {
            formlyConfig: {
              className: 'col-span-4',
              props: { label: 'Notifications', binary: true },
            },
          },
        },
      },
    },
    addresses: {
      type: 'array',
      widget: {
        formlyConfig: {
          className: 'col-span-3',
          props: {
            min: 1,
            max: 3,
            add: true,
            remove: true,
            label: 'Addresses',
            description: 'List of addresses',
          },
        },
      },
      items: {
        type: 'object',
        widget: {
          formlyConfig: {
            fieldGroupClassName: 'grid grid-cols-4 gap-4',
            props: { label: 'Address' },
          },
        },
        properties: {
          street: { type: 'string', title: 'Street', widget: { formlyConfig: { props: { fluid: true } } } },
          city: { type: 'string', title: 'City', widget: { formlyConfig: { props: { fluid: true } } } },
          state: { type: 'string', title: 'State', widget: { formlyConfig: { props: { fluid: true } } } },
          zip: { type: 'string', title: 'ZIP', widget: { formlyConfig: { props: { fluid: true } } } },
        },
      },
    },
  },
};

const SMALL_SCHEMA = {
  type: 'object',
  required: ['title'],
  widget: { formlyConfig: { fieldGroupClassName: 'grid grid-cols-1 md:grid-cols-2 gap-4' } },
  properties: {
    title: { type: 'string', title: 'Title', minLength: 3, widget: { formlyConfig: { props: { fluid: true } } } },
    priority: { type: 'integer', title: 'Priority', minimum: 1, maximum: 5, default: 3, widget: { formlyConfig: { props: { fluid: true } } } },
    status: { type: 'string', title: 'Status', enum: ['todo', 'doing', 'done'], default: 'todo', widget: { formlyConfig: { props: { fluid: true } } } },
    done: { type: 'boolean', title: 'Done', widget: { formlyConfig: { props: { binary: true } } } },
  },
};

export const JSONSCHEMA_PAGE: ShowcasePage = {
  path: 'json-schema',
  title: 'JSON Schema',
  group: 'Advanced',
  docUrl: 'https://formly.dev/docs/examples/advanced/json-schema',
  description: "Fields generated with FormlyJsonschema. JSON Schema types map to 'string', 'number', 'integer', 'boolean', 'enum', 'object' and 'array'.",
  examples: [
    {
      title: 'Simple schema',
      description: 'required, minLength, minimum/maximum, enum and default values.',
      fields: (injector) => [injector.get(FormlyJsonschema).toFieldConfig(SMALL_SCHEMA)],
    },
    {
      title: 'Nested objects and arrays',
      wide: true,
      description: 'Layout and props provided through widget.formlyConfig.',
      fields: (injector) => [injector.get(FormlyJsonschema).toFieldConfig(PROFILE_SCHEMA)],
    },
  ],
};
