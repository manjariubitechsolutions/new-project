import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GetservicesService {

  constructor(private http: HttpClient) { }

  baseUrl: string = "http://localhost/list/";   

  getUsers(): Observable<any> {
    return this.http.get(this.baseUrl + 'getUser.php');
  }

  getTasks(): Observable<any> {
    return this.http.get(this.baseUrl + 'getTask.php');
  }

  addTask(task: string): Observable<any> {
    return this.http.post<any>(this.baseUrl + 'addTask.php', { task });
  }

updateTask(id: number, status: string, assigned_person?: number): Observable<any> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  const body = { id, status, assigned_person };
  return this.http.post<any>(this.baseUrl + 'update.php', body, { headers }); 
}







}
