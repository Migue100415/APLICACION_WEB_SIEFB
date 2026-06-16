import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { PersonaService } from '../../core/services/persona.service';
import { RegistroContableService } from '../../core/services/registro-contable.service';

import { Persona } from '../../shared/models/persona.model';
import { RegistroContable } from '../../shared/models/registro-contable.model';

@Component({
  selector: 'app-registros-contables',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './registros-contables.html',
  styleUrl: './registros-contables.css'
})
export class RegistrosContablesComponent implements OnInit {

  private fb = inject(FormBuilder);

  private personaService = inject(PersonaService);

  private registroService = inject(RegistroContableService);

  registros: RegistroContable[] = [];

  administradores: Persona[] = [];

  registroEditandoId: string | null = null;

  registroForm = this.fb.group({
    fecha: ['', Validators.required],
    cantidad_pago: [0, Validators.required],
    comprobante: ['', Validators.required],
    tipo: ['ENTRADA', Validators.required],
    administrador_id: ['', Validators.required]
  });

  ngOnInit(): void {

    this.cargarAdministradores();

    this.cargarRegistros();

  }

  cargarAdministradores(): void {

    this.personaService.obtenerPersonas().subscribe({

      next: (data) => {

        this.administradores = data.filter(
          persona => persona.tipo === 'ADMINISTRADOR'
        );

      },

      error: (error) => console.error(error)

    });

  }

  cargarRegistros(): void {

    this.registroService.obtenerRegistros().subscribe({

      next: (data) => this.registros = data,

      error: (error) => console.error(error)

    });

  }

  guardarRegistro(): void {

    if (this.registroForm.invalid) {

      this.registroForm.markAllAsTouched();

      return;

    }

    const registro =
      this.registroForm.getRawValue() as RegistroContable;

    if (this.registroEditandoId) {

      this.registroService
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

          error: (error) => console.error(error)

        });

    } else {

      this.registroService
        .crearRegistro(registro)
        .subscribe({

          next: () => {

            alert('Registro creado correctamente');

            this.limpiarFormulario();

            this.cargarRegistros();

          },

          error: (error) => console.error(error)

        });

    }

  }

  editarRegistro(registro: RegistroContable): void {

    this.registroEditandoId = registro._id!;

    this.registroForm.patchValue({
      fecha: registro.fecha.substring(0, 10),
      cantidad_pago: registro.cantidad_pago,
      comprobante: registro.comprobante,
      tipo: registro.tipo,
      administrador_id:
        typeof registro.administrador_id === 'string'
          ? registro.administrador_id
          : registro.administrador_id._id
    });

  }

  cancelarEdicion(): void {

    this.registroEditandoId = null;

    this.limpiarFormulario();

  }

  eliminarRegistro(id: string): void {

    if (!confirm('¿Desea eliminar este registro?')) {
      return;
    }

    this.registroService.eliminarRegistro(id).subscribe({

      next: () => this.cargarRegistros(),

      error: (error) => console.error(error)

    });

  }

  limpiarFormulario(): void {

    this.registroForm.reset({
      tipo: 'ENTRADA',
      cantidad_pago: 0
    });

  }

}