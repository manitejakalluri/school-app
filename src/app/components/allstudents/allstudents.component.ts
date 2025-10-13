import { Component } from '@angular/core';
import { AllstudentsService } from 'src/app/services/allstudents.service';

@Component({
  selector: 'app-allstudents',
  templateUrl: './allstudents.component.html',
  styleUrls: ['./allstudents.component.css']
})

export class AllstudentsComponent {
students:any[]=[];
id:number=0;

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

  this._allstudentsservices.getsortstudents(column, direction).subscribe((res: any) => {
    this.students= res;
  });
}

loadstudents(){
    this._allstudentsservices.getallstudent().subscribe
    ((data:any)=>{
      console.log(data);
     this.students=data;
     console.log("employees data:",this.students)
     this.studentsCount=0;
    })
}

studentsCount:number=0
pageSize:number=5;
page:number=1;
pageSizeoptions:number[]=[];
pagination(pageSize: number, page: number) {
 
  this._allstudentsservices.getPaginatedstudents(pageSize,page).subscribe(
    (data:any)=>{
      this.students=data;
    }, (err:any)=>{
 alert('internal server error');
    })
}

search:string='';
filter(){
  this._allstudentsservices.getfilteredstudents(this.search).subscribe(
    (data:any)=>{
      console.log(data);
      this.students=data;
      
     },(err:any)=>{
      alert("internal server error");
     }
    )
}
delete(id: any) {
  if (confirm("Are you sure to delete?")==true) {
    this._allstudentsservices.deletestudents(id).subscribe(
      (data: any) => {
        alert("Record deleted successfully");
        // Only reload after successful delete
      },
      (err: any) => {
        alert("Internal server error");
      }
    );
    this._allstudentsservices.getallstudent(); 
  } else {
    alert("You have cancelled the delete");
  }
}

}  
