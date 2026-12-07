import { Component } from '@angular/core';
import { ActionMovies } from 'src/app/models/action-movies';
import { ActionMoviesService } from 'src/app/service/action-movies.service';

@Component({
  selector: 'app-action-movies',
  templateUrl: './action-movies.component.html',
  styleUrls: ['./action-movies.component.css']
})
export class ActionMoviesComponent {
ActionMovies:any;
  constructor(private service:ActionMoviesService){}
  ngOnInit(){
    this.service.fetchingactionmoviesdata().subscribe(data=>this.ActionMovies=data);
  }
}
