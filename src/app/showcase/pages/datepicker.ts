import { ShowcasePage, logEvent } from '../example';
import { row } from '../layout';

export const DATEPICKER_PAGE: ShowcasePage = {
  path: 'datepicker',
  title: 'DatePicker',
  group: 'Date & Color',
  docUrl: 'https://v21.primeng.org/datepicker',
  examples: [
    {
      title: 'Basic',
      description: 'Icon button, custom format and button bar.',
      fields: () => [
        {
          key: 'date',
          type: 'datepicker',
          props: {
            label: 'Date',
            placeholder: 'dd/mm/yyyy',
            dateFormat: 'dd/mm/yy',
            showIcon: true,
            showButtonBar: true,
            fluid: true,
            onSelect: logEvent('onSelect'),
            onTodayClick: logEvent('onTodayClick'),
            onClearClick: logEvent('onClearClick'),
          },
        },
      ],
    },
    {
      title: 'Date and time',
      fields: () =>
        row([
          { key: 'datetime12', type: 'datepicker', props: { label: '12h', showTime: true, fluid: true } },
          { key: 'datetime24', type: 'datepicker', props: { label: '24h with seconds', showTime: true, hourFormat: '24', showSeconds: true, fluid: true } },
        ]),
    },
    {
      title: 'Time only with steps',
      fields: () => [
        {
          key: 'time',
          type: 'datepicker',
          props: { label: 'Time (15 min steps)', timeOnly: true, hourFormat: '24', stepMinute: 15, iconDisplay: 'input', showIcon: true, icon: 'pi pi-clock', fluid: true },
        },
      ],
    },
    {
      title: 'Range',
      description: 'Custom separator, clear icon, week numbers and Monday as first day.',
      fields: () => [
        {
          key: 'range',
          type: 'datepicker',
          props: {
            label: 'Range',
            selectionMode: 'range',
            rangeSeparator: '→',
            showClear: true,
            showWeek: true,
            firstDayOfWeek: 1,
            readonlyInput: true,
            fluid: true,
            onClear: logEvent('onClear'),
          },
        },
      ],
    },
    {
      title: 'Multiple',
      description: 'Up to 3 dates.',
      fields: () => [
        { key: 'dates', type: 'datepicker', props: { label: 'Dates', selectionMode: 'multiple', maxDateCount: 3, multipleSeparator: ' | ', fluid: true } },
      ],
    },
    {
      title: 'Month and year pickers',
      fields: () =>
        row([
          { key: 'month', type: 'datepicker', props: { label: 'Month', view: 'month', dateFormat: 'mm/yy', fluid: true } },
          { key: 'year', type: 'datepicker', props: { label: 'Year', view: 'year', dateFormat: 'yy', fluid: true } },
        ]),
    },
    {
      title: 'Inline with two months',
      wide: true,
      fields: () => [
        {
          key: 'date',
          type: 'datepicker',
          props: {
            label: 'Date',
            inline: true,
            numberOfMonths: 2,
            showOtherMonths: true,
            selectOtherMonths: true,
            onMonthChange: logEvent('onMonthChange'),
            onYearChange: logEvent('onYearChange'),
          },
        },
      ],
    },
    {
      title: 'Variant, size and validation',
      fields: () =>
        row(
          [
            { key: 'small', type: 'datepicker', props: { label: 'Small', size: 'small', fluid: true } },
            { key: 'filled', type: 'datepicker', props: { label: 'Filled', variant: 'filled', fluid: true } },
            { key: 'required', type: 'datepicker', props: { label: 'Required', required: true, fluid: true } },
          ],
          3,
        ),
    },
  ],
};
