/// <reference types="cypress" />

describe('Pruebas E2E - Proyecto Fernando', () => {describe('Pruebas E2E - Proyecto Fernando', () => {
  beforeEach(() => {
    // Asegúrate de que tu proyecto esté corriendo con 'ng serve'
    cy.visit('http://localhost:4200'); 
  });

  it('Requisito 2: Debe mostrar el Popover en el mapa', () => {
    cy.get('mgl-marker').click({ force: true });
    cy.contains('Honduras').should('be.visible');
    cy.contains('¡Mensaje del Popover activo!').should('be.visible');
  });

  it('Requisito 3: Debe activar la animación', () => {
    cy.get('button').contains('Alternar Animación').click();
    cy.contains('¡Propiedad Cambiada!');
  });

  it('Requisito 7: Debe actualizar Redux reactivamente', () => {
    cy.get('button').contains('Probar Tracking Mapa').click();
    cy.get('span').contains('1').should('be.visible');
  });
})}); 