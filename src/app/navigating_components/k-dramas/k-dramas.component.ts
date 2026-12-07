import { Component } from "@angular/core";
import { KDramas } from "src/app/models/k-dramas";
import { KDramasService } from "src/app/service/k-dramas.service";

@Component({
  selector: 'app-k-dramas',
  templateUrl: './k-dramas.component.html',
  styleUrls: ['./k-dramas.component.css']
})
export class KDramasComponent {
  kdramas:any;
    constructor(private service:KDramasService){}
    ngOnInit(){
      this.service.fetchingkdramasdata().subscribe(data=>this.kdramas=data);
    }
}
