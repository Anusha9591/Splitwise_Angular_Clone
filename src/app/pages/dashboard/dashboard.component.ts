// import { Component, OnInit } from '@angular/core';
// import { GroupService } from '../../services/group.service';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-dashboard',
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css'],
// })
// export class DashboardComponent implements OnInit {
//   groups: any[] = [];

//   summary = {
//     totalGroups: 0,
//   };

//   constructor(
//     private groupService: GroupService,
//     private router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.loadGroups();
//   }

//   loadGroups() {
//     this.groupService.getAllGroups().subscribe({
//       next: (res: any) => {
//         // IMPORTANT: backend gives "groups"
//         this.groups = res?.groups || [];

//         this.summary.totalGroups = this.groups.length;
//       },
//       error: (err) => {
//         console.error('Dashboard error:', err);
//         this.groups = [];
//       },
//     });
//   }

//   openGroup(groupId: string) {
//     this.router.navigate(['/group', groupId]);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { GroupService } from '../../services/group.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  groups: any[] = [];
  loading = false;

  constructor(
    private groupService: GroupService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadGroups();
  }

  loadGroups() {
    this.loading = true;

    this.groupService.getAllGroups().subscribe({
      next: (res: any) => {
        console.log('Dashboard groups:', res);

        this.groups = res?.groups || [];

        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.groups = [];
        this.loading = false;
      },
    });
  }

  openGroup(groupId: string) {
    this.router.navigate(['/group', groupId]);
  }
}
