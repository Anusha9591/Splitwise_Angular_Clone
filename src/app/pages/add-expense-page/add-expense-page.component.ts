import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GroupService } from 'src/app/services/group.service';

@Component({
  selector: 'app-add-expense-page',
  templateUrl: './add-expense-page.component.html',
  styleUrls: ['./add-expense-page.component.css'],
})
export class AddExpensePageComponent implements OnInit {
  groupId!: string;
  members: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private groupService: GroupService,
  ) {}

  ngOnInit() {
    this.groupId = this.route.snapshot.paramMap.get('id')!;

    this.groupService.getMembers(this.groupId).subscribe((res: any) => {
      this.members = res || [];
    });
  }

  refreshAfterAdd() {
    // optional later
  }
}
