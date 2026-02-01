import { Component } from '@angular/core';
import { MovieService } from '../../../services/movie-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-movie-detail',
  standalone: false,
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail {
  movie: any = null;
  constructor(private route: ActivatedRoute, private movieService: MovieService,
     private router: Router
  ) {
    this.getMovieDetails();
  }
  getMovieDetails() {
    
    const movieId = this.route.snapshot.paramMap.get('id') || ''; 
    console.log('Movie ID:', movieId);
    this.movieService.getMovieById(movieId).subscribe((data:any) => {
      console.log('Movie Data:', data);
      this.movie = data;
    });
  }
  goBack() {
    this.router.navigate(['/']);
  }
}
