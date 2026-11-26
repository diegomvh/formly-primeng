import { AbstractControl, ValidationErrors, Validators } from "@angular/forms";
import { FormlyFieldConfig } from "@ngx-formly/core";

export function UrlValidator(
  control: AbstractControl<any, any>,
  field: FormlyFieldConfig
): ValidationErrors | null {
  return Validators.pattern('(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})[/\\w .-]*/?')(control) !== null ? { url: true } : null;
}

export function UrlValidatorMessage(err: any, field: FormlyFieldConfig) {
  return `Invalid URL address "${field.formControl?.value}"`;
}