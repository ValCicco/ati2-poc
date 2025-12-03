import { Component } from '@angular/core';
import { TareaDetalleComponent } from './tarea-detalle/tarea-detalle';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TareaDetalleComponent],
  template: `<app-tarea-detalle></app-tarea-detalle>`
})
export class AppComponent {}
