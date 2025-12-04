import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GrupoService {

  private apiUrl = 'http://localhost:8080/grupos';

  constructor(private http: HttpClient) { }

  listarGrupos(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  criarGrupo(grupo: any): Observable<any> {
    return this.http.post(this.apiUrl, grupo);
  }

  buscarPorId(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
