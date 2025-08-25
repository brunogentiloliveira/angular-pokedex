import { Routes } from '@angular/router';
import { PokemonListComponent } from './components/pokemon-list/pokemon-list.component';
import { PokemonDetailComponent } from './components/pokemon-detail/pokemon-detail.component';

export const routes: Routes = [
    { path: '', component: PokemonListComponent, title: 'Pokédex'},
    { path: 'pokemon/:id', component: PokemonDetailComponent, title: 'Pokémon Details'},
    { path: '**', redirectTo: '', pathMatch: 'full'}
];
