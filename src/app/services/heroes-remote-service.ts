import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IHero } from '../data/IHero';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HeroesRemoteService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/heroes';

  getAllHeroes(): Observable<IHero[]> {
    return this.http.get<IHero[]>(this.apiUrl);
  }

  getFeaturedHeroes(): Observable<IHero[]> {
    return this.http.get<IHero[]>(`${this.apiUrl}?_limit=4`);
  }

  getHeroById(id: number): Observable<IHero> {
    return this.http.get<IHero>(`${this.apiUrl}/${id}`);
  }

  createHero(hero: IHero): Observable<IHero> {
    const data = { id: `${hero.id}`, name: hero.name };
    return this.http.post<IHero>(`${this.apiUrl}`, data);
  }

  updateHero(id: number, hero: IHero): Observable<IHero> {
    const data = { id: `${hero.id}`, name: hero.name };
    return this.http.put<IHero>(`${this.apiUrl}/${id}`, data);
  }

  deleteHeroById(id: number): Observable<IHero> {
    return this.http.delete<IHero>(`${this.apiUrl}/${id}`);
  }
  
}
