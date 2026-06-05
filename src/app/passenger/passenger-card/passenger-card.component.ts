import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';

import { MatDialog } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PassengerService } from 'src/app/service/passenger.service';
import { Ipassenger } from 'src/app/model/passenger';
import { SnackbarService } from 'src/app/service/snackBar.service';


@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {

  @Input() passObj !: Ipassenger;
  @ViewChild('fullname') fullname !: ElementRef
  @Output() emitCheckInFlag: EventEmitter<boolean> = new EventEmitter<boolean>()
  isInEditMode: boolean = false
  constructor(
    private _passService: PassengerService,
    private _snackbar: SnackbarService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onUpdate() {
    this.passObj.fullname = this.fullname.nativeElement.value
    this._passService.updatePassanger(this.passObj)
      .subscribe({
        next: res => {
          this._snackbar.openSnackBar(res.msg)
          console.log(res);
          this.isInEditMode = false
        },
        error: err => {
          console.log(err);
        }
      })
  }

  onRemove() {

    const matDialogRef = this._matDialog.open(GetConfirmComponent, {
      width: '400px',
      data: 'Are you sure, you want to remove this passenger?'
    })

    matDialogRef.afterClosed()
      .subscribe(res => {

        if (res) {

          this._passService.removePassenger(this.passObj.id)
            .subscribe({
              next: response => {

                this._snackbar.openSnackBar(response.msg)

                if (this.passObj.checkedIn) {
                  this.emitCheckInFlag.emit(true)
                }
              },

              error: err => {
                this._snackbar.openSnackBar(err.msg)
              }
            })

        }

      })

  }

}