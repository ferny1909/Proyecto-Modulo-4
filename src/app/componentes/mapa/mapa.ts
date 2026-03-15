import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as MapboxGl from 'ngx-mapbox-gl';

@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [CommonModule, MapboxGl.MapComponent, MapboxGl.MarkerComponent, MapboxGl.PopupComponent],
  template: `
    <div style="margin-top: 30px; border: 2px solid #6F788A; border-radius: 15px; overflow: hidden;">
      <h2 style="text-align: center; padding: 10px; margin: 0; background: #f4f4f4;">Requisito 2: Mapa y Marker</h2>
      
      <mgl-map
        [style]="estiloConfigurado"
        [zoom]="[2]"
        [center]="[-86.2419, 14.4674]"
        style="width: 100%; height: 450px; display: block;">
        
        <mgl-marker [lngLat]="[-86.2419, 14.4674]" (click)="alternarPopover()">
          <div style="font-size: 35px; cursor: pointer;">📍</div>
        </mgl-marker>

        <mgl-popup *ngIf="popoverVisible" [lngLat]="[-86.2419, 14.4674]">
          <div style="padding: 10px; font-family: sans-serif; text-align: center;">
            <strong style="color: #E94E77;">Honduras</strong><br>
            ¡Mensaje del Popover activo!
          </div>
        </mgl-popup>

      </mgl-map>
    </div>
  `
})
export class MapaComponent {
  popoverVisible = false;

  alternarPopover() {
    this.popoverVisible = !this.popoverVisible;
  }

  estiloConfigurado = {
    version: 8,
    sources: {
      world: {
        type: 'geojson',
        data: 'https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json'
      }
    },
    layers: [{
      id: 'countries',
      type: 'fill',
      source: 'world',
      layout: {},
      paint: {
        'fill-color': '#6F788A',
        'fill-outline-color': '#FFFFFF'
      }
    }]
  };
}