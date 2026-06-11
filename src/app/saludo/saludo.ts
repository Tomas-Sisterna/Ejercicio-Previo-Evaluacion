import { Component, Input } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { UppercaseNombrePipe } from '../uppercase-nombre-pipe';
import { Router } from '@angular/router';
@Component({
  selector: 'app-saludo',
  imports: [NgIf, NgClass, UppercaseNombrePipe],
  templateUrl: './saludo.html',
  styleUrl: './saludo.css',
})
export class Saludo {
  nombre = 'Tomas';
  colorSaludo = '';
  mostrarSaludo = true;

  constructor(private router: Router) {}

  irADespedida() {
    this.router.navigate(['/despedida', this.nombre]);
  }

  toggleSaludo() {
    this.mostrarSaludo = !this.mostrarSaludo;
  }
}