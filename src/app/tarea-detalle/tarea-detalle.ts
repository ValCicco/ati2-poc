import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarea-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarea-detalle.html',
  styleUrls: ['./tarea-detalle.css']
})
export class TareaDetalleComponent {

  tarea = {
    titulo: 'Tarea de Matemáticas',
    descripcion: 'Resolver ejercicios del capítulo 5',
    fechaLimite: '2025-02-10',
    completada: false
  };

  marcarComoCompletada() { this.tarea.completada = true; }
  editarTarea() { alert('Función de edición (POC)'); }

  recordarPorWhatsApp() {
    const texto = `Recordatorio: La tarea "${this.tarea.titulo}" vence el ${this.tarea.fechaLimite}.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank');
  }

  enviarCorreo() {
    const mailto = `mailto:estudiante@correo.com?subject=Recordatorio&body=Tu tarea ${this.tarea.titulo} vence el ${this.tarea.fechaLimite}.`;
    window.open(mailto, '_self');
  }
}
