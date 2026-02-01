import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private baseUrl = environment.baseUrl;
  private apiKey = environment.apiKey;

  constructor(private http: HttpClient) {}

  getMovies(search: string): any {
    return this.http.get(`${this.baseUrl}/?s=${search}&apikey=${this.apiKey}&?plot=short&page=1`);
  }
  getMovieById(id: string): any {
    return this.http.get(`${this.baseUrl}/?i=${id}&apikey=${this.apiKey}`);
  }
}
