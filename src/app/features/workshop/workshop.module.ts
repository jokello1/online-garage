import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { WorkshopRoutingModule } from './workshop-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { WorkshopDashboardComponent } from './dashboard/workshop-dashboard.component';
import { WorkshopRequestsComponent } from './requests/workshop-requests.component';
import { QuoteSubmissionComponent } from './quotes/quote-submission/quote-submission.component';
import { ActiveJobsComponent } from './jobs/active-jobs/active-jobs.component';

@NgModule({
  declarations: [
    WorkshopDashboardComponent,
    WorkshopRequestsComponent,
    QuoteSubmissionComponent,
    ActiveJobsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    WorkshopRoutingModule,
    SharedModule
  ]
})
export class WorkshopModule { }

