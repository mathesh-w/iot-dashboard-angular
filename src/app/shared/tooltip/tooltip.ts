import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tooltip',
  styleUrl: './tooltip.scss',
  templateUrl: './tooltip.html',
})
export class Tooltip {
  
  text = input.required<string>();
  position = input<'top' | 'bottom' | 'left' | 'right'>('top');
}
