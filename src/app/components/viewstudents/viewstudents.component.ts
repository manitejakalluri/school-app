import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AllstudentsService } from 'src/app/services/allstudents.service';

@Component({
  selector: 'app-viewstudents',
  templateUrl: './viewstudents.component.html',
  styleUrls: ['./viewstudents.component.css']
})
export class ViewstudentsComponent {
id:number=0;
  student: any={}
constructor(private _activatedRoute:ActivatedRoute, private _allstudentsservices:AllstudentsService){
  _activatedRoute.params.subscribe(
    (data:any)=>{
      console.log(data);
      this.id=data.id;
      console.log(this.id);

      _allstudentsservices.getstudent(this.id).subscribe(
        (data:any)=>{
          console.log(data);
          this.student=data;
        },(err:any)=>{
          alert("internal server error")
        }
      )
    }
  )
}
}
