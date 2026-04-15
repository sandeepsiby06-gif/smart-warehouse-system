import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpService } from '../services/http';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory.html'
})
export class InventoryComponent implements OnInit {

  items: any[] = [];
  newItem = { name: '', quantity: 0, description: '' };

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.getItems();
  }

  getItems() {
    this.http.get('/admin/items').subscribe((res: any) => {
      this.items = res;
    });
  }

  addItem() {
    this.http.post('/admin/item', this.newItem).subscribe(() => {
      this.getItems();
      this.newItem = { name: '', quantity: 0, description: '' };
    });
  }

  updateItem(item: any) {
    this.http.put(`/admin/item/${item.id}`, item).subscribe(() => {
      this.getItems();
    });
  }

  deleteItem(itemId: number) {
    this.http.delete(`/admin/item/${itemId}`).subscribe(() => {
      this.getItems();
    });
  }
}