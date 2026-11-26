import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, Injector, input, linkedSignal } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormlyModule } from '@ngx-formly/core';
import { ShowcaseExample } from './example';

@Component({
  selector: 'app-example',
  imports: [ReactiveFormsModule, FormlyModule, JsonPipe],
  template: `
    <section class="rounded-xl border border-surface-200 bg-surface-0 p-5 flex flex-col gap-4 shadow-sm">
      <header>
        <h3 class="text-lg font-semibold m-0">{{ example().title }}</h3>
        @if (example().description) {
          <p class="text-sm text-surface-500 mt-1 mb-0">{{ example().description }}</p>
        }
      </header>

      <form [formGroup]="form">
        <formly-form [form]="form" [fields]="fields()" [model]="model()" (modelChange)="value.set({ ...$event })" />
      </form>

      <div class="rounded-lg bg-surface-50 border border-surface-200 p-3">
        <div class="text-xs font-semibold uppercase text-surface-500 mb-1">Model</div>
        <pre class="text-xs m-0 whitespace-pre-wrap break-all">{{ value() | json }}</pre>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExampleComponent {
  private injector = inject(Injector);

  example = input.required<ShowcaseExample>();

  form = new FormGroup({});
  fields = computed(() => this.example().fields(this.injector));
  model = computed(() => this.example().model?.() ?? {});
  value = linkedSignal(() => ({ ...this.model() }));
}
