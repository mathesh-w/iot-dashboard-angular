import { Component, input, output } from '@angular/core';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search';

@Component({
  imports: [],
  selector: 'app-input',
  styleUrl: './input.scss',
  templateUrl: './input.html',
})
export class Input {

  label = input('');
  type = input<InputType>('text');
  placeholder = input('');
  value = input('');
  name = input('');
  required = input<boolean>(false);
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);
  error = input('');
  hint = input('');
  id = input('');

  valueChange = output<string>();

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
    // console.log(target.value);
  }
}
