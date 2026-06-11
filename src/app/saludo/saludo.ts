import { Component, Input } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { UppercaseNombrePipe } from '../uppercase-nombre-pipe';
@Component({
  selector: 'app-saludo',
  imports: [NgIf, NgClass, UppercaseNombrePipe],
  templateUrl: './saludo.html',
  styleUrl: './saludo.css',
})
export class Saludo {
  nombre = 'Tomas';
  colorSaludo = '';
  @Input() mostrarSaludo = true;
}
