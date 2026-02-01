import { Component } from '@angular/core';
import { MovieService } from '../../services/movie-service';

@Component({
  selector: 'app-movie-listing',
  standalone: false,
  templateUrl: './movie-listing.html',
  styleUrl: './movie-listing.css',
})
export class MovieListing {
  data: any={};
  search: string = '2025';
  constructor(private movieService: MovieService) {
    this.loadMovies();
  }
  loadMovies() {
    this.movieService.getMovies(this.search).subscribe((res: any) => {
      this.data = res.Search.slice(0, 3);
    });
  }
}
