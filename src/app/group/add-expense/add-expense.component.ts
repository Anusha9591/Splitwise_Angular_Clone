// new

// import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { Location } from '@angular/common';
// import { ExpenseService } from 'src/app/services/expense.service';
// import { SplitStateService } from 'src/app/services/split-state.service';

// @Component({
//   selector: 'app-add-expense',
//   templateUrl: './add-expense.component.html',
//   styleUrls: ['./add-expense.component.css'],
// })
// export class AddExpenseComponent implements OnInit {
//   @Input() groupId!: string;
//   @Input() members: any[] = [];
//   @Output() refresh = new EventEmitter<void>();

//   description = '';
//   amount: number | null = null;
//   paidBy: string | null = null;
//   participants: string[] = [];

//   showPaidByDropdown = false;
//   showSplitDropdown = false;

//   splitType = 'EQUAL';
//   splitTypeLabel = 'equally';
//   selectedPayerName = 'you';
//   constructor(
//     private expenseService: ExpenseService,
//     private route: ActivatedRoute,
//     private router: Router,
//     private location: Location,

//     private splitState: SplitStateService,
//   ) {}

//   ngOnInit() {
//     this.groupId = this.groupId || this.route.snapshot.paramMap.get('id')!;

//     // restore previous state
//     this.description = this.splitState.description || '';

//     this.amount = this.splitState.amount || null;

//     this.paidBy = this.splitState.paidBy || null;

//     this.splitType = this.splitState.splitType || 'EQUAL';

//     if (this.splitType === 'EQUAL') {
//       this.participants = this.splitState.equalMembers;
//     }

//     // payer label restore
//     const payer = this.members.find((m) => m.memberId === this.paidBy);

//     if (payer) {
//       this.selectedPayerName = payer.username;
//     }
//   }

//   goBack() {
//     this.location.back();
//   }

//   togglePaidByDropdown() {
//     this.showPaidByDropdown = !this.showPaidByDropdown;
//     this.showSplitDropdown = false;
//   }

//   toggleSplitDropdown() {
//     this.showSplitDropdown = !this.showSplitDropdown;
//     this.showPaidByDropdown = false;
//   }

//   selectPaidBy(member: any) {
//     this.paidBy = member.memberId;
//     this.showPaidByDropdown = false;
//   }

//   getPaidByName(): string {
//     const member = this.members.find((m) => m.memberId === this.paidBy);
//     return member?.username || 'You';
//   }

//   selectSplitType(type: string) {
//     this.splitType = type;

//     if (type === 'EQUAL') {
//       this.splitTypeLabel = 'equally';
//     } else if (type === 'UNEQUAL') {
//       this.splitTypeLabel = 'unequally';
//     } else {
//       this.splitTypeLabel = 'by percentage';
//     }

//     this.showSplitDropdown = false;
//   }

//   toggleMember(memberId: string) {
//     if (this.participants.includes(memberId)) {
//       this.participants = this.participants.filter((id) => id !== memberId);
//     } else {
//       this.participants.push(memberId);
//     }
//   }

//   addExpense() {
//     console.log('🔥 ADD EXPENSE CLICKED');

//     if (!this.description || !this.amount || !this.paidBy) {
//       alert('Fill all fields');
//       return;
//     }

//     let splits: any[] = [];

//     // ✅ DEFAULT EQUAL SPLIT
//     // if user never opened split-options page
//     if (!this.splitState.splitType || this.splitState.splitType === 'EQUAL') {
//       const equalMembers = this.splitState.equalMembers?.length
//         ? this.splitState.equalMembers
//         : this.members.map((m: any) => m.memberId);

//       splits = equalMembers.map((id: string) => ({
//         userId: id,
//       }));
//     }

//     // ✅ UNEQUAL
//     if (this.splitState.splitType === 'EXACT') {
//       splits = Object.entries(this.splitState.unequalSplits || {}).map(
//         ([userId, amount]) => ({
//           userId,
//           amount,
//         }),
//       );
//     }

//     // ✅ PERCENTAGE
//     // PERCENTAGE
//     if (this.splitState.splitType === 'PERCENTAGE') {
//       splits = Object.entries(this.splitState.percentageSplits).map(
//         ([userId, percentage]) => ({
//           userId,
//           percentage: Number(percentage),
//         }),
//       );
//     }

//     const payload = {
//       amount: this.amount,
//       description: this.description,
//       payerId: this.paidBy,
//       splitType: this.splitState.splitType || 'EQUAL',
//       splits,
//     };

//     console.log('FINAL PAYLOAD 👉', payload);

//     this.expenseService.createExpense(this.groupId, payload).subscribe({
//       next: () => {
//         console.log('✅ EXPENSE CREATED');

//         this.splitState.clear();

//         this.router.navigate(['/group', this.groupId]);
//       },

//       error: (err) => {
//         console.error('❌ ERROR', err);
//       },
//     });
//   }

//   openPayerSheet() {
//     const selected = prompt(this.members.map((m) => m.username).join('\n'));

//     const found = this.members.find(
//       (m) => m.username.toLowerCase() === selected?.toLowerCase(),
//     );

//     if (found) {
//       this.paidBy = found.memberId;
//       this.selectedPayerName = found.username;
//     }
//   }

//   goToSplitOptions() {
//     this.splitState.description = this.description;

//     this.splitState.amount = this.amount;

//     this.splitState.paidBy = this.paidBy;

//     this.router.navigate(['/group', this.groupId, 'split-options'], {
//       queryParams: {
//         amount: this.amount || 0,
//       },
//     });
//   }

//   onPayerSelected(memberId: string) {
//     const found = this.members.find((m) => m.memberId === memberId);

//     if (found) {
//       this.selectedPayerName = found.username;
//       this.paidBy = found.memberId;
//     }

//     console.log('SELECTED PAYER 👉', found);
//   }
// }
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { ExpenseService } from 'src/app/services/expense.service';
import { SplitStateService } from 'src/app/services/split-state.service';

@Component({
  selector: 'app-add-expense',
  templateUrl: './add-expense.component.html',
  styleUrls: ['./add-expense.component.css'],
})
export class AddExpenseComponent implements OnInit {
  @Input() groupId!: string;
  @Input() members: any[] = [];
  @Output() refresh = new EventEmitter<void>();

  description = '';
  amount: number | null = null;
  paidBy: string | null = null;
  participants: string[] = [];

  showPaidByDropdown = false;
  showSplitDropdown = false;

  splitType = 'EQUAL';
  splitTypeLabel = 'equally';
  selectedPayerName = 'you';

  // VALIDATION ERRORS
  descriptionError = '';
  amountError = '';
  payerError = '';
  splitError = '';

  constructor(
    private expenseService: ExpenseService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private splitState: SplitStateService,
  ) {}

  ngOnInit() {
    this.groupId = this.groupId || this.route.snapshot.paramMap.get('id')!;

    // restore previous state
    this.description = this.splitState.description || '';

    this.amount = this.splitState.amount || null;

    this.paidBy = this.splitState.paidBy || null;

    this.splitType = this.splitState.splitType || 'EQUAL';

    if (this.splitType === 'EQUAL') {
      this.participants = this.splitState.equalMembers;
    }

    // payer label restore
    const payer = this.members.find((m) => m.memberId === this.paidBy);

    if (payer) {
      this.selectedPayerName = payer.username;
    }
  }

  goBack() {
    this.location.back();
  }

  togglePaidByDropdown() {
    this.showPaidByDropdown = !this.showPaidByDropdown;
    this.showSplitDropdown = false;
  }

  toggleSplitDropdown() {
    this.showSplitDropdown = !this.showSplitDropdown;
    this.showPaidByDropdown = false;
  }

  selectPaidBy(member: any) {
    this.paidBy = member.memberId;
    this.showPaidByDropdown = false;
  }

  getPaidByName(): string {
    const member = this.members.find((m) => m.memberId === this.paidBy);
    return member?.username || 'You';
  }

  selectSplitType(type: string) {
    this.splitType = type;

    if (type === 'EQUAL') {
      this.splitTypeLabel = 'equally';
    } else if (type === 'UNEQUAL') {
      this.splitTypeLabel = 'unequally';
    } else {
      this.splitTypeLabel = 'by percentage';
    }

    this.showSplitDropdown = false;
  }

  toggleMember(memberId: string) {
    if (this.participants.includes(memberId)) {
      this.participants = this.participants.filter((id) => id !== memberId);
    } else {
      this.participants.push(memberId);
    }
  }

  addExpense() {
    console.log('🔥 ADD EXPENSE CLICKED');

    // RESET ERRORS
    this.descriptionError = '';
    this.amountError = '';
    this.payerError = '';
    this.splitError = '';

    let hasError = false;

    // DESCRIPTION VALIDATION
    if (!this.description || !this.description.trim()) {
      this.descriptionError = 'Description is required';
      hasError = true;
    }

    // AMOUNT VALIDATION
    if (!this.amount || this.amount <= 0) {
      this.amountError = 'Enter valid amount';
      hasError = true;
    }

    // PAYER VALIDATION
    if (!this.paidBy) {
      this.payerError = 'Select who paid';
      hasError = true;
    }

    // EXACT VALIDATION
    if (this.splitState.splitType === 'EXACT') {
      const total = Object.values(this.splitState.unequalSplits || {})
        .map((v: any) => Number(v || 0))
        .reduce((a: number, b: number) => a + b, 0);

      if (Math.round(total) !== Math.round(this.amount || 0)) {
        this.splitError = 'Split total must equal expense amount';
        hasError = true;
      }
    }

    // PERCENTAGE VALIDATION
    if (this.splitState.splitType === 'PERCENTAGE') {
      const total = Object.values(this.splitState.percentageSplits || {})
        .map((v: any) => Number(v || 0))
        .reduce((a: number, b: number) => a + b, 0);

      if (Math.round(total) !== 100) {
        this.splitError = 'Percentage total must equal 100';
        hasError = true;
      }
    }

    if (hasError) {
      return;
    }

    let splits: any[] = [];

    // DEFAULT EQUAL SPLIT
    if (!this.splitState.splitType || this.splitState.splitType === 'EQUAL') {
      const equalMembers = this.splitState.equalMembers?.length
        ? this.splitState.equalMembers
        : this.members.map((m: any) => m.memberId);

      splits = equalMembers.map((id: string) => ({
        userId: id,
      }));
    }

    // EXACT
    if (this.splitState.splitType === 'EXACT') {
      splits = Object.entries(this.splitState.unequalSplits || {}).map(
        ([userId, amount]) => ({
          userId,
          amount,
        }),
      );
    }

    // PERCENTAGE
    if (this.splitState.splitType === 'PERCENTAGE') {
      splits = Object.entries(this.splitState.percentageSplits).map(
        ([userId, percentage]) => ({
          userId,
          percentage: Number(percentage),
        }),
      );
    }

    const payload = {
      amount: this.amount,
      description: this.description,
      payerId: this.paidBy,
      splitType: this.splitState.splitType || 'EQUAL',
      splits,
    };

    console.log('FINAL PAYLOAD 👉', payload);

    this.expenseService.createExpense(this.groupId, payload).subscribe({
      next: () => {
        console.log('✅ EXPENSE CREATED');

        this.splitState.clear();

        this.router.navigate(['/group', this.groupId]);
      },

      error: (err) => {
        console.error('❌ ERROR', err);
      },
    });
  }

  openPayerSheet() {
    const selected = prompt(this.members.map((m) => m.username).join('\n'));

    const found = this.members.find(
      (m) => m.username.toLowerCase() === selected?.toLowerCase(),
    );

    if (found) {
      this.paidBy = found.memberId;
      this.selectedPayerName = found.username;
    }
  }

  goToSplitOptions() {
    this.splitState.description = this.description;

    this.splitState.amount = this.amount;

    this.splitState.paidBy = this.paidBy;

    this.router.navigate(['/group', this.groupId, 'split-options'], {
      queryParams: {
        amount: this.amount || 0,
      },
    });
  }

  onPayerSelected(memberId: string) {
    const found = this.members.find((m) => m.memberId === memberId);

    if (found) {
      this.selectedPayerName = found.username;
      this.paidBy = found.memberId;
    }

    console.log('SELECTED PAYER 👉', found);
  }
}
