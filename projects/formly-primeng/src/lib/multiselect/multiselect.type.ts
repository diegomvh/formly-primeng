import { Component, ChangeDetectionStrategy, Type } from '@angular/core';
import { FieldType, FieldTypeConfig, FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyPrimengFieldProps } from '../field';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import {
  MultiSelectBlurEvent,
  MultiSelectChangeEvent,
  MultiSelectFilterEvent,
  MultiSelectFocusEvent,
  MultiSelectModule,
  MultiSelectRemoveEvent,
} from 'primeng/multiselect';
import {
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldEventProps,
  FormlyPrimengFieldOverlayProps,
} from '../field/field.props';
import { FormlyAsyncPipe } from '../pipes/formly-async.pipe';

type MultiselectEvent<E> = (field: FormlyFieldConfig<FormlyPrimengMultiselectProps>, event: E) => void;

export interface FormlyPrimengMultiselectProps extends
  FormlyPrimengFieldProps,
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldOverlayProps,
  FormlyPrimengFieldEventProps<FormlyPrimengMultiselectProps> {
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
  // Selected value display
  /** Defaults to 'comma'. With 'chip', each item can be removed from the input. */
  display?: 'comma' | 'chip';
  /** Above this number of items, selectedItemsLabel is shown instead. Defaults to 3. */
  maxSelectedLabels?: number;
  /** E.g. '{0} cities selected'. Defaults to the PrimeNG locale. */
  selectedItemsLabel?: string;
  /** Max number of items that can be selected. */
  selectionLimit?: number;
  /** Defaults to true when the field isn't required. */
  showClear?: boolean;
  // Header
  /** Defaults to true. */
  showHeader?: boolean;
  /** "Select all" checkbox in the header. Defaults to true. Selecting all is reported through onChange. */
  showToggleAll?: boolean;
  // Filter
  filter?: boolean;
  /** Field(s) of the option to search, comma separated. Defaults to optionLabel. */
  filterBy?: string;
  filterPlaceHolder?: string;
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
  // Appearance
  size?: 'small' | 'large';
  variant?: 'filled' | 'outlined';
  autofocus?: boolean;
  // Events
  onChange?: MultiselectEvent<MultiSelectChangeEvent>;
  onFocus?: MultiselectEvent<MultiSelectFocusEvent>;
  onBlur?: MultiselectEvent<MultiSelectBlurEvent>;
  onClick?: MultiselectEvent<Event>;
  onPanelShow?: MultiselectEvent<any>;
  onPanelHide?: MultiselectEvent<any>;
  onFilter?: MultiselectEvent<MultiSelectFilterEvent>;
  onClear?: MultiselectEvent<void>;
  onRemove?: MultiselectEvent<MultiSelectRemoveEvent>;
}

export interface FormlyPrimengMultiselectConfig extends FieldTypeConfig<FormlyPrimengMultiselectProps> {
  type: 'multiselect' | Type<FormlyPrimengMultiselect>;
}

@Component({
  selector: 'formly-primeng-multiselect',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, FormlyAsyncPipe, MultiSelectModule],
  template: `
    <p-multiselect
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

      [display]="props.display ?? 'comma'"
      [maxSelectedLabels]="props.maxSelectedLabels ?? 3"
      [selectedItemsLabel]="props.selectedItemsLabel"
      [selectionLimit]="props.selectionLimit"
      [showClear]="props.showClear ?? !props.required"
      [showHeader]="props.showHeader ?? true"
      [showToggleAll]="props.showToggleAll ?? true"

      [filter]="props.filter ?? false"
      [filterBy]="props.filterBy"
      [filterPlaceHolder]="props.filterPlaceHolder"
      [filterMatchMode]="props.filterMatchMode ?? 'contains'"
      [resetFilterOnHide]="props.resetFilterOnHide ?? false"
      [emptyFilterMessage]="props.emptyFilterMessage ?? ''"

      [appendTo]="props.appendTo"
      [scrollHeight]="props.scrollHeight ?? '200px'"
      [emptyMessage]="props.emptyMessage ?? ''"
      [loading]="props.loading ?? false"
      [virtualScroll]="props.virtualScroll"
      [virtualScrollItemSize]="props.virtualScrollItemSize"

      [tabindex]="props.tabindex ?? 0"
      [autofocus]="props.autofocus"
      [ariaLabel]="props.ariaLabel"
      [ariaLabelledBy]="props.ariaLabelledBy"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (onChange)="props.change && props.change(field, $event) || props.onChange && props.onChange(field, $event)"
      (onFocus)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (onBlur)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
      (onClick)="props.click && props.click(field, $event) || props.onClick && props.onClick(field, $event)"
      (onPanelShow)="props.onPanelShow && props.onPanelShow(field, $event)"
      (onPanelHide)="props.onPanelHide && props.onPanelHide(field, $event)"
      (onFilter)="props.onFilter && props.onFilter(field, $event)"
      (onClear)="props.onClear && props.onClear(field)"
      (onRemove)="props.onRemove && props.onRemove(field, $event)"
    >
    </p-multiselect>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyPrimengMultiselect extends FieldType<FormlyPrimengMultiselectConfig> {
  override defaultOptions?: Partial<FormlyPrimengMultiselectConfig> = {
    props: {
    },
  };
}
