import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { HeroesRemoteService } from '../../services/heroes-remote-service';
import { Observable } from 'rxjs';
import { IHero } from '../../data/IHero';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-heropage',
  imports: [RouterLink, CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './heropage.html',
  styleUrl: './heropage.css',
})
export class Heropage {


  hero$!: Observable<IHero>;
  hero: IHero | undefined;
  heroId: string = '';

  heroForm = new FormGroup<any>({
    id: new FormControl(''),
    name: new FormControl(''),
  });

  private activatedRoute = inject(ActivatedRoute);
  private heroService = inject(HeroesRemoteService);
  
  constructor(){
this.activatedRoute.params.subscribe((params) => {
      console.log(params)
      // identifikatzailea daukat
      const paramId: number = Number(params['id']);
      console.log(paramId)
      this.hero$ = this.heroService.getHeroById(paramId)
      this.hero$.subscribe({
        next: (hero: IHero) => {
          console.log("HeroePage loadHero() Success")
          console.log(hero)
          this.hero = hero
          this.heroForm.controls['id'].setValue(hero.id)
          this.heroForm.controls['name'].setValue(hero.name) 
        },
        error: (error) => {
          console.error("HeroePage loadHero() Error")
          console.error(error)
        },
        complete: () => {
          console.log("HeroePage loadHero() Completed")
        }
      })
    });
  }
  

  onSubmit() {
    if (this.hero) {
      this.heroService.updateHero(this.hero.id, this.heroForm.value).subscribe({
        next: (hero: IHero) => {
          this.hero = hero;
        },
        error: (error) => {
          console.error('Error updating hero:', error);
        },
        complete: () => {
          console.log('Hero updated successfully');
        }
      });
    }
  }

}
