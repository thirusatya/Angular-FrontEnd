import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private httpclient: HttpClient) {}
  baseurl: string = 'http://localhost:5087/api/Employees';

  GetEmployee(): Observable<Employee[]> {
    // console.log(this.httpclient.get<Employee[]>(this.baseurl))
    return this.httpclient.get<Employee[]>(this.baseurl);
  }

  createEmployee(emp: Employee): Observable<Employee> {
    return this.httpclient.post<Employee>(this.baseurl, emp);
  }

  updateEmployee(emp:Employee):Observable<Employee> {
    return this.httpclient.put<Employee>(this.baseurl+'/'+emp.id, emp)
  }

  deleteEmployee(id:string):Observable<Employee> {
    return this.httpclient.delete<Employee>(this.baseurl+'/'+id)
  }
}
