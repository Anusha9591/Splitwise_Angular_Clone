import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { GroupService } from 'src/app/services/group.service';

@Component({
  selector: 'app-group-header',
  templateUrl: './group-header.component.html',
  styleUrls: ['./group-header.component.css'],
})
export class GroupHeaderComponent {
  @Input() group: any;
  @Output() refresh = new EventEmitter<void>();
  currentUserId = localStorage.getItem('userId'); // or however you store it

  constructor(
    private router: Router,
    private groupService: GroupService,
  ) {}
  onRefresh() {
    this.refresh.emit();
  }
  ngOnInit() {
    this.currentUserId = localStorage.getItem('userId');

    console.log('OWNER ID 👉', this.group?.ownerId);
    console.log('CURRENT USER 👉', this.currentUserId);
  }

  get isAdmin(): boolean {
    const currentUserId = localStorage.getItem('userId');
    return String(this.group?.ownerId) === String(currentUserId);
  }
  leaveGroup() {
    this.groupService.leaveGroup(this.group.groupId).subscribe({
      next: () => {
        this.refresh.emit();
        alert('You left the group');
        this.router.navigate(['/dashboard']);
      },
    });
  }

  deleteGroup() {
    this.groupService.deleteGroup(this.group.groupId).subscribe({
      next: () => {
        alert('Group deleted');
        this.router.navigate(['/dashboard']);
      },
    });
  }
}
