import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MovieListingRoutingModule } from './movie-listing-routing-module';
import { MovieListing } from './movie-listing';
import { HttpClientModule } from '@angular/common/http';
import { MovieService } from '../../services/movie-service';
import { FormsModule } from '@angular/forms';
import { MovieDetail } from './movie-detail/movie-detail';
import { SharedModule } from '../../shared/shared-module';


@NgModule({
  declarations: [ MovieListing, MovieDetail],
  imports: [
    CommonModule,
    SharedModule,
    MovieListingRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [MovieService]
})
export class MovieListingModule { }
