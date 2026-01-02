import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QaRoutingModule } from './qa-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { QaDashboardComponent } from './dashboard/qa-dashboard.component';
import { VerificationListComponent } from './verification/verification-list/verification-list.component';
import { QaReportsComponent } from './reports/qa-reports.component';
import { WorkshopManagementComponent } from './workshops/workshop-management/workshop-management.component';

@NgModule({
  declarations: [
    QaDashboardComponent,
    VerificationListComponent,
    QaReportsComponent,
    WorkshopManagementComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    QaRoutingModule,
    SharedModule
  ]
})
export class QaModule { }
