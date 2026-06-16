import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { PersonaService } from '../../core/services/persona.service';
import { Persona } from '../../shared/models/persona.model';

@Component({
  selector: 'app-personas',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './personas.html',
  styleUrl: './personas.css'
})
export class PersonasComponent implements OnInit {

  private fb = inject(FormBuilder);
  private personaService = inject(PersonaService);

  personas: Persona[] = [];
  personasFiltradas: Persona[] = [];

  personaEditandoId: string | null = null;

  filtroTipo = 'TODOS';

  personaForm = this.fb.group({
    documento: ['', Validators.required],
    nombre: ['', Validators.required],
    direccion: ['', Validators.required],
    telefono: ['', Validators.required],
    fecha_nacimiento: ['', Validators.required],
    tipo: ['JUGADOR', Validators.required],
    nombre_acudiente: [''],
    dia_inscripcion: [''],
    eps: ['']
  });

  ngOnInit(): void {
    this.cargarPersonas();
  }

  cargarPersonas(): void {

    this.personaService.obtenerPersonas().subscribe({
      next: (data) => {

        this.personas = data;
        this.aplicarFiltro();

      },
      error: (error) => console.error(error)
    });

  }

  guardarPersona(): void {

    if (this.personaForm.invalid) {
      this.personaForm.markAllAsTouched();
      return;
    }

    const persona = this.personaForm.getRawValue() as Persona;

    if (this.personaEditandoId) {

      this.personaService
        .actualizarPersona(this.personaEditandoId, persona)
        .subscribe({

          next: () => {

            alert('Persona actualizada correctamente');

            this.cancelarEdicion();

            this.cargarPersonas();

          },

          error: (error) => console.error(error)

        });

    } else {

      this.personaService.crearPersona(persona).subscribe({

        next: () => {

          alert('Persona registrada correctamente');

          this.limpiarFormulario();

          this.cargarPersonas();

        },

        error: (error) => console.error(error)

      });

    }

  }

  editarPersona(persona: Persona): void {

    this.personaEditandoId = persona._id!;

    this.personaForm.patchValue({
      documento: persona.documento,
      nombre: persona.nombre,
      direccion: persona.direccion,
      telefono: persona.telefono,
      fecha_nacimiento: persona.fecha_nacimiento?.substring(0, 10),
      tipo: persona.tipo,
      nombre_acudiente: persona.nombre_acudiente,
      dia_inscripcion: persona.dia_inscripcion?.substring(0, 10),
      eps: persona.eps
    });

  }

  cancelarEdicion(): void {

    this.personaEditandoId = null;

    this.limpiarFormulario();

  }

  eliminarPersona(id: string): void {

    if (!confirm('¿Desea eliminar esta persona?')) {
      return;
    }

    this.personaService.eliminarPersona(id).subscribe({

      next: () => this.cargarPersonas(),

      error: (error) => console.error(error)

    });

  }

  aplicarFiltro(): void {

    if (this.filtroTipo === 'TODOS') {

      this.personasFiltradas = [...this.personas];
      return;

    }

    this.personasFiltradas = this.personas.filter(
      persona => persona.tipo === this.filtroTipo
    );

  }

  limpiarFormulario(): void {

    this.personaForm.reset({
      tipo: 'JUGADOR'
    });

  }

}