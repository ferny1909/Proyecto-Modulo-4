import { seguimientoReducer, inicializarEstado, registrarClick, EstadoSeguimiento } from './seguimiento.reducer';

describe('SeguimientoReducer', () => {
  
  it('debe retornar el estado inicial cuando la acción es desconocida', () => {
    const accion = { type: 'DESCONOCIDO' } as any;
    const resultado = seguimientoReducer(inicializarEstado, accion);
    expect(resultado).toBe(inicializarEstado);
  });

  it('debe incrementar el contador de un tag específico al recibir registrarClick', () => {
    const etiqueta = 'BOTON_MAPA';
    const accion = registrarClick({ etiqueta });
    const resultado: EstadoSeguimiento = seguimientoReducer(inicializarEstado, accion);

    expect(resultado[etiqueta]).toBe(1);
  });

  it('debe acumular los clics si se llama varias veces para el mismo tag', () => {
    const etiqueta = 'BOTON_ANIMACION';
    const accion = registrarClick({ etiqueta });
    
    let estadoActual: EstadoSeguimiento = seguimientoReducer(inicializarEstado, accion);
    estadoActual = seguimientoReducer(estadoActual, accion);

    expect(estadoActual[etiqueta]).toBe(2);
  });
});