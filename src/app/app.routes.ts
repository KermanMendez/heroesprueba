import { Routes } from '@angular/router';
import { Homepage } from './pages/homepage/homepage';
import { Heropage } from './pages/heropage/heropage';
import { Heroespage } from './pages/heroespage/heroespage';


export const routes: Routes = [
    {path: '', component: Homepage},
    {path: 'home', component: Homepage},
    { path: 'hero/:id', component: Heropage },
    { path: 'heroes', component: Heroespage },

];
