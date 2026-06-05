import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { PassengerDashboardComponent } from '../passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from '../passenger-card/passenger-card.component';
import { PassengerCountComponent } from '../passenger-count/passenger-count.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MaterialModule } from 'src/app/material/material.module';




@NgModule({
  declarations: [
    PassengerDashboardComponent,
    PassengerCardComponent,
    PassengerCountComponent,
    GetConfirmComponent
  ],
  imports: [
    CommonModule,
    MatButtonModule,
    MaterialModule
  ],
  exports : [
    PassengerDashboardComponent
  ]
})
export class PassengerModule { }