import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpService } from '../services/http';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './stock.html'
})
export class StockComponent implements OnInit {

  items: any[] = [];
  movements: any[] = [];
  itemId = 0;
  type = 'IN';
  quantity = 0;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.getItems();
    this.getMovements();
  }

  getItems() {
    this.http.get('/staff/items').subscribe((res: any) => {
      this.items = res;
    });
  }

  getMovements() {
    this.http.get('/staff/stock').subscribe((res: any) => {
      this.movements = res;
    });
  }

  updateStock() {
    this.http.post(`/staff/stock?itemId=${this.itemId}&type=${this.type}`, {
      quantity: this.quantity
    }).subscribe(() => {
      alert('Stock Updated');
      this.getMovements();
    });
  }
}