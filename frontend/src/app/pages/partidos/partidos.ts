import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { PartidoService } from '../../core/services/partido.service';
import { Partido } from '../../shared/models/partido.model';

@Component({
  selector: 'app-partidos',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './partidos.html',
  styleUrl: './partidos.css'
})
export class PartidosComponent implements OnInit {

  private fb = inject(FormBuilder);
  private partidoService = inject(PartidoService);

  partidos: Partido[] = [];

  partidoEditandoId: string | null = null;

  partidoForm = this.fb.group({
    fecha: ['', Validators.required],
    nombre_arbitro: ['', Validators.required],
    nombre_cancha: ['', Validators.required],
    equipo_rival: ['', Validators.required]
  });

  ngOnInit(): void {
    this.cargarPartidos();
  }

  cargarPartidos(): void {

    this.partidoService.obtenerPartidos().subscribe({
      next: (data) => this.partidos = data,
      error: (error) => console.error(error)
    });

  }

  guardarPartido(): void {

    if (this.partidoForm.invalid) {
      this.partidoForm.markAllAsTouched();
      return;
    }

    const partido = this.partidoForm.getRawValue() as Partido;

    if (this.partidoEditandoId) {

      this.partidoService
        .actualizarPartido(this.partidoEditandoId, partido)
        .subscribe({

          next: () => {

            alert('Partido actualizado correctamente');

            this.cancelarEdicion();

            this.cargarPartidos();

          },

          error: (error) => console.error(error)

        });

    } else {

      this.partidoService.crearPartido(partido).subscribe({

        next: () => {

          alert('Partido registrado correctamente');

          this.limpiarFormulario();

          this.cargarPartidos();

        },

        error: (error) => console.error(error)

      });

    }

  }

  editarPartido(partido: Partido): void {

    this.partidoEditandoId = partido._id!;

    this.partidoForm.patchValue({
      fecha: partido.fecha?.substring(0, 10),
      nombre_arbitro: partido.nombre_arbitro,
      nombre_cancha: partido.nombre_cancha,
      equipo_rival: partido.equipo_rival
    });

  }

  cancelarEdicion(): void {

    this.partidoEditandoId = null;

    this.limpiarFormulario();

  }

  eliminarPartido(id: string): void {

    if (!confirm('¿Desea eliminar este partido?')) {
      return;
    }

    this.partidoService.eliminarPartido(id).subscribe({

      next: () => this.cargarPartidos(),

      error: (error) => console.error(error)

    });

  }

  limpiarFormulario(): void {
    this.partidoForm.reset();
  }

}