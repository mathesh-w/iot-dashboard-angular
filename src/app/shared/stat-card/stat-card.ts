import { Component, input } from '@angular/core';

export type StatAccent = 'purple' | 'pink' | 'cyan' | 'green';

@Component({
  imports: [],
  selector: 'app-stat-card',
  styleUrl: './stat-card.scss',
  templateUrl: './stat-card.html',
})
export class StatCard {

  title = input.required<string>();
  value = input.required<string | number>();
  description = input('');
  icon = input('activity');
  accent = input<StatAccent>('purple');
  loading = input(false);
}
