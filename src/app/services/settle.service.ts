import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SettleService {
  private baseUrl = 'http://localhost:8080/settle';

  constructor(private http: HttpClient) {}

  settle(payload: any) {
    return this.http.post(this.baseUrl, payload, {
      responseType: 'text',
    });
  }
}
