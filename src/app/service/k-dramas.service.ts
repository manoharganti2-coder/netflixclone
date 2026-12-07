import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { KDramas } from '../models/k-dramas';

@Injectable({
  providedIn: 'root'
})
export class KDramasService {
private baseurl="http://localhost:8081/api/v1/kdramasdata";
  constructor(private htttp:HttpClient) {}
  fetchingkdramasdata():Observable<KDramas[]>{
    return this.htttp.get<KDramas[]>(this.baseurl);
  }
}
