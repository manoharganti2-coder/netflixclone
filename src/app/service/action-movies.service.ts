import { Injectable } from '@angular/core';
import { ActionMovies } from '../models/action-movies';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ActionMoviesService {
private baseurl="http://localhost:8081/api/v1/actionmoviesdata";
  constructor(private http:HttpClient) {}
  fetchingactionmoviesdata():Observable<ActionMovies[]>{
    return this.http.get<ActionMovies[]>(this.baseurl);
  }
}
