import { Injectable } from "@angular/core";
import { API_URL_FC } from "../../../constants/url";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { FoodCataloguePage } from "../../../shared/models/FoodCataloguePage";



@Injectable({
  providedIn: 'root'
})
export class FoodItemService {
  private fetchUrl  = `${API_URL_FC}/foodCatalogue/fetchRetaurantAndFoodItemsById/`; // Adjust path as needed

  constructor(private http: HttpClient) {}

  getFoodItemsByRestaurant(restaurantId: number): Observable<FoodCataloguePage> {
    return this.http.get<FoodCataloguePage>(`${this.fetchUrl}${restaurantId}`);
  }
}