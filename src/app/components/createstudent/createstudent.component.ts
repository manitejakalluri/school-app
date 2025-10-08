import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AllstudentsService } from 'src/app/services/allstudents.service';

@Component({
  selector: 'app-createstudent',
  templateUrl: './createstudent.component.html',
  styleUrls: ['./createstudent.component.css']
})
export class CreatestudentComponent {
public studentform:FormGroup=new FormGroup({
  name:new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(10)]),
  email:new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(20)]),
  mobile:new FormControl('', [Validators.required]),
  address:new FormGroup({
    city:new FormControl('', [Validators.required]),
    mandal:new FormControl('', [Validators.required]),
    state:new FormControl('', [Validators.required]),
    pincode:new FormControl('', [Validators.required]),
  }),
  type:new FormControl(),
  cards:new FormArray([])
})
id:number=0;
student: any={}
constructor(private _allstudentsservice:AllstudentsService, 
            private _router:Router, 
            private _activatedRoute:ActivatedRoute){
  _activatedRoute.params.subscribe(
    (data:any)=>{
      console.log(data);
    this.id=data.id;
    console.log(this.id);

    _allstudentsservice.getstudent(this.id).subscribe(
      (data:any)=>{
        console.log(data);
        this.studentform.patchValue(data);
      }
    )
    }
  )

  this.studentform.get('type')?.valueChanges.subscribe(
    (data:any)=>{
      if(data=='education'){
        this.studentform.addControl('degree',new FormControl);
        this.studentform.addControl('college',new FormControl);
        this.studentform.addControl('year',new FormControl);
        this.studentform.removeControl('name');
        this.studentform.removeControl('location');
        this.studentform.removeControl('package');
        this.studentform.removeControl('offerDate');
      }else{
        this.studentform.addControl('name',new FormControl);
        this.studentform.addControl('location',new FormControl);
        this.studentform.addControl('package',new FormControl);
        this.studentform.addControl('offerDate',new FormControl);
        this.studentform.removeControl('degree');
        this.studentform.removeControl('college');
        this.studentform.removeControl('year');
      }
    }
  )
}
  submit(){
  if (this.id) {
    this._allstudentsservice.updatestudent(this.id,this.studentform.value).subscribe(
      (data:any)=>{
        console.log(data);
        alert("student updated successfully");
    },(err:any)=>{
      alert("internal server error")
      }
    )
  } else {
    console.log(this.studentform.value);
  this._allstudentsservice.createstudent(this.studentform.value).subscribe(
    (data:any)=>{
      alert("student added successfully");
    },(err:any)=>{
      alert("internal server error")
    }
  )
  }
}

}
