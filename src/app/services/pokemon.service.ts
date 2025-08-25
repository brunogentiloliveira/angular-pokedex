import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, forkJoin, mergeMap, Observable, of } from 'rxjs';

export interface PokemonListResponse {
  count: number;
  next: string;
  previous: string | null;
  results: { name: string; url: string }[];
}

export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: { type: { name: string } }[];
  weight: number;
  height: number;
  stats: { base_stat: number; stat: { name: string } }[];
  abilities: { ability: { name: string } }[];
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  getPokemonList (offset: number, limit: number): Observable<Pokemon[]> {
    return this.http.get<PokemonListResponse>(`${this.apiUrl}?offset=${offset}&limit=${limit}`).pipe(
      mergeMap(response => {
        if (response.results.length === 0){
          return of([]);
        }
        const detailObservables = response.results.map(p => this.getPokemonByUrl(p.url));
        return forkJoin(detailObservables);
      }),
      catchError(this.handleError<Pokemon[]>([]))
    );
  }

  getPokemonById(id: string | number): Observable<Pokemon | null> {
    return this.http.get<Pokemon>(`${this.apiUrl}/pokemon/${id}`).pipe(
      catchError(this.handleError<Pokemon | null>(null))
    );
  }

  private getPokemonByUrl(url: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(url);
  }

  private handleError<T>(result?: T) {
    return (error: any): Observable<T> => {
      console.error(error);
      return of(result as T);
    };
  }
}
