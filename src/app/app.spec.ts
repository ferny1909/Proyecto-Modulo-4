import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; // Corregido: Importamos AppComponent en lugar de App
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideStore } from '@ngrx/store';
import { seguimientoReducer } from './estado/seguimiento.reducer';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideAnimations(),
        provideStore({ tracking: seguimientoReducer })
      ]
    }).compileComponents();
  });

  it('debe crear la aplicación', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`debe tener como título 'Proyecto Módulo 4 - Seguimiento de Actividad'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.titulo).toEqual('Proyecto Módulo 4 - Seguimiento de Actividad');
  });

  it('debe renderizar el título en el HTML', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Proyecto Módulo 4 - Seguimiento de Actividad');
  });
});