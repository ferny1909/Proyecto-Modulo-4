import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-animacion',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="text-align: center; margin-top: 20px; border: 2px solid #6F788A; padding: 20px; border-radius: 15px;">
      <h2 style="color: #4A90E2;">Requisito 3: Animaciones</h2>
      
      <div [@agrandarCaja]="estadoPropiedad" class="caja-animada">
        {{ estadoPropiedad === 'inicial' ? 'Estado Base' : '¡Propiedad Cambiada!' }}
      </div>

      <button (click)="alternarAnimacion()" style="margin-top: 20px; padding: 10px 20px; cursor: pointer; border-radius: 5px; background-color: #4A90E2; color: white; border: none;">
        Alternar Animación
      </button>
    </div>
  `,
  styles: [`
    .caja-animada {
      width: 180px;
      height: 100px;
      line-height: 100px;
      background-color: #6F788A;
      color: white;
      margin: 20px auto;
      border-radius: 10px;
      font-weight: bold;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
  `],
  animations: [
    trigger('agrandarCaja', [
      state('inicial', style({
        transform: 'scale(1)',
        backgroundColor: '#6F788A'
      })),
      state('final', style({
        transform: 'scale(1.15)',
        backgroundColor: '#E94E77'
      })),
      transition('inicial <=> final', animate('400ms ease-in-out'))
    ])
  ]
})
export class AnimacionComponent {
  estadoPropiedad = 'inicial';

  alternarAnimacion() {
    this.estadoPropiedad = this.estadoPropiedad === 'inicial' ? 'final' : 'inicial';
  }
}