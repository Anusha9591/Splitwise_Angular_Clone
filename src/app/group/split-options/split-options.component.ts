// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { GroupService } from 'src/app/services/group.service';
// import { SplitStateService } from 'src/app/services/split-state.service';

// @Component({
//   selector: 'app-split-options',
//   templateUrl: './split-options.component.html',
//   styleUrls: ['./split-options.component.css'],
// })
// export class SplitOptionsComponent implements OnInit {
//   groupId!: string;

//   members: any[] = [];

//   activeTab: string = 'equal';

//   totalAmount: number = 0;

//   unequalSplits: any = {};

//   percentageSplits: any = {};

//   includedMembers: string[] = [];

//   constructor(
//     private route: ActivatedRoute,
//     private router: Router,
//     private groupService: GroupService,
//     private splitState: SplitStateService,
//   ) {}

//   ngOnInit(): void {
//     this.groupId = this.route.snapshot.paramMap.get('id')!;

//     // optional amount from query params
//     this.totalAmount = Number(this.route.snapshot.queryParamMap.get('amount'));

//     this.loadMembers();
//   }

//   loadMembers() {
//     this.groupService.getMembers(this.groupId).subscribe((res: any) => {
//       this.members = (res || []).map((m: any) => ({
//         groupMemberId: m.groupMemberId,
//         memberId: m.memberId,
//         username: m.username,
//         email: m.email,
//       }));

//       // default include all
//       this.includedMembers = this.members.map((m: any) => m.memberId);
//     });
//   }

//   setTab(tab: string) {
//     this.activeTab = tab;
//   }

//   goBack() {
//     this.router.navigate(['/group', this.groupId, 'add-expense']);
//   }

//   toggleEqualMember(memberId: string, event: any) {
//     if (event.target.checked) {
//       this.includedMembers.push(memberId);
//     } else {
//       this.includedMembers = this.includedMembers.filter(
//         (id) => id !== memberId,
//       );
//     }
//   }

//   updateUnequal(memberId: string, value: any) {
//     this.unequalSplits[memberId] = Number(value);
//   }

//   updatePercentage(memberId: string, value: any) {
//     this.percentageSplits[memberId] = Number(value);
//   }

//   getEqualAmount(): number {
//     if (!this.includedMembers.length) return 0;

//     return this.totalAmount / this.includedMembers.length;
//   }

//   getTotalPercentage(): number {
//     return (Object.values(this.percentageSplits) as number[]).reduce(
//       (sum, value) => sum + Number(value || 0),
//       0,
//     );
//   }

//   saveSplit() {
//     // EQUAL
//     if (this.activeTab === 'equal') {
//       this.splitState.splitType = 'EQUAL';

//       this.splitState.equalMembers = this.includedMembers;
//     }

//     // UNEQUAL
//     if (this.activeTab === 'unequal') {
//       const total = this.getUnequalTotal();

//       // if (total !== this.totalAmount) {
//       if (Math.round(total) !== Math.round(this.totalAmount)) {
//         alert(
//           `Split total ₹${total} must equal expense amount ₹${this.totalAmount}`,
//         );

//         return;
//       }

//       this.splitState.splitType = 'EXACT';

//       this.splitState.unequalSplits = this.unequalSplits;
//     }

//     // PERCENTAGE

//     if (this.activeTab === 'percentage') {
//       if (Math.round(this.getTotalPercentage()) !== 100) {
//         alert('Percentage total must equal 100');
//         return;
//       }

//       this.splitState.splitType = 'PERCENTAGE';

//       this.splitState.percentageSplits = this.percentageSplits;
//     }
//     console.log('ACTIVE TAB 👉', this.activeTab);

//     console.log('PERCENTAGE SPLITS 👉', this.percentageSplits);

//     console.log('UNEQUAL SPLITS 👉', this.unequalSplits);

//     console.log('EQUAL MEMBERS 👉', this.includedMembers);
//     console.log('SPLIT STATE 👉', this.splitState);
//     console.log('NAVIGATING BACK 🔥');

//     this.router.navigate(['/group', this.groupId, 'add-expense']);
//   }
//   getUnequalTotal(): number {
//     const values = Object.values(this.unequalSplits) as number[];

//     return values.reduce((sum, value) => {
//       return sum + Number(value || 0);
//     }, 0);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GroupService } from 'src/app/services/group.service';
import { SplitStateService } from 'src/app/services/split-state.service';

@Component({
  selector: 'app-split-options',
  templateUrl: './split-options.component.html',
  styleUrls: ['./split-options.component.css'],
})
export class SplitOptionsComponent implements OnInit {
  groupId!: string;

  members: any[] = [];

  activeTab: string = 'equal';

  totalAmount: number = 0;

  unequalSplits: any = {};

  percentageSplits: any = {};

  includedMembers: string[] = [];

  // VALIDATION FLAGS
  unequalError = '';
  percentageError = '';
  equalError = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private groupService: GroupService,
    private splitState: SplitStateService,
  ) {}

  ngOnInit(): void {
    this.groupId = this.route.snapshot.paramMap.get('id')!;

    this.totalAmount = Number(this.route.snapshot.queryParamMap.get('amount'));

    this.loadMembers();
  }

  loadMembers() {
    this.groupService.getMembers(this.groupId).subscribe((res: any) => {
      this.members = (res || []).map((m: any) => ({
        groupMemberId: m.groupMemberId,
        memberId: m.memberId,
        username: m.username,
        email: m.email,
      }));

      this.includedMembers = this.members.map((m: any) => m.memberId);
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;

    // clear errors on tab switch
    this.unequalError = '';
    this.percentageError = '';
    this.equalError = '';
  }

  goBack() {
    this.router.navigate(['/group', this.groupId, 'add-expense']);
  }

  toggleEqualMember(memberId: string, event: any) {
    if (event.target.checked) {
      this.includedMembers.push(memberId);
    } else {
      this.includedMembers = this.includedMembers.filter(
        (id) => id !== memberId,
      );
    }
  }

  updateUnequal(memberId: string, value: any) {
    this.unequalSplits[memberId] = Number(value);
  }

  updatePercentage(memberId: string, value: any) {
    this.percentageSplits[memberId] = Number(value);
  }

  getEqualAmount(): number {
    if (!this.includedMembers.length) return 0;

    return this.totalAmount / this.includedMembers.length;
  }

  getUnequalTotal(): number {
    const values = Object.values(this.unequalSplits) as number[];

    return values.reduce((sum: number, value: number) => {
      return sum + Number(value || 0);
    }, 0);
  }

  getTotalPercentage(): number {
    const values = Object.values(this.percentageSplits) as number[];

    return values.reduce((sum: number, value: number) => {
      return sum + Number(value || 0);
    }, 0);
  }

  saveSplit() {
    this.equalError = '';
    this.unequalError = '';
    this.percentageError = '';

    // =========================
    // EQUAL
    // =========================
    if (this.activeTab === 'equal') {
      if (this.includedMembers.length === 0) {
        this.equalError = 'Select at least one member';
        return;
      }

      this.splitState.splitType = 'EQUAL';

      this.splitState.equalMembers = this.includedMembers;
    }

    // =========================
    // UNEQUAL
    // =========================
    if (this.activeTab === 'unequal') {
      const total: number = this.getUnequalTotal();

      if (total <= 0) {
        this.unequalError = 'Enter split amounts';
        return;
      }

      if (Math.round(total) !== Math.round(this.totalAmount)) {
        this.unequalError = `Split total ₹${total} must equal ₹${this.totalAmount}`;
        return;
      }

      this.splitState.splitType = 'EXACT';

      this.splitState.unequalSplits = this.unequalSplits;
    }

    // =========================
    // PERCENTAGE
    // =========================
    if (this.activeTab === 'percentage') {
      const total: number = this.getTotalPercentage();

      if (total <= 0) {
        this.percentageError = 'Enter percentages';
        return;
      }

      if (Math.round(total) !== 100) {
        this.percentageError = 'Percentage total must equal 100%';
        return;
      }

      this.splitState.splitType = 'PERCENTAGE';

      this.splitState.percentageSplits = this.percentageSplits;
    }

    console.log('ACTIVE TAB 👉', this.activeTab);

    console.log('PERCENTAGE SPLITS 👉', this.percentageSplits);

    console.log('UNEQUAL SPLITS 👉', this.unequalSplits);

    console.log('EQUAL MEMBERS 👉', this.includedMembers);

    console.log('SPLIT STATE 👉', this.splitState);

    console.log('NAVIGATING BACK 🔥');

    this.router.navigate(['/group', this.groupId, 'add-expense']);
  }
}
