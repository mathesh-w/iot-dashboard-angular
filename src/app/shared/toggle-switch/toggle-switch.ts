import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-toggle-switch',
  styleUrl: './toggle-switch.scss',
  templateUrl: './toggle-switch.html',
})
export class ToggleSwitch {

  label = input.required<string>();
  checked = input(false);
  disabled = input(false);
  description = input('');

  checkedChange = output<boolean>();

  onToggle(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.checkedChange.emit(inputElement.checked);
  }
}
