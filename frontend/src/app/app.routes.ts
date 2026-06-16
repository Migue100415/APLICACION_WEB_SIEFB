import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';

import { PersonasComponent } from './pages/personas/personas';
import { PartidosComponent } from './pages/partidos/partidos';
import { EntrenamientosComponent } from './pages/entrenamientos/entrenamientos';
import { RegistrosContablesComponent } from './pages/registros-contables/registros-contables';
import { JugadorPartidosComponent } from './pages/jugador-partidos/jugador-partidos';
import { JugadorEntrenamientosComponent } from './pages/jugador-entrenamientos/jugador-entrenamientos';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'personas',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: DashboardComponent
  },

  {
    path: 'personas',
    component: PersonasComponent
  },

  {
    path: 'partidos',
    component: PartidosComponent
  },

  {
    path: 'entrenamientos',
    component: EntrenamientosComponent
  },

  {
    path: 'registros-contables',
    component: RegistrosContablesComponent
  },

  {
    path: 'jugador-partido',
    component: JugadorPartidosComponent
  },

  {
    path: 'jugador-entrenamiento',
    component: JugadorEntrenamientosComponent
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];