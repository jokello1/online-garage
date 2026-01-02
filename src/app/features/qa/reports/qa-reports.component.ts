import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-qa-reports',
  templateUrl: './qa-reports.component.html',
  styleUrls: ['./qa-reports.component.scss'],
  standalone: false
})
export class QaReportsComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  monthlyTrend = [65, 70, 68, 75, 80, 78, 85, 82, 88, 90, 87, 92];

  constructor(private authService: AuthService) {
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.user = currentUser;
    }
  }

  ngOnInit(): void {}

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
