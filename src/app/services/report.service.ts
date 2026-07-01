import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private baseUrl = 'http://localhost:8080/api/v1/report';

  constructor(private http: HttpClient) {}

  getReport(groupId: string) {
    return this.http.get(`${this.baseUrl}/${groupId}`);
  }

  exportReport(groupId: string, fileType: string) {
    return this.http.get(
      `${this.baseUrl}/${groupId}/export?fileType=${fileType}`,
      { responseType: 'text' },
    );
  }

  // exportReport(groupId: string, fileType: string) {
  //   return this.http.get(
  //     `${this.baseUrl}/${groupId}/async-export?fileType=${fileType}`,
  //     { responseType: 'text' },
  //   );
  // }
}
