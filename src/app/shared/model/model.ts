import { Component, HostListener, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-model',
  styleUrl: './model.scss',
  templateUrl: './model.html',
})
export class Model {

  open = input(false);
  title = input('Dialog');
  size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
  closeOnBackdrop = input(true);
  showCloseButton = input(true);

  closed = output<void>();

  get sizeClass(): string {
    const sizes = {
      sm: 'max-w-sm',
      md: 'max-w-lg',
      lg: 'max-w-2xl',
      xl: 'max-w-4xl',
    };

    return sizes[this.size()];
  }

  onClose(): void {
    if (!this.open()) return;

    this.closed.emit();
  }

  onBackdropClick(): void {
    if (this.closeOnBackdrop()) {
      this.onClose();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapekey(): void {
    this.onClose();
  }

}
