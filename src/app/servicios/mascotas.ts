import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MascotaModel } from '../modelos/mascota';

@Injectable({
  providedIn: 'root'
})
export class MascotasService {
  private apiUrl = 'https://veterinaria-express.onrender.com/api/mascotas'; 

  constructor(private http: HttpClient) {}

  getMascotas(): Observable<MascotaModel[]> {
    return this.http.get<MascotaModel[]>(this.apiUrl);
  }

  getMascota(id: number): Observable<MascotaModel> {
    return this.http.get<MascotaModel>(`${this.apiUrl}/${id}`);
  }

  crearMascota(mascota: MascotaModel): Observable<MascotaModel> {
    return this.http.post<MascotaModel>(this.apiUrl, mascota);
  }

  actualizarMascota(mascota: MascotaModel): Observable<MascotaModel> {
    return this.http.put<MascotaModel>(`${this.apiUrl}/${mascota.id}`, mascota);
  }

  eliminarMascota(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}