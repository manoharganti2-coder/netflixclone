import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ThrillerMovies } from '../models/thriller-movies';

@Injectable({
  providedIn: 'root'
})
export class ThrillerMoviesService {
  private baseurl="http://localhost:8081/api/v1/thrillermoviesdata";
  constructor(private http:HttpClient) { }
  fetchingthrillermoviesdata():Observable<ThrillerMovies[]>{
    return this.http.get<ThrillerMovies[]>(this.baseurl); 
    
  }
}
