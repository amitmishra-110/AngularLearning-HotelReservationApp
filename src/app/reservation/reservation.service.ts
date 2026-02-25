import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
import { HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  
  private apiUrl ="http://localhost:3001";
  //Array to populate reservation
  private reservations :Reservation[]=[];

  // constructor() - use of localStoreage to fetch data and demo of mockoonf
  // {
  //   let savedReservation=localStorage.getItem("reservation");
  //   this.reservations=savedReservation?JSON.parse(savedReservation):[]
    
  // }

  constructor(private http :HttpClient){

  }

  //CRUD Operation

  //get all 

  //old call with localStorage code

  // getReservation():Reservation[]{

  //   return this.reservations
  // }

  getReservation():Observable<Reservation[]>{

    return this.http.get<Reservation[]>(this.apiUrl+"/reservations")
  }

  //get by ID
  getReservationWithId(id :string):Observable<Reservation> { /*| undefined*/

    return this.http.get<Reservation>(this.apiUrl+"/reservation/"+id);
    
    //  return this.reservations.find(res=>res.id==id);
  }

  //CREATE 
  addReservation(reservation :Reservation) :Observable<void>{
    return this.http.post<void>(this.apiUrl+"/reservationCreate",reservation);

    // console.log("checking")
    // reservation.id=Date.now().toString();
    // this.reservations.push(reservation);

    //console.log("added"+JSON.stringify(this.reservations));
   
   // localStorage.setItem("reservation",JSON.stringify(this.reservations));
  }

  // DELETE
  deleteReservation(id:string):Observable<void>{

    return this.http.delete<void>(this.apiUrl+"/reservationDelete/"+id);
    
    //let index= this.reservations.findIndex(res=>res.id==id);
    //this.reservations.splice(index,1);
    
    //localStorage.setItem("reservation",JSON.stringify(this.reservations));

  }

  //UPDATE BY ID
  updateReservation(id:string,updaatedReservation :Reservation):Observable<void>{

    return this.http.put<void>(this.apiUrl+"/reservationUpate/"+id,updaatedReservation);

  }
    // let index=this.reservations.findIndex(res=>res.id==id);
    // this.reservations[index]=updaatedReservation;
    
    //localStorage.setItem("reservation",JSON.stringify(this.reservations));
  





}
