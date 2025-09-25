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
      getSorting(column:string,order:string):Observable<any>{
    return this._httpClient.get('https://62b9299dff109cd1dc8ca34f.mockapi.io/students?sortBy='+column+'&order='+order);
  }

}    