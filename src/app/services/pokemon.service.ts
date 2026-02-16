import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { PokemonCardData } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemon(identifier: string | number): Observable<PokemonCardData> {
    return this.http.get<any>(`${this.baseUrl}/pokemon/${identifier}`).pipe(
      map((api) => {
        const imageUrl =
          api?.sprites?.other?.['official-artwork']?.front_default ||
          api?.sprites?.front_default ||
          '';

        return {
          id: api.id,
          name: this.capitalize(api.name),
          imageUrl,
          types: (api.types ?? []).map((t: any) => t.type.name),
          heightMeters: (api.height ?? 0) / 10,
          weightKg: (api.weight ?? 0) / 10
        } as PokemonCardData;
      })
    );
  }

  private capitalize(text: string): string {
    return text ? text[0].toUpperCase() + text.slice(1) : text;
  }
}
