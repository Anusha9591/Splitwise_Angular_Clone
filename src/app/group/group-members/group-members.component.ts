import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { GroupService } from '../../services/group.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-group-members',
  templateUrl: './group-members.component.html',
  styleUrls: ['./group-members.component.css'],
})
export class GroupMembersComponent {
  @Input() groupId!: string;
  @Input() members: any[] = [];
  @Input() ownerId!: string; // 🔥 ADD THIS
  @Output() refresh = new EventEmitter<void>();
  searchQuery = '';
  searchResults: any[] = [];
  showDropdown = false;
  @ViewChild('searchInput') searchInput!: ElementRef;
  constructor(
    private groupService: GroupService,
    private userService: UserService,
  ) {}

  ngOnChanges() {
    console.log('INPUT MEMBERS 👉', this.members);
    console.log('OWNER ID 👉', this.ownerId);
  }
  // 🔍 SEARCH
  onSearchChange() {
    if (!this.searchQuery.trim()) {
      this.searchResults = [];
      this.showDropdown = false;
      return;
    }

    this.userService.searchUsers(this.searchQuery).subscribe((res: any) => {
      console.log('SEARCH RES 👉', res);

      const existingIds = this.members.map((m) => m.memberId);

      this.searchResults = res.filter(
        (u: any) => !existingIds.includes(u.userId),
      );

      this.showDropdown = true;
    });
  }

  // addMember(user: any) {
  //   this.groupService.addMember(this.groupId, user.email).subscribe({
  //     next: () => {
  //       // 🔥 reload FULL group (correct way)
  //       this.groupService.getGroup(this.groupId).subscribe((res: any) => {
  //         this.members = res.groupMembers || [];
  //       });
  //       this.refresh.emit();
  //       this.searchQuery = '';
  //       this.searchResults = [];
  //       this.showDropdown = false;
  //     },
  //   });
  // }

  @Output() memberChanged = new EventEmitter<void>();

  // addMember(user: any) {
  //   this.groupService.addMember(this.groupId, user.email).subscribe({
  //     next: (res) => {
  //       console.log('SUCCESS 👉', res);

  //       // ✅ NOW THIS WILL EXECUTE
  //       this.searchQuery = '';
  //       this.searchResults = [];
  //       this.showDropdown = false;

  //       this.memberChanged.emit();
  //     },
  //     error: (err) => {
  //       console.error('ERROR 👉', err);
  //     },
  //   });
  // }

  addMember(user: any) {
    console.log('ADDING 👉', user);

    this.groupService.addMember(this.groupId, user.email).subscribe({
      next: (res) => {
        console.log('SUCCESS 👉', res);
        this.refresh.emit();
        // ✅ clear UI
        this.searchQuery = '';
        this.searchResults = [];
        this.showDropdown = false;

        // ✅ refresh parent
        this.memberChanged.emit();
      },
      error: (err) => {
        console.error('ERROR 👉', err);
      },
    });
  }

  afterAddSuccess(user: any) {
    // ✅ clear input
    this.searchQuery = '';

    // ✅ clear dropdown
    this.searchResults = [];
    this.showDropdown = false;

    // ✅ notify parent
    this.memberChanged.emit();
  }

  // 🔄 REFRESH
  // refreshMembers() {
  //   this.groupService.getGroup(this.groupId).subscribe((res: any) => {
  //     this.members = res.groupMembers || [];
  //   });
  // }
  refreshMembers() {
    this.groupService.getMembers(this.groupId).subscribe((res: any) => {
      this.members = res;
    });
  }

  // ❌ REMOVE
  removeMember(groupMemberId: string) {
    this.groupService.removeMember(groupMemberId, this.groupId).subscribe({
      next: () => {
        this.refresh.emit();
        this.members = this.members.filter(
          (m) => m.groupMemberId !== groupMemberId,
        );
      },
    });
  }
}
