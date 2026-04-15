import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpService } from '../services/http';

@Component({
  selector: 'app-supplier',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './supplier.html'
})
export class SupplierComponent implements OnInit {

  orders: any[] = [];

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.getOrders();
  }

  getOrders() {
    this.http.get('/supplier/orders').subscribe((res: any) => {
      this.orders = res;
    });
  }

  updateStatus(id: number) {
    this.http.put(`/supplier/order/update/${id}?status=DELIVERED`, {})
      .subscribe(() => this.getOrders());
  }
}