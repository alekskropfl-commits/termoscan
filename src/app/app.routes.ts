import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Service } from './service/service';
import { Book } from './book/book';
import { MyOrders } from './my-orders/my-orders';
import { OrderReport } from './order-report/order-report';
import { AdminControlPanel } from './admin-control-panel/admin-control-panel';
import { AdminOrders } from './admin-orders/admin-orders';
import { ServiceDetails } from './service-details/service-details';
import { Login } from './login/login';
import { Register } from './register/register';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'storitve', component: Service },  
  { path: 'rezerviraj', component: Book },
  { path: 'moja-narocila', component: MyOrders },
  { path: 'porocilo', component: OrderReport },
  { path: 'admin', component: AdminControlPanel },
  { path: 'admin/narocila', component: AdminOrders },
  { path: 'storitve/:id', component: ServiceDetails },
  { path: 'prijava', component: Login },
  { path: 'registracija', component: Register },
  { path: 'o-nas', component: About },
{ path: 'kontakt', component: Contact },
];