import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface GithubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  updated_at: string;
  language: string;
}

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private http = inject(HttpClient);
  private username = 'AFlazaroo';
  private apiUrl = `https://api.github.com/users/${this.username}/repos`;

  getRepositories(): Observable<GithubRepo[]> {
    return this.http.get<GithubRepo[]>(this.apiUrl).pipe(
      map(repos => {
        // Ordenar por fecha de actualización (más recientes primero)
        return repos
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
          .slice(0, 6); // Tomar los 6 más recientes
      })
    );
  }
}
