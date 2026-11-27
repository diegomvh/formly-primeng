import { Component, ChangeDetectionStrategy, Type } from '@angular/core';
import { FieldType, FieldTypeConfig, FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyPrimengFieldProps } from '../field';
import { SelectChangeEvent, SelectFilterEvent, SelectLazyLoadEvent, SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import {
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldEventProps,
  FormlyPrimengFieldOverlayProps,
} from '../field/field.props';
import { FormlyAsyncPipe } from '../pipes/formly-async.pipe';

type SelectEvent<E> = (field: FormlyFieldConfig<FormlyPrimengSelectProps>, event: E) => void;

export interface FormlyPrimengSelectProps extends
  FormlyPrimengFieldProps,
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldOverlayProps,
  FormlyPrimengFieldEventProps<FormlyPrimengSelectProps> {
  // Options
  optionLabel?: string;
  optionValue?: string;
  optionDisabled?: string;
  /** Options are groups of items. */
  group?: boolean;
  optionGroupLabel?: string;
  /** Defaults to 'items'. */
  optionGroupChildren?: string;
  /** Property used to compare object values instead of by reference. */
  dataKey?: string;
  // Behavior
  /** Allows typing a custom value; the model stores the typed text. */
  editable?: boolean;
  /** Shows a check icon next to the selected option. */
  checkmark?: boolean;
  /** Defaults to true when the field isn't required. */
  showClear?: boolean;
  // Filter
  filter?: boolean;
  /** Field(s) of the option to search, comma separated. Defaults to optionLabel. */
  filterBy?: string;
  filterPlaceholder?: string;
  /** Defaults to 'contains'. */
  filterMatchMode?: 'contains' | 'startsWith' | 'endsWith' | 'equals' | 'notEquals' | 'in' | 'lt' | 'lte' | 'gt' | 'gte';
  resetFilterOnHide?: boolean;
  emptyFilterMessage?: string;
  // Panel
  /** Max height of the list. Defaults to '200px'. */
  scrollHeight?: string;
  emptyMessage?: string;
  // Loading and large lists
  loading?: boolean;
  virtualScroll?: boolean;
  virtualScrollItemSize?: number;
  /** With virtualScroll, onLazyLoad asks for each visible range of options. */
  lazy?: boolean;
  // Appearance
  size?: 'small' | 'large';
  variant?: 'filled' | 'outlined';
  autofocus?: boolean;
  // Events
  onChange?: SelectEvent<SelectChangeEvent>;
  onFilter?: SelectEvent<SelectFilterEvent>;
  onClear?: SelectEvent<Event>;
  onLazyLoad?: SelectEvent<SelectLazyLoadEvent>;
}

export interface FormlyPrimengSelectConfig extends FieldTypeConfig<FormlyPrimengSelectProps> {
  type: 'select' | Type<FormlyPrimengSelect>;
}

@Component({
  selector: 'formly-primeng-select',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, SelectModule, FormlyAsyncPipe],
  template: `
    <p-select
      [dt]="props.dt"
      [unstyled]="props.unstyled"
      [pt]="props.pt"
      [ptOptions]="props.ptOptions"
      [required]="props.required ?? false"
      [invalid]="props.invalid ?? false"
      [disabled]="props.disabled ?? false"
      [readonly]="props.readonly ?? false"
      [name]="props.name"
      [fluid]="props.fluid"
      [size]="props.size"
      [variant]="props.variant"

      [placeholder]="props.placeholder"
      [options]="(props.options | formlyAsync: field | async) ?? []"
      [optionLabel]="props.optionLabel"
      [optionValue]="props.optionValue"
      [optionDisabled]="props.optionDisabled"
      [group]="props.group ?? false"
      [optionGroupLabel]="props.optionGroupLabel ?? 'label'"
      [optionGroupChildren]="props.optionGroupChildren ?? 'items'"
      [dataKey]="props.dataKey"

      [editable]="props.editable ?? false"
      [checkmark]="props.checkmark ?? false"
      [showClear]="props.showClear ?? !props.required"

      [filter]="props.filter ?? false"
      [filterBy]="props.filterBy"
      [filterPlaceholder]="props.filterPlaceholder"
      [filterMatchMode]="props.filterMatchMode ?? 'contains'"
      [resetFilterOnHide]="props.resetFilterOnHide ?? false"
      [emptyFilterMessage]="props.emptyFilterMessage ?? ''"

      [appendTo]="props.appendTo"
      [scrollHeight]="props.scrollHeight ?? '200px'"
      [emptyMessage]="props.emptyMessage ?? ''"
      [loading]="props.loading ?? false"
      [virtualScroll]="props.virtualScroll ?? false"
      [virtualScrollItemSize]="props.virtualScrollItemSize"
      [lazy]="props.lazy ?? false"

      [tabindex]="props.tabindex ?? 0"
      [autofocus]="props.autofocus ?? false"
      [ariaLabel]="props.ariaLabel"
      [ariaLabelledBy]="props.ariaLabelledBy"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (onChange)="props.change && props.change(field, $event) || props.onChange && props.onChange(field, $event)"
      (onFilter)="props.onFilter && props.onFilter(field, $event)"
      (onFocus)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (onBlur)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
      (onClick)="props.click && props.click(field, $event) || props.onClick && props.onClick(field, $event)"
      (onShow)="props.onShow && props.onShow(field, $event)"
      (onHide)="props.onHide && props.onHide(field, $event)"
      (onClear)="props.onClear && props.onClear(field, $event)"
      (onLazyLoad)="props.onLazyLoad && props.onLazyLoad(field, $event)"
    >
    </p-select>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyPrimengSelect extends FieldType<FormlyPrimengSelectConfig> {
  override defaultOptions?: Partial<FormlyPrimengSelectConfig> = {
    props: {
    },
  };
}
