import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/model/passenger';
import { PassengerService } from 'src/app/service/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
  passArr !: Ipassenger[]
  checkInArr !: Ipassenger[]
  constructor(
    private _passService: PassengerService
  ) { }

  ngOnInit(): void {
    this.getPassengers()
    this.getCheckInCount()
  }

  getPassengers() {
    this._passService.fetchPassengers()
      .subscribe({
        next: data => {
          this.passArr = data
        },
        error: err => {
          console.log(err);
        }
      })
  }

  getCheckInCount() {
    this.checkInArr = this.passArr.filter(p => {
      return p.checkedIn
    })
  }

  getRemoveFlag(flag: boolean) {
    this.getCheckInCount()
  }

}