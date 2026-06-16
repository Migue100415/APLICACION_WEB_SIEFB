import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { EntrenamientoService } from '../../core/services/entrenamiento.service';
import { Entrenamiento } from '../../shared/models/entrenamiento.model';

@Component({
  selector: 'app-entrenamientos',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './entrenamientos.html',
  styleUrl: './entrenamientos.css'
})
export class EntrenamientosComponent implements OnInit {

  private fb = inject(FormBuilder);
  private entrenamientoService = inject(EntrenamientoService);

  entrenamientos: Entrenamiento[] = [];

  entrenamientoEditandoId: string | null = null;

  entrenamientoForm = this.fb.group({
    fecha: ['', Validators.required],
    observaciones: ['']
  });

  ngOnInit(): void {
    this.cargarEntrenamientos();
  }

  cargarEntrenamientos(): void {

    this.entrenamientoService.obtenerEntrenamientos().subscribe({
      next: (data) => this.entrenamientos = data,
      error: (error) => console.error(error)
    });

  }

  guardarEntrenamiento(): void {

    if (this.entrenamientoForm.invalid) {
      this.entrenamientoForm.markAllAsTouched();
      return;
    }

    const entrenamiento =
      this.entrenamientoForm.getRawValue() as Entrenamiento;

    if (this.entrenamientoEditandoId) {

      this.entrenamientoService
        .actualizarEntrenamiento(
          this.entrenamientoEditandoId,
          entrenamiento
        )
        .subscribe({

          next: () => {

            alert('Entrenamiento actualizado correctamente');

            this.cancelarEdicion();

            this.cargarEntrenamientos();

          },

          error: (error) => console.error(error)

        });

    } else {

      this.entrenamientoService
        .crearEntrenamiento(entrenamiento)
        .subscribe({

          next: () => {

            alert('Entrenamiento registrado correctamente');

            this.limpiarFormulario();

            this.cargarEntrenamientos();

          },

          error: (error) => console.error(error)

        });

    }

  }

  editarEntrenamiento(
    entrenamiento: Entrenamiento
  ): void {

    this.entrenamientoEditandoId = entrenamiento._id!;

    this.entrenamientoForm.patchValue({
      fecha: entrenamiento.fecha?.substring(0, 10),
      observaciones: entrenamiento.observaciones
    });

  }

  cancelarEdicion(): void {

    this.entrenamientoEditandoId = null;

    this.limpiarFormulario();

  }

  eliminarEntrenamiento(id: string): void {

    if (!confirm('¿Desea eliminar este entrenamiento?')) {
      return;
    }

    this.entrenamientoService
      .eliminarEntrenamiento(id)
      .subscribe({

        next: () => this.cargarEntrenamientos(),

        error: (error) => console.error(error)

      });

  }

  limpiarFormulario(): void {
    this.entrenamientoForm.reset();
  }

}