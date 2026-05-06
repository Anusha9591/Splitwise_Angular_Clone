import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GroupService {
  constructor(private http: HttpClient) {}

  // ✅ CREATE GROUP
  createGroup(groupName: string) {
    return this.http.post(
      'http://localhost:8080/api/v1/group/create',
      { groupName },
      { responseType: 'text' },
    );
  }

  getAllGroups() {
    return this.http.get('http://localhost:8080/api/v1/group');
  }

  // ✅ GET SINGLE GROUP
  getGroup(groupId: string): Observable<any> {
    return this.http.get(`http://localhost:8080/api/v1/group/${groupId}`);
  }

  // ✅ DELETE GROUP
  deleteGroup(groupId: string): Observable<any> {
    return this.http.delete(
      `http://localhost:8080/api/v1/group/delete?groupId=${groupId}`,
      { responseType: 'text' },
    );
  }

  // ✅ ADD MEMBER
  // addMember(groupId: string, email: string) {
  //   return this.http.post(
  //     `http://localhost:8080/api/v1/group/add-member/${groupId}`,
  //     null,
  //     {
  //       params: { email },
  //     },
  //   );
  // }

  addMember(groupId: string, email: string) {
    return this.http.post(
      `http://localhost:8080/api/v1/group/add-member/${groupId}?email=${email}`,
      null,
      {
        responseType: 'text' as const,
      },
    );
  }

  // ✅ GET MEMBERS
  getMembers(groupId: string): Observable<any> {
    return this.http.get(
      `http://localhost:8080/api/v1/group/${groupId}/members`,
    );
  }

  // ✅ REMOVE MEMBER
  removeMember(groupMemberId: string, groupId: string): Observable<any> {
    return this.http.delete(
      `http://localhost:8080/api/v1/group/remove-member/${groupMemberId}?groupId=${groupId}`,
      { responseType: 'text' },
    );
  }

  leaveGroup(groupId: string) {
    return this.http.delete(
      `http://localhost:8080/api/v1/group/leave/${groupId}`,
      { responseType: 'text' },
    );
  }
}
