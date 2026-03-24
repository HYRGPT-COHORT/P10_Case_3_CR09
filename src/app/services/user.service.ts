import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private API='/api/users';

  constructor(private http: HttpClient) {}

  // 🔹 Create user
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.API, user);
  }

  // 🔹 Login user
  login(payload: { email: string; password: string }): Observable<User> {
    return this.http.post<User>(`${this.API}/login`, payload);
  }

  // 🔹 Get all users
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.API);
  }
}