import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieListing } from './movie-listing';
import { MovieDetail } from './movie-detail/movie-detail';

const routes: Routes = [{
  path: '',
  component: MovieListing
},
{path: 'detail/:id', component: MovieDetail}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MovieListingRoutingModule { }
