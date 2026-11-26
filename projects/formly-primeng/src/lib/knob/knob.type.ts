import { Component, ChangeDetectionStrategy, Type } from '@angular/core';
import { FormlyPrimengFieldProps } from '../field';
import { FieldType, FieldTypeConfig, FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { KnobModule } from 'primeng/knob';
import { FormlyPrimengFieldAriaProps, FormlyPrimengFieldEventProps } from '../field/field.props';

export interface FormlyPrimengKnobProps extends 
  FormlyPrimengFieldProps,
  FormlyPrimengFieldAriaProps,
  FormlyPrimengFieldEventProps<FormlyPrimengKnobProps> {
  // Range: min, max and step come from FormlyFieldProps (defaults 0 / 100 / 1)
  // Display
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
  /** Template of the displayed value, e.g. '{value}%'. */
  valueTemplate?: string;
  // Colors (default to the theme tokens)
  valueColor?: string;
  rangeColor?: string;
  textColor?: string;
  styleClass?: string;
  // Events
  onChange?: (field: FormlyFieldConfig<FormlyPrimengKnobProps>, event: number) => void;
}

export interface FormlyPrimengKnobConfig extends FieldTypeConfig<FormlyPrimengKnobProps> {
  type: 'knob' | Type<FormlyPrimengKnob>;
}

@Component({
  selector: 'formly-primeng-knob',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, KnobModule],
  template: `
    <p-knob
      [dt]="props.dt"
      [unstyled]="props.unstyled"
      [pt]="props.pt"
      [ptOptions]="props.ptOptions"
      [required]="props.required ?? false"
      [invalid]="props.invalid ?? false"
      [disabled]="props.disabled ?? false"
      [name]="props.name"

      [min]="props.min ?? 0"
      [max]="props.max ?? 100"
      [step]="props.step ?? 1"
      [size]="props.size ?? 100"
      [strokeWidth]="props.strokeWidth ?? 14"
      [showValue]="props.showValue ?? true"
      [valueTemplate]="props.valueTemplate ?? '{value}'"
      [valueColor]="props.valueColor ?? 'var(--p-knob-value-background)'"
      [rangeColor]="props.rangeColor ?? 'var(--p-knob-range-background)'"
      [textColor]="props.textColor ?? 'var(--p-knob-text-color)'"
      [styleClass]="props.styleClass"
      [readonly]="props.readonly ?? false"
      [tabindex]="props.tabindex ?? 0"
      [ariaLabel]="props.ariaLabel"
      [ariaLabelledBy]="props.ariaLabelledBy"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (onChange)="props.change && props.change(field, $event) || props.onChange && props.onChange(field, $event)"
      (focusin)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (focusout)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
    >
    </p-knob>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyPrimengKnob extends FieldType<FormlyPrimengKnobConfig> {
  override defaultOptions?: Partial<FormlyPrimengKnobConfig> = {
    props: {
    },
  };
}