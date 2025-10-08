import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AllstudentsService {

constructor(private _httpClient:HttpClient) { }
  getallstudent():Observable<any>{
    return this._httpClient.get('https://62b9299dff109cd1dc8ca34f.mockapi.io/students');
  }
  getstudent(id:any):Observable<any>{
    return this._httpClient.get('https://62b9299dff109cd1dc8ca34f.mockapi.io/students/'+id);
  } 
  getsortstudents(column:string,order:string):Observable<any>{
    return this._httpClient.get('https://62b9299dff109cd1dc8ca34f.mockapi.io/students?sortBy='+column+'&order='+order);
  } 
  updatestudent(id:any,data:any):Observable<any>{
    return this._httpClient.put('https://62b9299dff109cd1dc8ca34f.mockapi.io/students'+'/'+id,data);
  }
  createstudent(data:any):Observable<any>{
    return this._httpClient.post('https://62b9299dff109cd1dc8ca34f.mockapi.io/students',data);
  }
  getPaginatedstudents(limit:number,page:number):Observable<any>{
    return this._httpClient.get('https://62b9299dff109cd1dc8ca34f.mockapi.io/students?limit='+limit+'&page='+page);
  }
  deletestudents(id:any):Observable<any>{
  return this._httpClient.delete('https://62b9299dff109cd1dc8ca34f.mockapi.io/students/'+id);
  }
}  