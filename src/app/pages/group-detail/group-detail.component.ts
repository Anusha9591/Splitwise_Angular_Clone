import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GroupService } from '../../services/group.service';
import { ExpenseService } from '../../services/expense.service';

@Component({
  selector: 'app-group-detail',
  templateUrl: './group-detail.component.html',
  styleUrls: ['./group-detail.component.css'],
})
export class GroupDetailComponent implements OnInit {
  groupId!: string;
  group: any;
  expenses: any[] = [];
  members: any[] = [];
  activeTab: string = 'expenses';
  showExpenseModal = false;
  searchText = '';
  currentPage: number = 0;
  pageSize: number = 5;
  constructor(
    private route: ActivatedRoute,
    private groupService: GroupService,
    private expenseService: ExpenseService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.groupId = this.route.snapshot.paramMap.get('id')!;
    this.loadAll();
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  goToAddExpense() {
    this.router.navigate(['/group', this.groupId, 'add-expense']);
  }

  onMembersUpdated() {
    console.log('REFRESHING GROUP 🔄');

    this.loadGroup(); // 🔥 THIS IS THE KEY
  }

  loadAll() {
    this.loadGroup();
    this.loadExpenses();
  }

  // loadGroup() {
  //   this.groupService.getGroup(this.groupId).subscribe((res: any) => {
  //     console.log('FULL GROUP 👉', res);

  //     this.group = res;
  //     this.members = res.groupMembers || [];

  //     console.log('MEMBERS 👉', this.members); // 🔥 IMPORTANT
  //   });
  // }

  // loadGroup() {
  //   this.groupService.getGroup(this.groupId).subscribe((res: any) => {
  //     console.log('UPDATED GROUP 👉', res);

  //     this.group = res;
  //     this.members = res.groupMembers || [];
  //   });
  // }
  loadGroup() {
    this.groupService.getGroup(this.groupId).subscribe((res: any) => {
      this.group = res;

      // 🔥 NORMALIZE HERE
      this.members = (res.groupMembers || []).map((m: any) => ({
        memberId: m.memberId || m.groupMemberId,
        username: m.username,
        email: m.email,
      }));

      console.log('NORMALIZED MEMBERS 👉', this.members);
    });
  }
  // loadExpenses() {
  //   this.expenseService.getExpenses(this.groupId).subscribe({
  //     next: (res: any) => (this.expenses = res || []),
  //     error: () => (this.expenses = []),
  //   });
  // }

  searchExpenses() {
    this.currentPage = 0;
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenseService
      .getExpenses(
        this.groupId,
        this.currentPage,
        this.pageSize,
        this.searchText,
      )
      .subscribe({
        next: (res: any) => (this.expenses = res || []),
        error: () => (this.expenses = []),
      });
  }

  refreshGroup() {
    this.loadGroup();
  }

  openExpenseModal() {
    this.showExpenseModal = true;
  }
}
