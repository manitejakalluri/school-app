import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AllstudentsComponent } from './components/allstudents/allstudents.component';
import { CreatestudentComponent } from './components/createstudent/createstudent.component';

const routes: Routes = [
  {path:'',component:LoginComponent},//default routing
  {path:'dashboard',component:DashboardComponent,children:[
    {path:'allstudents',component:AllstudentsComponent},
    {path:'createstudents',component:CreatestudentComponent},
]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
