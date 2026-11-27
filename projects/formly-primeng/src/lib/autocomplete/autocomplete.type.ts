import {
  Component,
  ChangeDetectionStrategy,
  Type,
} from '@angular/core';
import {
  AutoCompleteAddEvent,
  AutoCompleteCompleteEvent,
  AutoCompleteDropdownClickEvent,
  AutoCompleteLazyLoadEvent,
  AutoCompleteModule,
  AutoCompleteSelectEvent,
  AutoCompleteUnselectEvent,
} from 'primeng/autocomplete';
import { FieldType, FieldTypeConfig, FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyPrimengFieldProps } from '../field';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldEventProps,
  FormlyPrimengFieldOverlayProps,
} from '../field/field.props';
import { FormlyAsyncPipe } from '../pipes/formly-async.pipe';

export interface FormlyPrimengAutocompleteProps extends
  FormlyPrimengFieldProps,
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldOverlayProps,
  FormlyPrimengFieldEventProps<FormlyPrimengAutocompleteProps> {
  // Search
  /** Minimum number of characters to start a search. Defaults to 1. */
  minQueryLength?: number;
  /** Milliseconds to wait after the last keystroke before searching. Defaults to 300. */
  delay?: number;
  /** Searches when the input gets focus. */
  completeOnFocus?: boolean;
  /** Highlights the first suggestion. */
  autoHighlight?: boolean;
  // Dropdown
  dropdown?: boolean;
  /** Query sent when the dropdown button is clicked: 'blank' (empty) or 'current' (input text). Defaults to 'blank'. */
  dropdownMode?: 'blank' | 'current';
  // Value
  forceSelection?: boolean;
  showClear?: boolean;
  multiple?: boolean;
  /** In multiple mode, prevents adding the same value twice. Defaults to true. */
  unique?: boolean;
  /** Set to false in multiple mode to add typed text as items, like a tags input. Defaults to true. */
  typeahead?: boolean;
  /** With typeahead false, typing this character (or matching this RegExp) adds the item, e.g. ','. */
  separator?: string | RegExp;
  /** With typeahead false, adds the typed text on blur. */
  addOnBlur?: boolean;
  /** With typeahead false, adds the typed text on Tab. */
  addOnTab?: boolean;
  // Options
  optionLabel?: string;
  optionValue?: string;
  optionDisabled?: string;
  /** Suggestions are groups of items. */
  group?: boolean;
  optionGroupLabel?: string;
  /** Defaults to 'items'. */
  optionGroupChildren?: string;
  /** Property used to compare object values instead of by reference. */
  dataKey?: string;
  // Panel
  showEmptyMessage?: boolean;
  emptyMessage?: string;
  /** Max height of the suggestions list. Defaults to '200px'. */
  scrollHeight?: string;
  virtualScroll?: boolean;
  virtualScrollItemSize?: number;
  /** With virtualScroll, onLazyLoad asks for each visible range of suggestions. */
  lazy?: boolean;
  // Appearance
  size?: 'small' | 'large';
  variant?: 'filled' | 'outlined';
  autofocus?: boolean;
  // Events
  completeMethod?: (field: FieldTypeConfig<FormlyPrimengAutocompleteProps>, event: AutoCompleteCompleteEvent) => void;
  onClear?: (field: FormlyFieldConfig<FormlyPrimengAutocompleteProps>, event?: Event) => void;
  onSelect?: (field: FormlyFieldConfig<FormlyPrimengAutocompleteProps>, event: AutoCompleteSelectEvent) => void;
  onUnselect?: (field: FormlyFieldConfig<FormlyPrimengAutocompleteProps>, event: AutoCompleteUnselectEvent) => void;
  /** Typed text added as an item (typeahead false). */
  onAdd?: (field: FormlyFieldConfig<FormlyPrimengAutocompleteProps>, event: AutoCompleteAddEvent) => void;
  onDropdownClick?: (field: FormlyFieldConfig<FormlyPrimengAutocompleteProps>, event: AutoCompleteDropdownClickEvent) => void;
  onLazyLoad?: (field: FormlyFieldConfig<FormlyPrimengAutocompleteProps>, event: AutoCompleteLazyLoadEvent) => void;
}

export interface FormlyPrimengAutocompleteConfig extends FieldTypeConfig<FormlyPrimengAutocompleteProps> {
  type: 'autocomplete' | Type<FormlyPrimengAutocomplete>;
}

@Component({
  selector: 'formly-primeng-autoComplete',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, AutoCompleteModule, FormlyAsyncPipe],
  template: `
    <p-autocomplete
      [inputId]="id"
      [dt]="props.dt"
      [unstyled]="props.unstyled"
      [pt]="props.pt"
      [ptOptions]="props.ptOptions"
      [required]="props.required ?? false"
      [invalid]="props.invalid ?? false"
      [disabled]="props.disabled ?? false"
      [name]="props.name"
      [fluid]="props.fluid"

      [readonly]="props.readonly ?? false"
      [size]="props.size"
      [variant]="props.variant"

      [placeholder]="props.placeholder"
      [suggestions]="(props.options | formlyAsync: field | async) ?? []"
      [minQueryLength]="props.minQueryLength"
      [delay]="props.delay ?? 300"
      [completeOnFocus]="props.completeOnFocus ?? false"
      [autoHighlight]="props.autoHighlight ?? false"
      [dropdown]="props.dropdown"
      [dropdownMode]="props.dropdownMode ?? 'blank'"

      [forceSelection]="props.forceSelection"
      [showClear]="props.showClear"
      [multiple]="props.multiple"
      [unique]="props.unique ?? true"
      [typeahead]="props.typeahead ?? true"
      [separator]="props.separator"
      [addOnBlur]="props.addOnBlur ?? false"
      [addOnTab]="props.addOnTab ?? false"

      [optionLabel]="props.optionLabel"
      [optionValue]="props.optionValue"
      [optionDisabled]="props.optionDisabled"
      [group]="props.group ?? false"
      [optionGroupLabel]="props.optionGroupLabel ?? 'label'"
      [optionGroupChildren]="props.optionGroupChildren ?? 'items'"
      [dataKey]="props.dataKey"

      [appendTo]="props.appendTo"
      [showEmptyMessage]="props.showEmptyMessage"
      [emptyMessage]="props.emptyMessage"
      [scrollHeight]="props.scrollHeight ?? '200px'"
      [virtualScroll]="props.virtualScroll ?? false"
      [virtualScrollItemSize]="props.virtualScrollItemSize"
      [lazy]="props.lazy ?? false"

      [tabindex]="props.tabindex"
      [autofocus]="props.autofocus"
      [ariaLabel]="props.ariaLabel"
      [ariaLabelledBy]="props.ariaLabelledBy"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (completeMethod)="props.completeMethod && props.completeMethod(field, $event)"

      (onFocus)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (onBlur)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
      (onKeyUp)="props.keyup && props.keyup(field, $event) || props.onKeyUp && props.onKeyUp(field, $event)"
      (onSelect)="props.onSelect && props.onSelect(field, $event)"
      (onUnselect)="props.onUnselect && props.onUnselect(field, $event)"
      (onAdd)="props.onAdd && props.onAdd(field, $event)"
      (onDropdownClick)="props.onDropdownClick && props.onDropdownClick(field, $event)"
      (onClear)="props.onClear && props.onClear(field, $event)"
      (onShow)="props.onShow && props.onShow(field, $event)"
      (onHide)="props.onHide && props.onHide(field, $event)"
      (onLazyLoad)="props.onLazyLoad && props.onLazyLoad(field, $event)"
    >
    </p-autocomplete>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyPrimengAutocomplete extends FieldType<FormlyPrimengAutocompleteConfig> {
  override defaultOptions?: Partial<FormlyPrimengAutocompleteConfig> = {
    props: {
      options: [],
      showClear: false,
      showEmptyMessage: false,
      multiple: false,
      dropdown: false,
      forceSelection: false,
      autofocus: false,
    },
  };
}

