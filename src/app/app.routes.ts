import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: '',
    loadChildren: () => import('./pages/movie-listing/movie-listing-module').then(m => m.MovieListingModule)
}];
