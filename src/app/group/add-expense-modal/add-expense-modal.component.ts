import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ExpenseService } from 'src/app/services/expense.service';

@Component({
  selector: 'app-add-expense-modal',
  templateUrl: './add-expense-modal.component.html',
  styleUrls: ['./add-expense-modal.component.css'],
})
export class AddExpenseModalComponent {
  @Input() groupId!: string;
  @Input() members: any[] = [];
  @Input() visible = false;

  @Output() closeModal = new EventEmitter<void>();
  @Output() refresh = new EventEmitter<void>();

  description = '';
  amount!: number;
  paidBy!: string;
  participants: string[] = [];

  constructor(private expenseService: ExpenseService) {}

  close() {
    this.closeModal.emit();
  }

  toggleParticipant(id: string) {
    if (this.participants.includes(id)) {
      this.participants = this.participants.filter((x) => x !== id);
    } else {
      this.participants.push(id);
    }

    console.log('UPDATED PARTICIPANTS 👉', this.participants);
  }
  submit() {
    console.log('SUBMIT CLICKED');

    console.log('DESCRIPTION 👉', this.description);
    console.log('AMOUNT 👉', this.amount);
    console.log('PAIDBY 👉', this.paidBy);
    console.log('PARTICIPANTS 👉', this.participants);
    console.log('MEMBERS 👉', this.members);

    if (!this.description || !this.amount || !this.paidBy) {
      console.log('VALIDATION FAILED');
      alert('Fill all fields');
      return;
    }

    const splits = [...new Set([...this.participants, this.paidBy])];

    console.log('SPLITS 👉', splits);

    const payload = {
      amount: this.amount,
      description: this.description,
      payerId: this.paidBy,
      splitType: 'EQUAL',
      splits: splits.map((id) => ({
        userId: id,
      })),
    };

    console.log('FINAL PAYLOAD 👉', payload);

    this.expenseService.createExpense(this.groupId, payload).subscribe({
      next: (res) => {
        console.log('SUCCESS RESPONSE 👉', res);

        alert('Expense Added Successfully');

        this.refresh.emit();

        this.close();
      },

      error: (err) => {
        console.error('API ERROR 👉', err);

        alert('Expense API Failed');
      },
    });
  }
}
