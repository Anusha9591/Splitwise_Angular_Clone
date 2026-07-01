import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { ExpenseService } from 'src/app/services/expense.service';

@Component({
  selector: 'app-expense-detail',
  templateUrl: './expense-detail.component.html',
  styleUrls: ['./expense-detail.component.css'],
})
export class ExpenseDetailComponent implements OnInit {
  groupId!: string;
  expenseId!: string;
  deleting = false;
  expense: any;

  loading = false;

  constructor(
    private route: ActivatedRoute,
    private expenseService: ExpenseService,
    private router: Router,
    private location: Location,
  ) {}

  ngOnInit(): void {
    this.groupId = this.route.snapshot.paramMap.get('groupId')!;
    this.expenseId = this.route.snapshot.paramMap.get('expenseId')!;

    this.loadExpense();
  }

  loadExpense() {
    this.loading = true;

    this.expenseService.getExpense(this.expenseId).subscribe({
      next: (res: any) => {
        console.log('EXPENSE DETAIL 👉', res);

        this.expense = res;

        this.loading = false;
      },

      error: (err) => {
        console.error(err);

        this.loading = false;
      },
    });
  }

  goBack() {
    this.location.back();
  }

  deleteExpense() {
    this.deleting = true;

    this.expenseService.deleteExpense(this.expense.expenseId).subscribe({
      next: () => {
        setTimeout(() => {
          this.router.navigate(['/group', this.groupId]);
        }, 500);
      },

      error: () => {
        this.deleting = false;
      },
    });
  }

  isPaid(userId: string): boolean {
    return userId === this.expense?.payerId;
  }

  getPaidCount(): number {
    if (!this.expense?.owers) return 0;

    return this.expense.owers.some(
      (o: any) => o.userId === this.expense.payerId,
    )
      ? 1
      : 0;
  }
}
