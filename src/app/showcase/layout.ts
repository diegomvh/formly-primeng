import { FormlyFieldConfig } from '@ngx-formly/core';

/** Lays out fields in a responsive grid row. */
export function row(fields: FormlyFieldConfig[], cols = 2): FormlyFieldConfig[] {
  return [{ fieldGroupClassName: `grid grid-cols-1 md:grid-cols-${cols} gap-4`, fieldGroup: fields }];
}
