import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WorkshopDashboardComponent } from './dashboard/workshop-dashboard.component';
import { WorkshopRequestsComponent } from './requests/workshop-requests.component';
import { QuoteSubmissionComponent } from './quotes/quote-submission/quote-submission.component';
import { ActiveJobsComponent } from './jobs/active-jobs/active-jobs.component';

const routes: Routes = [
  { path: 'dashboard', component: WorkshopDashboardComponent },
  { path: 'requests', component: WorkshopRequestsComponent },
  { path: 'quotes', component: QuoteSubmissionComponent },
  { path: 'jobs', component: ActiveJobsComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkshopRoutingModule { }