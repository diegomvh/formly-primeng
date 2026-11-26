import { Component, ChangeDetectionStrategy, Type } from '@angular/core';
import { FormlyPrimengFieldProps } from '../field';
import { FieldType, FieldTypeConfig, FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RatingModule, RatingRateEvent } from 'primeng/rating';
import { FormlyPrimengFieldEventProps } from '../field/field.props';

export interface FormlyPrimengRatingProps extends 
  FormlyPrimengFieldProps, 
  FormlyPrimengFieldEventProps<FormlyPrimengRatingProps> { 
  stars?: number;
  // Icons
  iconOnClass?: string;
  iconOffClass?: string;
  iconOnStyle?: { [klass: string]: any };
  iconOffStyle?: { [klass: string]: any };
  // Events
  onRate?: (field: FormlyFieldConfig<FormlyPrimengRatingProps>, event: RatingRateEvent) => void;
}

export interface FormlyPrimengRatingConfig extends FieldTypeConfig<FormlyPrimengRatingProps> {
  type: 'rating' | Type<FormlyPrimengRating>;
}

@Component({
  selector: 'formly-primeng-rating',
  imports: [CommonModule, ReactiveFormsModule, FormlyModule, RatingModule],
  template: `
    <p-rating
      [dt]="props.dt"
      [unstyled]="props.unstyled"
      [pt]="props.pt"
      [ptOptions]="props.ptOptions"
      [required]="props.required ?? false"
      [invalid]="props.invalid ?? false"
      [disabled]="props.disabled ?? false"
      [name]="props.name"

      [stars]="props.stars ?? 5"
      [readonly]="props.readonly ?? false"
      [iconOnClass]="props.iconOnClass"
      [iconOffClass]="props.iconOffClass"
      [iconOnStyle]="props.iconOnStyle"
      [iconOffStyle]="props.iconOffStyle"

      [formControl]="formControl"
      [formlyAttributes]="field"

      (onRate)="props.onRate && props.onRate(field, $event)"
      (onFocus)="props.focus && props.focus(field, $event) || props.onFocus && props.onFocus(field, $event)"
      (onBlur)="props.blur && props.blur(field, $event) || props.onBlur && props.onBlur(field, $event)"
    >
    </p-rating>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormlyPrimengRating extends FieldType<FormlyPrimengRatingConfig> {
  override defaultOptions?: Partial<FormlyPrimengRatingConfig> = {
    props: {
    },
  };
}