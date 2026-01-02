import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QaDashboardComponent } from './dashboard/qa-dashboard.component';
import { VerificationListComponent } from './verification/verification-list/verification-list.component';
import { QaReportsComponent } from './reports/qa-reports.component';
import { WorkshopManagementComponent } from './workshops/workshop-management/workshop-management.component';

const routes: Routes = [
  { path: 'dashboard', component: QaDashboardComponent },
  { path: 'verification', component: VerificationListComponent },
  { path: 'reports', component: QaReportsComponent },
  { path: 'workshops', component: WorkshopManagementComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QaRoutingModule { }