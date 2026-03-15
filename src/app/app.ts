import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MapaComponent } from './componentes/mapa/mapa';
import { AnimacionComponent } from './componentes/animacion/animacion';
import { SeguimientoDirective } from './directivas/seguimiento';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MapaComponent,
    AnimacionComponent,
    SeguimientoDirective
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  titulo = 'Proyecto Módulo 4 - Seguimiento de Actividad';
  
  // Observable para leer el estado de Redux de forma reactiva
  datosSeguimiento$: Observable<any>;

  constructor(private store: Store<{ tracking: any }>) {
    // Nos suscribimos al estado definido en app.config.ts
    this.datosSeguimiento$ = this.store.select('tracking');
  }
}