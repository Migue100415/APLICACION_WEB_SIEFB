import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { PersonaService } from '../../core/services/persona.service';
import { EntrenamientoService } from '../../core/services/entrenamiento.service';
import { JugadorEntrenamientoService } from '../../core/services/jugador-entrenamiento.service';

import { Persona } from '../../shared/models/persona.model';
import { Entrenamiento } from '../../shared/models/entrenamiento.model';
import { JugadorEntrenamiento } from '../../shared/models/jugador-entrenamiento.model';

@Component({
  selector: 'app-jugador-entrenamientos',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './jugador-entrenamientos.html',
  styleUrl: './jugador-entrenamientos.css'
})
export class JugadorEntrenamientosComponent implements OnInit {

  private fb = inject(FormBuilder);

  private personaService = inject(PersonaService);
  private entrenamientoService = inject(EntrenamientoService);
  private jugadorEntrenamientoService = inject(JugadorEntrenamientoService);

  jugadores: Persona[] = [];
  entrenamientos: Entrenamiento[] = [];
  registros: JugadorEntrenamiento[] = [];

  registroEditandoId: string | null = null;

  registroForm = this.fb.group({
    jugador_id: ['', Validators.required],
    entrenamiento_id: ['', Validators.required],
    asistencia: [true, Validators.required]
  });

  ngOnInit(): void {

    this.cargarJugadores();
    this.cargarEntrenamientos();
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

  cargarEntrenamientos(): void {

    this.entrenamientoService.obtenerEntrenamientos().subscribe({

      next: (data) => this.entrenamientos = data,

      error: console.error

    });

  }

  cargarRegistros(): void {

    this.jugadorEntrenamientoService.obtenerRegistros().subscribe({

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
      this.registroForm.getRawValue() as JugadorEntrenamiento;

    if (this.registroEditandoId) {

      this.jugadorEntrenamientoService
        .actualizarRegistro(
          this.registroEditandoId,
          registro
        )
        .subscribe({

          next: () => {

            alert('Registro actualizado correctamente');

            this.cancelarEdicion();

            this.cargarRegistros();

          },

          error: console.error

        });

    } else {

      this.jugadorEntrenamientoService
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

  editarRegistro(registro: JugadorEntrenamiento): void {

    this.registroEditandoId = registro._id!;

    this.registroForm.patchValue({

      jugador_id:
        typeof registro.jugador_id === 'string'
          ? registro.jugador_id
          : registro.jugador_id._id,

      entrenamiento_id:
        typeof registro.entrenamiento_id === 'string'
          ? registro.entrenamiento_id
          : registro.entrenamiento_id._id,

      asistencia: registro.asistencia

    });

  }

  eliminarRegistro(id: string): void {

    if (!confirm('¿Eliminar registro?')) {
      return;
    }

    this.jugadorEntrenamientoService
      .eliminarRegistro(id)
      .subscribe({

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
      asistencia: true
    });

  }

}