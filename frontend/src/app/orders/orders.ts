import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpService } from '../services/http';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './orders.html'
})
export class OrdersComponent {

  supplierId = 0;
  order = { orderDate: '', status: 'PENDING', quantity: 0 };

  constructor(private http: HttpService) { }

  createOrder() {
    this.http.post(`/admin/order?supplierId=${this.supplierId}`, this.order)
      .subscribe(() => alert('Order Created'));
  }
}