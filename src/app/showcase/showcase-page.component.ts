import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ExampleComponent } from './example.component';
import { ShowcasePage } from './example';

@Component({
  selector: 'app-showcase-page',
  imports: [ExampleComponent],
  template: `
    <header class="mb-6">
      <h2 class="text-2xl font-bold m-0">{{ page().title }}</h2>
      @if (page().description) {
        <p class="text-surface-600 mt-2 mb-0">{{ page().description }}</p>
      }
      @if (page().docUrl) {
        <a class="text-sm text-primary inline-flex items-center gap-1 mt-2" [href]="page().docUrl" target="_blank" rel="noopener">
          <i class="pi pi-external-link text-xs"></i> Documentation
        </a>
      }
    </header>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      @for (example of page().examples; track example.title) {
        <app-example [example]="example" [class.xl:col-span-2]="example.wide" />
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShowcasePageComponent {
  page = input.required<ShowcasePage>();
}
