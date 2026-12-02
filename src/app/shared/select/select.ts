import { Component, input, output } from '@angular/core';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

@Component({
  imports: [],
  selector: 'app-select',
  styleUrl: './select.scss',
  templateUrl: './select.html',
})
export class Select {

  label = input('');
  name = input('');
  id = input('');
  placeholder = input('Select an option');
  options = input<SelectOption[]>([]);
  value = input('');
  required = input(false);
  disabled = input(false);
  error = input('');
  hint = input('');

  valueChange = output<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.valueChange.emit(target.value);
  }
}
