import { Component,OnInit} from '@angular/core';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-reservation-list',
  templateUrl: './reservation-list.component.html',
  styleUrls: ['./reservation-list.component.css']
})
export class ReservationListComponent implements OnInit {

  reservation :Reservation[]=[];

  constructor(private reservationService :ReservationService){

  }
  ngOnInit(): void {

    //fetches all the reservation that is added in local which is injected using
    // Dependency injection in service -storage due to reservationservice constructor call and then have
    // a get call in service
    
    //this.reservation=this.reservationService.getReservation();

    this.reservationService.getReservation().subscribe(reservation=>{
      this.reservation=reservation});
    
  }

  deleteReservation(id:string){
    this.reservationService.deleteReservation(id).subscribe(()=>{
      console.log("Delete request got processed")
    });
  }

}
