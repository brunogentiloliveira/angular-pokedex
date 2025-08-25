import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { Pokemon } from '../../services/pokemon.service';


@Component({
  selector: 'app-pokemon-card',
  imports: [CommonModule, MatCardModule, MatChipsModule],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.css'
})
export class PokemonCardComponent {
  @Input({ required: true}) pokemon!: Pokemon;
}
