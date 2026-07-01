// import { Component, Input, OnChanges } from '@angular/core';
// import { SettlementHistoryService } from 'src/app/services/settle-history.service';

// @Component({
//   selector: 'app-group-balances',
//   templateUrl: './group-balances.component.html',
//   styleUrls: ['./group-balances.component.css'],
// })
// export class GroupBalancesComponent implements OnChanges {
//   @Input() groupId!: string;

//   history: any[] = [];

//   loading = false;

//   constructor(private historyService: SettlementHistoryService) {}

//   ngOnChanges(): void {
//     if (this.groupId) {
//       this.loadHistory();
//     }
//   }

//   loadHistory() {
//     this.loading = true;

//     this.historyService.getHistory(this.groupId).subscribe({
//       next: (res: any) => {
//         console.log('HISTORY 👉', res);

//         this.history = res || [];

//         this.loading = false;
//       },

//       error: () => {
//         this.history = [];

//         this.loading = false;
//       },
//     });
//   }
// }

import { Component, Input, OnChanges } from '@angular/core';
import { SettlementHistoryService } from 'src/app/services/settle-history.service';
import { ExpenseService } from 'src/app/services/expense.service';

@Component({
  selector: 'app-group-balances',
  templateUrl: './group-balances.component.html',
  styleUrls: ['./group-balances.component.css'],
})
export class GroupBalancesComponent implements OnChanges {
  @Input() groupId!: string;

  activity: any[] = [];

  loading = false;

  currentUserId = localStorage.getItem('userId');

  constructor(
    private historyService: SettlementHistoryService,
    private expenseService: ExpenseService,
  ) {}

  ngOnChanges(): void {
    if (this.groupId) {
      this.loadActivity();
    }
  }

  loadActivity() {
    this.loading = true;

    // LOAD BOTH APIs
    this.expenseService.getExpenses(this.groupId, 0, 100).subscribe({
      next: (response: any) => {
        const expenses = response.content || [];

        this.historyService.getHistory(this.groupId).subscribe({
          next: (history: any) => {
            // EXPENSE ACTIVITY
            const expenseActivity = (expenses || []).map((e: any) => ({
              type: 'EXPENSE',
              title: e.description,
              payerName: e.payerId === this.currentUserId ? 'You' : e.payerName,
              amount: e.amount,
              createdAt: e.date,
              participantCount: e.owers?.length || 0,
            }));

            // SETTLEMENT ACTIVITY
            const settlementActivity = (history || []).map((h: any) => ({
              type: 'SETTLEMENT',
              fromUserName:
                h.fromUserId === this.currentUserId ? 'You' : h.fromUserName,

              toUserName:
                h.toUserId === this.currentUserId ? 'You' : h.toUserName,

              amount: h.amount,
              createdAt: h.settledAt,
            }));

            // MERGE + SORT
            this.activity = [...expenseActivity, ...settlementActivity].sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            );

            console.log('ACTIVITY 👉', this.activity);

            this.loading = false;
          },

          error: () => {
            this.loading = false;
          },
        });
      },

      error: () => {
        this.loading = false;
      },
    });
  }
}
