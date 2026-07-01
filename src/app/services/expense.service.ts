import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private baseUrl = 'http://localhost:8080/api/v1/expense';

  constructor(private http: HttpClient) {}

  // ✅ CREATE EXPENSE (FIXED)
  createExpense(groupId: string, payload: any) {
    return this.http.post(
      `http://localhost:8080/api/v1/expense/create/${groupId}`,
      payload,
    );
  }

  // ✅ GET EXPENSES
  // getExpenses(groupId: string) {
  //   return this.http.get(
  //     `http://localhost:8080/api/v1/expense/group/${groupId}`,
  //   );
  // }
  getExpenses(
    groupId: string,
    page: number,
    size: number,
    search: string = '',
    sortBy: string = 'createdOn',
    direction: string = 'desc',
  ) {
    return this.http.get(
      `${this.baseUrl}/group/${groupId}?page=${page}&size=${size}&search=${search}&sortBy=${sortBy}&direction=${direction}`,
    );
  }

  deleteExpense(expenseId: string) {
    return this.http.delete(
      `http://localhost:8080/api/v1/expense/delete/${expenseId}`,
      { responseType: 'text' },
    );
  }

  getExpense(expenseId: string) {
    return this.http.get(`http://localhost:8080/api/v1/expense/${expenseId}`);
  }
}
