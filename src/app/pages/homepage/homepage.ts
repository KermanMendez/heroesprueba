import { Component, inject } from '@angular/core';
import { HeroesRemoteService } from '../../services/heroes-remote-service';
import { Observable } from 'rxjs';
import { IHero } from '../../data/IHero';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage { 

  private heroesService = inject(HeroesRemoteService)
  heroes: IHero[] = [];
  heroes$: Observable<IHero[]>;

  constructor() { 

this.heroes$ = this.heroesService.getFeaturedHeroes();
  
    this.heroes$.subscribe({
      next: (heroes: IHero[]) => {
        console.log("Homepage getFeaturedHeroes() Success");
        this.heroes = heroes; // ← CORRECCIÓN: Asignar los datos al array
      },
      error: (error) => {
        console.error("Homepage getFeaturedHeroes() Error");
        console.error(error);
      },
      complete: () => {
        console.log("Homepage getFeaturedHeroes() Completed");
      }
    });
  }
}