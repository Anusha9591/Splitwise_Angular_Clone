import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
providedIn: 'root',
})
export class SettlementHistoryService {
private api = 'http://localhost:8080/settlement-history';

constructor(private http: HttpClient) {}

getHistory(groupId: string) {
return this.http.get(`${this.api}/${groupId}`);
}
}
