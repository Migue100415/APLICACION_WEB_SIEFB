import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { PersonaService } from '../../core/services/persona.service';
import { PartidoService } from '../../core/services/partido.service';
import { JugadorPartidoService } from '../../core/services/jugador-partido.service';

import { Persona } from '../../shared/models/persona.model';
import { Partido } from '../../shared/models/partido.model';
import { JugadorPartido } from '../../shared/models/jugador-partido.model';

@Component({
  selector: 'app-jugador-partidos',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './jugador-partidos.html',
  styleUrl: './jugador-partidos.css'
})
export class JugadorPartidosComponent implements OnInit {

  private fb = inject(FormBuilder);

  private personaService = inject(PersonaService);
  private partidoService = inject(PartidoService);
  private jugadorPartidoService = inject(JugadorPartidoService);

  jugadores: Persona[] = [];
  partidos: Partido[] = [];
  registros: JugadorPartido[] = [];

  registroEditandoId: string | null = null;

  registroForm = this.fb.group({
    jugador_id: ['', Validators.required],
    partido_id: ['', Validators.required],
    goles: [0],
    asistencias: [0],
    amarillas: [0],
    rojas: [0],
    asistencia: [true, Validators.required]
  });

  ngOnInit(): void {

    this.cargarJugadores();
    this.cargarPartidos();
    this.cargarRegistros();

  }

  cargarJugadores(): void {

    this.personaService.obtenerPersonas().subscribe({

      next: (data) => {

        this.jugadores = data.filter(
          persona => persona.tipo === 'JUGADOR'
        );

      },

      error: console.error

    });

  }

  cargarPartidos(): void {

    this.partidoService.obtenerPartidos().subscribe({

      next: (data) => this.partidos = data,

      error: console.error

    });

  }

  cargarRegistros(): void {

    this.jugadorPartidoService.obtenerRegistros().subscribe({

      next: (data) => this.registros = data,

      error: console.error

    });

  }

  guardarRegistro(): void {

    if (this.registroForm.invalid) {

      this.registroForm.markAllAsTouched();

      return;

    }

    const registro =
      this.registroForm.getRawValue() as JugadorPartido;

    if (this.registroEditandoId) {

      this.jugadorPartidoService
        .actualizarRegistro(this.registroEditandoId, registro)
        .subscribe({

          next: () => {

            alert('Registro actualizado correctamente');

            this.cancelarEdicion();

            this.cargarRegistros();

          },

          error: console.error

        });

    } else {

      this.jugadorPartidoService
        .crearRegistro(registro)
        .subscribe({

          next: () => {

            alert('Registro creado correctamente');

            this.limpiarFormulario();

            this.cargarRegistros();

          },

          error: (error) => {

            alert(error.error.mensaje);

          }

        });

    }

  }

  editarRegistro(registro: JugadorPartido): void {

    this.registroEditandoId = registro._id!;

    this.registroForm.patchValue({

      jugador_id:
        typeof registro.jugador_id === 'string'
          ? registro.jugador_id
          : registro.jugador_id._id,

      partido_id:
        typeof registro.partido_id === 'string'
          ? registro.partido_id
          : registro.partido_id._id,

      goles: registro.goles,
      asistencias: registro.asistencias,
      amarillas: registro.amarillas,
      rojas: registro.rojas,
      asistencia: registro.asistencia

    });

  }

  eliminarRegistro(id: string): void {

    if (!confirm('¿Eliminar registro?')) {
      return;
    }

    this.jugadorPartidoService.eliminarRegistro(id).subscribe({

      next: () => this.cargarRegistros(),

      error: console.error

    });

  }

  cancelarEdicion(): void {

    this.registroEditandoId = null;

    this.limpiarFormulario();

  }

  limpiarFormulario(): void {

    this.registroForm.reset({
      goles: 0,
      asistencias: 0,
      amarillas: 0,
      rojas: 0,
      asistencia: true
    });

  }

}