import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GroupService } from '../../services/group.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  groups: any[] = [];

  // ✅ THESE WERE MISSING (CAUSE OF ERROR)
  showCreateBox = false;
  newGroupName = '';
  loading = false;

  constructor(
    private groupService: GroupService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadGroups();
  }

  loadGroups() {
    console.log('🔥 calling getAllGroups');

    this.groupService.getAllGroups().subscribe({
      next: (res: any) => {
        console.log('✅ API RESPONSE:', res);

        this.groups = res?.groups || [];

        console.log('📦 FINAL GROUPS:', this.groups);
      },
      error: (err) => {
        console.error('❌ API ERROR:', err);
        this.groups = [];
      },
    });
  }
  openGroup(groupId: string) {
    this.router.navigate(['/group', groupId]);
  }

  // ✅ THIS WAS MISSING (CAUSE OF ERROR)
  toggleCreateBox() {
    this.showCreateBox = !this.showCreateBox;
  }

  createGroup() {
    if (!this.newGroupName.trim()) return;

    this.loading = true;

    this.groupService.createGroup(this.newGroupName).subscribe({
      next: () => {
        this.loadGroups();
        this.newGroupName = '';
        this.showCreateBox = false;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
