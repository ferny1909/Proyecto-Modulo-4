import { Directive, ElementRef, HostListener, Input, inject, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import * as acciones from '../estado/seguimiento.reducer';

@Directive({
  selector: '[appSeguimiento]',
  standalone: true
})
export class SeguimientoDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef); // Requisito 5
  private store = inject(Store);
  
  @Input('appSeguimiento') tag: string = ''; // Requisito 6

  ngOnInit() { console.log('Directiva iniciada en:', this.tag); } // Ciclo de vida

  @HostListener('click') // Requisito 5 (Suscripción al DOM)
  onClick() {
    console.log('Click detectado en tag:', this.tag);
    this.store.dispatch(acciones.registrarClick({ etiqueta: this.tag }));
  }

  ngOnDestroy() { console.log('Directiva destruida'); }
}