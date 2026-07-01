import { Component, Input, OnChanges } from '@angular/core';
import { ReportService } from 'src/app/services/report.service';

@Component({
  selector: 'app-group-reports',
  templateUrl: './group-reports.component.html',
  styleUrls: ['./group-reports.component.css'],
})
export class GroupReportsComponent implements OnChanges {
  @Input() groupId!: string;

  reports: any[] = [];

  loading = false;

  constructor(private reportService: ReportService) {}

  ngOnChanges(): void {
    if (this.groupId) {
      this.loadReports();
    }
  }

  loadReports() {
    this.loading = true;

    this.reportService.getReport(this.groupId).subscribe({
      next: (res: any) => {
        console.log('REPORTS 👉', res);

        this.reports = res || [];

        this.loading = false;
      },

      error: () => {
        this.loading = false;
      },
    });
  }

  export(type: string) {
    this.reportService.exportReport(this.groupId, type).subscribe({
      next: (res) => {
        alert(res);
      },
    });
  }
}
