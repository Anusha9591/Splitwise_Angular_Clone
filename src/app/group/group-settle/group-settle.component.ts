import { Component, Input, OnChanges } from '@angular/core';
import { BalanceService } from 'src/app/services/balance.service';
import { SettleService } from 'src/app/services/settle.service';

@Component({
  selector: 'app-group-settle',
  templateUrl: './group-settle.component.html',
  styleUrls: ['./group-settle.component.css'],
})
export class GroupSettleComponent implements OnChanges {
  @Input() groupId!: string;

  balances: any[] = [];

  loading = false;

  settlingId: string | null = null;

  currentUserId = localStorage.getItem('userId');

  constructor(
    private balanceService: BalanceService,
    private settleService: SettleService,
  ) {}

  ngOnChanges(): void {
    if (this.groupId) {
      this.loadBalances();
    }
  }

  // loadBalances() {
  //   this.loading = true;

  //   this.balanceService.getBalances(this.groupId).subscribe({
  //     next: (res: any) => {
  //       console.log('SETTLE BALANCES 👉', res);

  //       this.balances =
  //         (res || []).filter(
  //           (b: any) =>
  //             b.fromUserId === this.currentUserId ||
  //             b.toUserId === this.currentUserId,
  //         ) || [];

  //       this.loading = false;
  //     },

  //     error: () => {
  //       this.balances = [];

  //       this.loading = false;
  //     },
  //   });
  // }

  loadBalances() {
    this.loading = true;

    this.balanceService.getBalances(this.groupId).subscribe({
      next: (res: any) => {
        console.log('RAW BALANCES 👉', res);

        const map = new Map<string, any>();

        (res || []).forEach((b: any) => {
          const key1 = `${b.fromUserId}-${b.toUserId}`;
          const key2 = `${b.toUserId}-${b.fromUserId}`;

          // opposite balance exists
          if (map.has(key2)) {
            const existing = map.get(key2);

            // existing amount bigger
            if (existing.amount > b.amount) {
              existing.amount = existing.amount - b.amount;

              map.set(key2, existing);
            } else if (b.amount > existing.amount) {
              b.amount = b.amount - existing.amount;

              map.delete(key2);

              map.set(key1, b);
            } else {
              // equal -> cancel out
              map.delete(key2);
            }
          } else {
            map.set(key1, { ...b });
          }
        });

        // convert back to array
        const simplified = Array.from(map.values());

        console.log('SIMPLIFIED 👉', simplified);

        // only show balances involving current user
        this.balances = simplified.filter(
          (b: any) =>
            b.fromUserId === this.currentUserId ||
            b.toUserId === this.currentUserId,
        );

        this.loading = false;
      },

      error: () => {
        this.balances = [];
        this.loading = false;
      },
    });
  }

  isYouOwe(balance: any): boolean {
    return balance.fromUserId === this.currentUserId;
  }

  settle(balance: any) {
    this.settlingId = balance.id;

    const payload = {
      groupId: this.groupId,
      fromUserId: balance.fromUserId,
      toUserId: balance.toUserId,
      amount: balance.amount,
    };

    this.settleService.settle(payload).subscribe({
      next: () => {
        this.loadBalances();

        this.settlingId = null;
      },

      error: () => {
        this.settlingId = null;

        alert('Settlement failed');
      },
    });
  }
}
