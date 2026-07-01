import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BalanceService {
  private baseUrl = 'http://localhost:8080/balances';

  constructor(private http: HttpClient) {}

  getBalances(groupId: string) {
    return this.http.get(`http://localhost:8080/balances/${groupId}`);
  }
}
