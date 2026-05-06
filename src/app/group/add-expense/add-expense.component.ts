import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { ExpenseService } from 'src/app/services/expense.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-expense',
  templateUrl: './add-expense.component.html',
})
export class AddExpenseComponent implements OnInit {
  @Input() groupId!: string;
  @Input() members: any[] = [];
  @Output() refresh = new EventEmitter<void>();

  description: string = '';
  amount: number | null = null;
  paidBy: string | null = null;
  participants: string[] = [];

  constructor(
    private expenseService: ExpenseService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    // if navigated as page
    this.groupId = this.groupId || this.route.snapshot.paramMap.get('id')!;
  }

  // debug payer selection
  onPayerChange() {
    console.log('SELECTED PAIDBY 👉', this.paidBy);
  }

  // toggleParticipant(memberId: string, event: any) {
  //   if (event.target.checked) {
  //     this.participants.push(memberId);
  //   } else {
  //     this.participants = this.participants.filter((id) => id !== memberId);
  //   }

  //   console.log('PARTICIPANTS 👉', this.participants);
  // }

  toggleParticipant(memberId: string, event: any) {
    console.log('CLICKED MEMBER 👉', memberId);

    if (!memberId) return; // 🔥 safety fix

    if (event.target.checked) {
      this.participants.push(memberId);
    } else {
      this.participants = this.participants.filter((id) => id !== memberId);
    }

    console.log('PARTICIPANTS 👉', this.participants);
  }
  addExpense() {
    console.log('DESC 👉', this.description);
    console.log('AMOUNT 👉', this.amount);
    console.log('PAIDBY 👉', this.paidBy);

    // validation
    if (!this.description || !this.amount || !this.paidBy) {
      alert('Fill all fields');
      return;
    }

    const allParticipants = [...new Set([...this.participants, this.paidBy])];

    const payload = {
      amount: this.amount,
      description: this.description,
      payerId: this.paidBy,
      splitType: 'EQUAL',
      splits: allParticipants.map((id) => ({
        userId: id,
      })),
    };

    console.log('PAYLOAD 👉', payload);

    this.expenseService.createExpense(this.groupId, payload).subscribe({
      next: () => {
        this.description = '';
        this.amount = null;
        this.paidBy = '';
        this.participants = [];

        this.refresh.emit();
      },
      error: (err) => console.error('ERROR 👉', err),
    });
  }

  //debug
  onPaidByChange(value: string) {
    console.log('PAIDBY UPDATED 👉', value);
    this.paidBy = value;
  }
}
