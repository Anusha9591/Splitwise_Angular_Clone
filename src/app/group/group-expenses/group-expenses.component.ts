import { Component, Input, OnChanges } from '@angular/core';
import { ExpenseService } from 'src/app/services/expense.service';

@Component({
  selector: 'app-group-expenses',
  templateUrl: './group-expenses.component.html',
  styleUrls: ['./group-expenses.component.css'],
})
export class GroupExpensesComponent implements OnChanges {
  @Input() groupId!: string;

  expenses: any[] = [];
  loading = false;

  constructor(private expenseService: ExpenseService) {}

  // 🔥 auto load when group changes
  ngOnChanges() {
    if (this.groupId) {
      this.loadExpenses();
    }
  }

  // ✅ FETCH ALL EXPENSES
  loadExpenses() {
    this.loading = true;

    this.expenseService.getExpenses(this.groupId).subscribe({
      next: (res: any) => {
        console.log('EXPENSES 👉', res);
        this.expenses = res || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading expenses', err);
        this.expenses = [];
        this.loading = false;
      },
    });
  }

  // ✅ MANUAL REFRESH (optional button)
  refresh() {
    this.loadExpenses();
  }

  // ✅ DELETE EXPENSE (optional)
  deleteExpense(expenseId: string) {
    this.expenseService.deleteExpense(expenseId).subscribe({
      next: () => {
        alert('Expense deleted');
        this.loadExpenses(); // refresh after delete
      },
      error: () => alert('Delete failed'),
    });
  }
}
