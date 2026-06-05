import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Ipassenger, IRes } from '../model/passenger';

@Injectable({
    providedIn: 'root'
})
export class PassengerService {
    passengerArray: Array<Ipassenger> = [
        {
            id: 1,
            fullname: 'Stephen',
            checkedIn: true,
            checkInDate: 1490742000000,
            children: [
                {
                    name: 'Max',
                    age: 7
                }
            ]
        },
        {
            id: 2,
            fullname: 'Rose',
            checkedIn: false,
            checkInDate: null,
            children: [
                {
                    name: 'Emma Rose',
                    age: 7
                },
                {
                    name: 'Jacob Rose',
                    age: 4
                }
            ]
        },
        {
            id: 3,
            fullname: 'John Doe',
            checkedIn: true,
            checkInDate: 1490742000000,
            children: [
                {
                    name: 'Lily Doe',
                    age: 6
                }
            ]
        },
        {
            id: 4,
            fullname: 'Emma Watson',
            checkedIn: true,
            checkInDate: 1490742000000,
            children: [
                {
                    name: 'Ava Watson',
                    age: 5
                }
            ]
        },
        {
            id: 5,
            fullname: 'Michael Scott',
            checkedIn: false,
            checkInDate: null,
            children: []
        }
    ];
    constructor() { }

    fetchPassengers(): Observable<Ipassenger[]> {
        return of(this.passengerArray)
    }


    updatePassanger(updatedObj: Ipassenger): Observable<IRes<Ipassenger>> {
        let GET_INDEX = this.passengerArray.findIndex(p => p.id === updatedObj.id)
        this.passengerArray[GET_INDEX] = updatedObj
        return of({
            msg: `The passanger with id ${updatedObj.id} is updated successfully !!!`,
            data: updatedObj
        })
    }

    removePassenger(id: number): Observable<IRes<Ipassenger>> {
        let GET_INDEX = this.passengerArray.findIndex(p => p.id === id)
        let removedPass = this.passengerArray.splice(GET_INDEX, 1)

        return of({
            msg: `The passenger with id ${removedPass[0].id} is removed successfully !!!`,
            data: removedPass[0]
        })
    }

}