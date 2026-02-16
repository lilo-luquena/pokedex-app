import { Component } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonCardData } from '../../models/pokemon.model';

@Component({
  selector: 'app-random',
  templateUrl: './random.component.html',
  styleUrls: ['./random.component.css']
})
export class RandomComponent {
  pokemon: PokemonCardData | null = null;

  loading = false;
  errorMsg = '';

  constructor(private pokemonService: PokemonService) {}

  loadRandom(): void {
    const id = Math.floor(Math.random() * 898) + 1; // 1..898

    this.loading = true;
    this.errorMsg = '';
    this.pokemon = null;

    this.pokemonService.getPokemon(id).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Erro ao carregar Pokémon aleatório. Tente novamente.';
        this.loading = false;
      }
    });
  }
}
