import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-despedida',
  imports: [],
  templateUrl: './despedida.html',
  styleUrl: './despedida.css',
})
export class Despedida {
  nombre = '';

  constructor(private route: ActivatedRoute) {
    this.nombre = this.route.snapshot.paramMap.get('nombre') || '';
  }
}
