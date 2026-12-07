import { Component } from '@angular/core';
import { IndianTvComedies } from 'src/app/models/indian-tv-comedies';
import { IndianTvComediesService } from 'src/app/service/indian-tv-comedies.service';

@Component({
  selector: 'app-indian-tv-comedies',
  templateUrl: './indian-tv-comedies.component.html',
  styleUrls: ['./indian-tv-comedies.component.css']
})
export class IndianTvComediesComponent {
IndianTvComedies:any;
  constructor(private service:IndianTvComediesService){}
  ngOnInit(){
    this.service.fetchingindiantvcomediesdata().subscribe(data=>this.IndianTvComedies=data);
  }
}
