import { Component, signal, ChangeDetectionStrategy, effect } from '@angular/core';



@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('iot-dashboard');

  sensonName = signal<string>('');
  sensorType = signal('');

  constructor () {
    effect(() => {
      console.log(this.sensorType())
    })
  }


}
