// import { Component, Input, OnChanges } from '@angular/core';
// import { Router } from '@angular/router';
// import { ExpenseService } from 'src/app/services/expense.service';

// @Component({
//   selector: 'app-group-expenses',
//   templateUrl: './group-expenses.component.html',
//   styleUrls: ['./group-expenses.component.css'],
// })
// export class GroupExpensesComponent implements OnChanges {
//   @Input() groupId!: string;

//   expenses: any[] = [];
//   loading = false;

//   constructor(
//     private expenseService: ExpenseService,
//     private router: Router,
//   ) {}

//   ngOnChanges() {
//     if (this.groupId) {
//       this.loadExpenses();
//     }
//   }

//   loadExpenses() {
//     this.loading = true;

//     this.expenseService.getExpenses(this.groupId).subscribe({
//       next: (res: any) => {
//         console.log('EXPENSES 👉', res);

//         this.expenses = res || [];

//         this.loading = false;
//       },

//       error: (err) => {
//         console.error('Error loading expenses', err);

//         this.expenses = [];

//         this.loading = false;
//       },
//     });
//   }

//   refresh() {
//     this.loadExpenses();
//   }

//   deleteExpense(expenseId: string) {
//     this.expenseService.deleteExpense(expenseId).subscribe({
//       next: () => {
//         alert('Expense deleted');

//         this.loadExpenses();
//       },

//       error: () => {
//         alert('Delete failed');
//       },
//     });
//   }

//   openExpense(expense: any) {
//     console.log('EXPENSE 👉', expense);
//     console.log('GROUP ID 👉', this.groupId);

//     this.router.navigate([
//       '/group',
//       this.groupId,
//       'expense',
//       expense.expenseId,
//     ]);
//   }
// }

import { Component, Input, OnChanges } from '@angular/core';
import { Router } from '@angular/router';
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
  // page = 0;
  size = 5;
  currentPage = 0;
  searchText = '';
  totalPages = 0;

  pages: number[] = [];
  hasMore = true;

  // 🔥 logged in user
  currentUserId = localStorage.getItem('userId');
  pageSize: number = 5;

  sortBy: string = 'createdOn';
  direction: string = 'desc';
  constructor(
    private expenseService: ExpenseService,
    private router: Router,
  ) {}

  ngOnChanges() {
    if (this.groupId) {
      this.loadExpenses(true);
    }
  }

  // loadExpenses() {
  //   this.loading = true;

  //   this.expenseService.getExpenses(this.groupId).subscribe({
  //     next: (res: any) => {
  //       console.log('EXPENSES 👉', res);

  //       this.expenses = res || [];

  //       this.loading = false;
  //     },

  //     error: (err) => {
  //       console.error('Error loading expenses', err);

  //       this.expenses = [];

  //       this.loading = false;
  //     },
  //   });
  // }
  searchExpenses() {
    this.currentPage = 0;
    this.loadExpenses();
  }

  loadExpenses(reset = false) {
    if (this.loading) return;

    this.loading = true;

    if (reset) {
      this.currentPage = 0;
      this.expenses = [];
      this.hasMore = true;
    }

    this.expenseService
      .getExpenses(
        this.groupId,
        this.currentPage,
        this.pageSize,
        this.searchText,
        this.sortBy,
        this.direction,
      )
      .subscribe({
        next: (res: any) => {
          this.expenses = res.content || [];

          this.currentPage = res.number;

          this.totalPages = res.totalPages;

          this.pages = Array.from({ length: this.totalPages }, (_, i) => i);

          this.loading = false;
        },

        error: () => {
          this.loading = false;
        },
      });
  }

  goToPage(page: number) {
    if (page < 0 || page >= this.totalPages) {
      return;
    }

    this.currentPage = page;

    this.loadExpenses();
  }
  loadMore() {
    if (!this.hasMore) return;

    this.currentPage++;

    this.loadExpenses();
  }
  refresh() {
    this.loadExpenses();
  }

  openExpense(expense: any) {
    this.router.navigate([
      '/group',
      this.groupId,
      'expense',
      expense.expenseId,
    ]);
  }

  // 🔥 whether current user created expense
  isMyExpense(expense: any): boolean {
    return expense.payerId === this.currentUserId;
  }

  // 🔥 whether current user owes money
  shouldShowPay(expense: any): boolean {
    if (!expense.owers) return false;

    return expense.owers.some(
      (o: any) =>
        o.userId === this.currentUserId &&
        expense.payerId !== this.currentUserId,
    );
  }

  // 🔥 amount current user owes
  getMyAmount(expense: any): number {
    if (!expense.owers) return 0;

    const found = expense.owers.find(
      (o: any) => o.userId === this.currentUserId,
    );

    return found?.amount || 0;
  }

  payExpense(event: Event, expense: any) {
    event.stopPropagation();

    alert('Settlement flow next 🔥');
  }
}
