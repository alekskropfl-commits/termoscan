import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Service } from './service/service';
import { Book } from './book/book';
import { MyOrders } from './my-orders/my-orders';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'storitve', component: Service },  
  { path: 'rezerviraj', component: Book },
  { path: 'moja-narocila', component: MyOrders },

];