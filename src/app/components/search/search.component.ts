import { Component } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonCardData } from '../../models/pokemon.model';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  query = '';
  pokemon: PokemonCardData | null = null;

  loading = false;
  errorMsg = '';

  constructor(private pokemonService: PokemonService) {}

  search(): void {
    const value = this.query.trim().toLowerCase();
    if (!value) return;

    this.loading = true;
    this.errorMsg = '';
    this.pokemon = null;

    this.pokemonService.getPokemon(value).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Pokémon não encontrado. Tente nome (ex: pikachu) ou ID (ex: 25).';
        this.loading = false;
      }
    });
  }
}
