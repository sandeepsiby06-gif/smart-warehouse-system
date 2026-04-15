import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegistrationComponent } from './registration/registration';
import { InventoryComponent } from './inventory/inventory';
import { StockComponent } from './stock/stock';
import { OrdersComponent } from './orders/orders';
import { SupplierComponent } from './supplier/supplier';

export const routes: Routes = [
    { path: '', component: LoginComponent },
    { path: 'register', component: RegistrationComponent },
    { path: 'inventory', component: InventoryComponent },
    { path: 'stock', component: StockComponent },
    { path: 'orders', component: OrdersComponent },
    { path: 'supplier', component: SupplierComponent }
];
