import { Component, computed, input, output } from '@angular/core';
import {  LucideArrowRight, LucidePlus, LucideSave,  LucideSearch, LucideTrash } from '@lucide/angular';
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type IconPosition = 'left' | 'right';
export type ButtonType = 'button' | 'submit' | 'reset';
 
@Component({
  imports: [LucideArrowRight, LucidePlus, LucideSave,  LucideSearch, LucideTrash ],
  selector: 'app-button',
  styleUrl: './button.scss',
  templateUrl: './button.html',
})
export class Button {

  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  type = input<ButtonType>('button');
  disabled = input(false);
  loading = input(false);

  icon = input<string | null>(null);
  iconPosition = input<IconPosition>('left');

  clicked = output<MouseEvent>();

  buttonClasses = computed(() => {
    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-primary text-white hover:bg-primary-hover',
      secondary: 'bg-surface-muted text-text hover:bg-border',
      outline: 'border border-border bg-transparent text-text hover:bg-surface-muted',
      danger: 'bg-danger text-white hover:bg-red-700',
    };

    const sizes: Record<ButtonSize, string> = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return `${variants[this.variant()]} ${sizes[this.size()]}`
  })

  onClick(event: MouseEvent): void {
    if (this.disabled() || this.loading()) {
      return;
    }

    this.clicked.emit(event);
  }
 
}
