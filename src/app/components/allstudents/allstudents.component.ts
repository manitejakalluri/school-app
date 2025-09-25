import { Component } from '@angular/core';
import { AllstudentsService } from 'src/app/services/allstudents.service';

@Component({
  selector: 'app-allstudents',
  templateUrl: './allstudents.component.html',
  styleUrls: ['./allstudents.component.css']
})
export class AllstudentsComponent {
students:any[]=[];

constructor(private _allstudentsservices:AllstudentsService){
    this._allstudentsservices.getallstudent().subscribe((data:any)=>{
      this.students=data;
      console.log(this.students);
    });
  }

    sortData(event: any) {
  const column = event.active;
  const direction = event.direction;

  if (!direction) {
    this._allstudentsservices.getallstudent().subscribe((data: any) => {
      this.students= data;
    });
    return;
  }

  this._allstudentsservices.getSorting(column, direction).subscribe((res: any) => {
    this.students= res;
  });
}

  }  
