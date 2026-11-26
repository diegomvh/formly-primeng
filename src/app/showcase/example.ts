import { Injector } from '@angular/core';
import { FormlyFieldConfig } from '@ngx-formly/core';

/**
 * A single example rendered as a card: its own form, fields and model.
 * `fields` and `model` are factories so every visit to the page gets fresh
 * instances (formly mutates field configs and models in place).
 */
export interface ShowcaseExample {
  title: string;
  description?: string;
  /** Spans the full width of the page grid. */
  wide?: boolean;
  fields: (injector: Injector) => FormlyFieldConfig[];
  model?: () => Record<string, any>;
}

export type ShowcaseGroup =
  | 'Inputs'
  | 'Selection'
  | 'Date & Color'
  | 'Range & Value'
  | 'Wrappers & Layout'
  | 'Advanced';

export interface ShowcasePage {
  path: string;
  title: string;
  group: ShowcaseGroup;
  /** PrimeNG v21 documentation url. */
  docUrl?: string;
  description?: string;
  examples: ShowcaseExample[];
}

/** Logs a field event to the console, prefixed with the field key and event name. */
export function logEvent(name: string) {
  return (field: FormlyFieldConfig, event?: unknown) =>
    console.log(`[${String(field.key ?? field.type)}] ${name}`, event);
}
