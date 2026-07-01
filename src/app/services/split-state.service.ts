import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SplitStateService {
  // split type
  splitType: string = 'EQUAL';

  // equal
  equalMembers: string[] = [];

  // unequal
  unequalSplits: any = {};

  // percentage
  percentageSplits: any = {};

  // 🔥 ADD THESE
  description: string = '';

  amount: number | null = null;

  paidBy: string | null = null;

  clear() {
    this.splitType = 'EQUAL';

    this.equalMembers = [];

    this.unequalSplits = {};

    this.percentageSplits = {};

    // 🔥 CLEAR
    this.description = '';

    this.amount = null;

    this.paidBy = null;
  }
}
