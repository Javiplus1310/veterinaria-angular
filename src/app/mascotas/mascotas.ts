import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MascotaModel } from '../modelos/mascota';
import { MascotasService } from '../servicios/mascotas';

@Component({
  selector: 'app-mascotas',
  standalone: true,
  templateUrl: './mascotas.html',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  styleUrls: ['./mascotas.css']
})
export class MascotasComponent implements OnInit {
  mascotas: MascotaModel[] = [];
  todasLasMascotas: MascotaModel[] = [];
  nuevaMascota: MascotaModel = { id: 0, nombre: '', especie: '', edad: 0 };
  filtroNombre: string = '';
  filtroEspecie: string = '';

  form: FormGroup;

  mascotaEditando: MascotaModel | null = null;

  constructor(private mascotasService: MascotasService, private fb: FormBuilder) {
    this.form = this.fb.group({
      id: [null],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      especie: ['', [Validators.required]],
      edad: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.obtenerMascotas();
  }

  obtenerMascotas(): void {
    this.mascotasService.getMascotas().subscribe(data => {
      this.todasLasMascotas = data;
      this.aplicarFiltros();
    });
  }

  aplicarFiltros(): void {
    this.mascotas = this.todasLasMascotas.filter(m => {
      const coincideNombre = this.filtroNombre === '' || m.nombre.toLowerCase().includes(this.filtroNombre.toLowerCase());
      const coincideEspecie = this.filtroEspecie === '' || m.especie.toLowerCase().includes(this.filtroEspecie.toLowerCase());
      return coincideNombre && coincideEspecie;
    });
  }

crear(): void {
  if (this.form.invalid) return;
  const nuevaMascota: MascotaModel = {
    id: this.mascotaEditando?.id, 
    nombre: this.form.value.nombre,
    especie: this.form.value.especie,
    edad: this.form.value.edad
  };

  if (this.mascotaEditando) {
    this.mascotasService.actualizarMascota(nuevaMascota).subscribe(() => {
      this.obtenerMascotas();
      this.cancelarEdicion();
    });
  } else {
    this.mascotasService.crearMascota(nuevaMascota).subscribe(() => {
      this.obtenerMascotas(); // refresca lista
      this.form.reset();
    });
    }
  }

  eliminar(id: number): void {
    this.mascotasService.eliminarMascota(id).subscribe(() => {
      this.obtenerMascotas();
    });
  }

  editar(mascota: MascotaModel): void {
    this.mascotaEditando = { ...mascota };
    this.form.setValue({
      id: mascota.id,
      nombre: mascota.nombre,
      especie: mascota.especie,
      edad: mascota.edad
    });
  }

  actualizar(): void {
    if (this.form.invalid) return;
    const mascotaForm = this.form.value;
    this.mascotasService.actualizarMascota(mascotaForm).subscribe(() => {
      this.obtenerMascotas();
      this.mascotaEditando = null;
      this.form.reset({ id: null, nombre: '', especie: '', edad: 0 });
    });
  }

  cancelarEdicion(): void {
    this.mascotaEditando = null;
    this.form.reset();
  }
}