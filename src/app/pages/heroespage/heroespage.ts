import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeroesRemoteService } from '../../services/heroes-remote-service';
import { IHero } from '../../data/IHero';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-heroespage',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './heroespage.html',
  styleUrl: './heroespage.css',
})
export class Heroespage {

  heroService = inject(HeroesRemoteService);
  heroes: IHero[] = [];

  constructor() {
    this.heroService.getAllHeroes().subscribe({
      next: (heroes: IHero[]) => {
        this.heroes = heroes;
      }
    });
  }

  heroForm = new FormGroup<any>({
    id: new FormControl(''),
    name: new FormControl(''),
  });

  onSubmit() {
    this.heroService.createHero(this.heroForm.value).subscribe({
      next: (hero: IHero) => {
                console.log("HeroesPage onSubmit() Success")
        console.log(hero)
        this.heroes.push(hero); // Añadir el nuevo héroe a la lista
        this.heroForm.reset();
      },
      error: (error) => {
        console.error("HeroesPage onSubmit() Error")
        console.error(error)
      },
      complete: () => {
        console.log("HeroesPage onSubmit() Completed")
      }
    })
  }


  onRemove(selectedHero: IHero) {
    this.heroService.deleteHeroById(selectedHero.id).subscribe({
      next: (hero: IHero) => {
                console.log("HeroesPage onRemove() Success")
        console.log(hero)
        this.heroes = this.heroes.filter(hero => hero.id !== selectedHero.id);
      },
      error: (error) => {
        console.error("HeroesPage onRemove() Error")
        console.error(error)
      },
      complete: () => {
        console.log("HeroesPage onRemove() Completed")
      }
    })
  }
}