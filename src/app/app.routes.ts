import { Routes } from '@angular/router';
import { RestaurantList } from './features/restaurant-listing/components/restaurant-list/restaurant-list';
import { FoodCatalogue } from './features/food-catalogue/components/food-catalogue/food-catalogue';
import { OrderSummary } from './features/order-summary/components/order-summary/order-summary';

export const routes: Routes = [
    { path: '', redirectTo: 'restaurants', pathMatch: 'full' },
    { path: 'restaurants', component: RestaurantList },
    { path: 'food-catalogue/:id', component: FoodCatalogue },
    { path: 'order-summary', component: OrderSummary }
];
