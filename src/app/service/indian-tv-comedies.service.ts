import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IndianTvComedies } from '../models/indian-tv-comedies';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IndianTvComediesService {
private baseurl="http://localhost:8081/api/v1/getindiantvcomediesdata";
  constructor(private http:HttpClient) {}
  fetchingindiantvcomediesdata():Observable<IndianTvComedies[]>{
    return this.http.get<IndianTvComedies[]>(this.baseurl);
  }
}
