import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { OwnerRoutingModule } from './owner-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { OwnerDashboardComponent } from './dashboard/owner-dashboard.component';
import { VehicleListComponent } from './vehicles/vehicle-list/vehicle-list.component';
import { VehicleFormComponent } from './vehicles/vehicle-form/vehicle-form.component';

@NgModule({
  declarations: [
    OwnerDashboardComponent,
    VehicleListComponent,
    VehicleFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    OwnerRoutingModule,
    SharedModule
  ]
})
export class OwnerModule { }
