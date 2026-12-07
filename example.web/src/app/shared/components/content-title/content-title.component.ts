import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type BreadcrumbItem = string | { title: string; link?: string };

@Component({
  selector: 'app-content-title',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './content-title.component.html',
  styleUrls: ['./content-title.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContentTitleComponent {
  readonly title = input.required<string>();
  readonly breadcrumb = input<readonly BreadcrumbItem[]>([]);

  readonly breadcrumbItems = computed(() =>
    this.breadcrumb().map((item) => (typeof item === 'string' ? { title: item, link: undefined } : item))
  );
  readonly iconClass = input('fa-solid fa-file-signature');
  readonly status = input<string | null>(null);
  readonly statusFlag = input<number | null>(null);

  readonly statusTone = computed(() => {
    const status = this.status();
    if (status === 'Error' || status === 'Cancelled') {
      return 'danger';
    }
    const flag = this.statusFlag();
    if (flag === 5) {
      return 'danger';
    }
    if (flag !== null && flag >= 1 && flag <= 4) {
      return 'success';
    }
    return 'info';
  });
}
