import { Component, ChangeDetectionStrategy, Type } from '@angular/core';
import { FieldType, FieldTypeConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyPrimengFieldProps } from '../field';
import {
  DatePickerModule,
  DatePickerMonthChangeEvent,
  DatePickerTypeView,
  DatePickerYearChangeEvent,
} from 'primeng/datepicker';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormlyPrimengFieldEventProps } from '../field/field.props';

interface FormlyPrimengDatePickerProps extends 
  FormlyPrimengFieldProps,
  FormlyPrimengFieldEventProps<FormlyPrimengDatePickerProps> {
  defaultDate: Date | null;
  dateFormat?: string;
  hourFormat: string;
  showTime: boolean;
  showIcon?: boolean;
  showButtonBar?: boolean;
  showOtherMonths?: boolean;
  selectOtherMonths?: boolean;
  selectionMode?: 'multiple' | 'single' | 'range';
  numberOfMonths: number;
  inline?: boolean;
  readonlyInput?: boolean;
  touchUI?: boolean;
  // View & calendar
  view?: DatePickerTypeView;
  firstDayOfWeek?: number;
  showWeek?: boolean;
  // Multiple / range selection
  maxDateCount?: number;
  multipleSeparator?: string;
  rangeSeparator?: string;
  // Time
  timeOnly?: boolean;
  showSeconds?: boolean;
  stepHour?: number;
  stepMinute?: number;
  stepSecond?: number;
  hideOnDateTimeSelect?: boolean;
  // Icon & clear
  icon?: string;
  iconDisplay?: 'input' | 'button';
  showClear?: boolean;
  showOnFocus?: boolean;
  // Appearance
  variant?: 'filled' | 'outlined';
  size?: 'small' | 'large';
  styleClass?: string;
  panelStyleClass?: string;
  // Events
  onSelect?: (field: FormlyPrimengDatepickerConfig, event: Date) => void;
  onClear?: (field: FormlyPrimengDatepickerConfig, event: any) => void;
  onInput?: (field: FormlyPrimengDatepickerConfig, event: any) => void;
  onClose?: (field: FormlyPrimengDatepickerConfig, event: HTMLElement) => void;
  onTodayClick?: (field: FormlyPrimengDatepickerConfig, event: Date) => void;
  onClearClick?: (field: FormlyPrimengDatepickerConfig, event: any) => void;
  onMonthChange?: (field: FormlyPrimengDatepickerConfig, event: DatePickerMonthChangeEvent) => void;
  onYearChange?: (field: FormlyPrimengDatepickerConfig, event: DatePickerYearChangeEvent) => void;
}

export interface FormlyPrimengDatepickerConfig extends FieldTypeConfig<FormlyPrimengDatePickerProps> {
  type: 'datepicker' | Type<FormlyPrimengDatePicker>;
}

@Component({
  selector: 'formly-primeng-datepicker',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, DatePickerModule],
  template: `
    <p-datepicker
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

      [defaultDate]="props.defaultDate"
      [dateFormat]="props.dateFormat"
      [hourFormat]="props.hourFormat"
      [showTime]="props.showTime"
      [showIcon]="props.showIcon"
      [showButtonBar]="props.showButtonBar"
      [showOtherMonths]="props.showOtherMonths"
      [selectOtherMonths]="props.selectOtherMonths"
      [selectionMode]="props.selectionMode || 'single'"
      [numberOfMonths]="props.numberOfMonths"
      [inline]="props.inline"
      [readonlyInput]="props.readonlyInput"
      [touchUI]="props.touchUI"
      [placeholder]="props.placeholder"

      [view]="props.view ?? 'date'"
      [firstDayOfWeek]="props.firstDayOfWeek ?? 0"
      [showWeek]="props.showWeek ?? false"

      [maxDateCount]="props.maxDateCount"
      [multipleSeparator]="props.multipleSeparator ?? ','"
      [rangeSeparator]="props.rangeSeparator ?? '-'"

      [timeOnly]="props.timeOnly"
      [showSeconds]="props.showSeconds ?? false"
      [stepHour]="props.stepHour ?? 1"
      [stepMinute]="props.stepMinute ?? 1"
      [stepSecond]="props.stepSecond ?? 1"
      [hideOnDateTimeSelect]="props.hideOnDateTimeSelect ?? true"

      [icon]="props.icon"
      [iconDisplay]="props.iconDisplay ?? 'button'"
      [showClear]="props.showClear ?? false"
      [showOnFocus]="props.showOnFocus ?? true"

      [variant]="props.variant"
      [size]="props.size"
      [styleClass]="props.styleClass"
      [panelStyleClass]="props.panelStyleClass"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (onFocus)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (onBlur)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
      (onShow)="props.onShow && props.onShow(field, $event)"
      (onClose)="props.onClose && props.onClose(field, $event)"
      (onSelect)="props.onSelect && props.onSelect(field, $event)"
      (onClear)="props.onClear && props.onClear(field, $event)"
      (onInput)="props.onInput && props.onInput(field, $event)"
      (onTodayClick)="props.onTodayClick && props.onTodayClick(field, $event)"
      (onClearClick)="props.onClearClick && props.onClearClick(field, $event)"
      (onMonthChange)="props.onMonthChange && props.onMonthChange(field, $event)"
      (onYearChange)="props.onYearChange && props.onYearChange(field, $event)"
    >
    </p-datepicker>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyPrimengDatePicker extends FieldType<FormlyPrimengDatepickerConfig> {
  override defaultOptions?: Partial<FormlyPrimengDatepickerConfig> = {
    props: {
      defaultDate: null,
      dateFormat: 'mm/dd/yy',
      hourFormat: '12',
      showTime: false,
      numberOfMonths: 1,
    },
  };
}
