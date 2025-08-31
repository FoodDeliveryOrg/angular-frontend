import { Injectable } from "@angular/core";
import { API_URL_RL } from "../../../constants/url";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Restaurant } from "../../../shared/models/Restaurant";



@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private fetchUrl  = `${API_URL_RL}/restaurant/fetchAllRestaurants`; // Adjust path as needed

  constructor(private http: HttpClient) {}

  getAllRestaurants(): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(this.fetchUrl );
  }
}