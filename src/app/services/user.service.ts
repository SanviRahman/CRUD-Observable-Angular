import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';
import { Model } from '../models/model';
@Injectable({
  providedIn: 'root'
})
export class UserService {


  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }


  //get all users
  getUsers(): Observable<Model[]> {
    return this.http.get<Model[]>(this.apiUrl);
  }
  //create users
  createUsers(model: Model): Observable<Model> {
    return this.http.post<Model>(this.apiUrl, model);
  }

  //update users
  updateUsers(id: number, model: Model): Observable<Model> {
    return this.http.put<Model>(`${this.apiUrl}/${id}`, model);
  }

  //delete users
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
