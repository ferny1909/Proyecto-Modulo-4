import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideStore } from '@ngrx/store';
import { seguimientoReducer } from './estado/seguimiento.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(), // Para las animaciones del Req 3
    provideStore({ tracking: seguimientoReducer }) // Para Redux del Req 7
  ]
};