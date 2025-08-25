import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Pokemon, PokemonService } from '../../services/pokemon.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PokemonCardComponent } from '../pokemon-card/pokemon-card.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-pokemon-list',
  imports: [CommonModule, FormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule, PokemonCardComponent],
  standalone: true,
  providers: [PokemonService],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.css'
})
export class PokemonListComponent implements OnInit{
  private pokemonService = inject(PokemonService);
  pokemons = signal<Pokemon[]>([]);
  searchBar = signal<string>('');
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);

  filterPokemons = computed(() => {
    const searchTerm = this.searchBar().toLowerCase();
    return this.pokemons().filter(pokemon => pokemon.name.toLowerCase().includes(searchTerm));
  })

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons() {
    this.pokemonService.getPokemonList(0,151).subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.pokemons.set(data);
        } else {
          this.error.set('No pokemons found');
        }
        this.isLoading.set(false);
        },
      error: () => {
        this.error.set('Error loading pokemons');
        this.isLoading.set(false);
      }
    });
  }
}
