import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';

export type ConfirmType = 'info' | 'warning' | 'danger' | 'success';

@Component({
  selector: 'app-confirm-dialog',
  imports: [FormsModule, NzModalModule, NzButtonModule, NzInputModule],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialogComponent {
  readonly visible = input(false);
  readonly title = input('Confirm');
  readonly code = input<string | null>(null);
  readonly message = input<string | null>(null);
  readonly type = input<ConfirmType>('warning');
  readonly confirmText = input('Confirm');
  readonly cancelText = input('Cancel');
  readonly cancelDanger = input(false);

  readonly promptLabel = input<string | null>(null);
  readonly promptRequired = input(false);
  readonly promptPlaceholder = input('');
  readonly promptMaxLength = input(500);

  readonly busy = input(false);
  readonly closeOnConfirm = input(true);

  readonly visibleChange = output<boolean>();
  readonly confirm = output<string | undefined>();
  readonly cancel = output<void>();

  readonly promptValue = signal('');
  readonly hasPrompt = computed(() => this.promptLabel() !== null);
  readonly isConfirmDisabled = computed(
    () => this.busy() || (this.hasPrompt() && this.promptRequired() && !this.promptValue().trim()),
  );

  constructor() {
    effect(() => {
      if (this.visible()) {
        this.promptValue.set('');
      }
    });
  }

  onConfirm(): void {
    if (this.isConfirmDisabled()) {
      return;
    }
    this.confirm.emit(this.hasPrompt() ? this.promptValue().trim() : undefined);
    if (this.closeOnConfirm()) {
      this.visibleChange.emit(false);
    }
  }

  onCancel(): void {
    if (this.busy()) {
      return;
    }
    this.cancel.emit();
    this.visibleChange.emit(false);
  }
}
