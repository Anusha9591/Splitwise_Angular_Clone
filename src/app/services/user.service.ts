import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  searchUsers(query: string) {
    return this.http.get(
      `http://localhost:8080/api/v1/user/search?query=${query}`,
    );
  }

  constructor(private http: HttpClient) {}
}
