import { Routes } from '@angular/router';
import { Saludo } from './saludo/saludo';
import { Despedida } from './despedida/despedida';

export const routes: Routes = [
  { path: '', component: Saludo },
  { path: 'despedida/:nombre', component: Despedida}
];