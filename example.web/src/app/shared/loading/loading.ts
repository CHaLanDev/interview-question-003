import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NzSpinModule } from 'ng-zorro-antd/spin';

import { LoadingService } from '@shared/loading';

@Component({
  selector: 'app-loading',
  imports: [NzSpinModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loadingService.isLoading()) {
      <div class="loading-overlay" role="status" aria-label="Loading">
        <nz-spin nzSimple nzSize="large" />
      </div>
    }
  `,
  styles: `
    .loading-overlay {
      position: fixed;
      inset: 0;
      background-color: rgba(255, 255, 255, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    }
  `,
})
export class LoadingComponent {
  protected readonly loadingService = inject(LoadingService);
}
