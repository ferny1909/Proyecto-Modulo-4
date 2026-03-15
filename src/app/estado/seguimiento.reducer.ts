import { createReducer, on, createAction, props } from '@ngrx/store';

// REQUISITO 8: Definición de interfaz para tipos de datos puros
export interface EstadoSeguimiento {
  [key: string]: number; // Esto permite usar etiquetas dinámicas
}

export const inicializarEstado: EstadoSeguimiento = {};

export const registrarClick = createAction(
  '[Seguimiento] Registrar Click',
  props<{ etiqueta: string }>()
);

export const seguimientoReducer = createReducer(
  inicializarEstado,
  on(registrarClick, (estado, { etiqueta }) => ({
    ...estado,
    [etiqueta]: (estado[etiqueta] || 0) + 1
  }))
);