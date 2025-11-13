import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService, Order } from '../../services/order.service';
import { OrderModalComponent } from '../../components/order-modal/order-modal.component';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterModule, OrderModalComponent],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {

  orders: Order[] = [];
  showModal = false;
  selectedOrder: Order = { userId: 0, product: '', amount: 0 };

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders().subscribe(res => this.orders = res);
  }

  addOrder() {
    this.selectedOrder = { userId: 0, product: '', amount: 0 };
    this.showModal = true;
  }

  editOrder(order: Order) {
    this.selectedOrder = { ...order };
    this.showModal = true;
  }

  saveOrder(order: Order) {
    if (order.id) {
      this.orderService.updateOrder(order.id, order)
        .subscribe(() => this.loadOrders());
    } else {
      this.orderService.createOrder(order)
        .subscribe(() => this.loadOrders());
    }
    this.showModal = false;
  }

  close() {
    this.showModal = false;
  }

  deleteOrder(id: number) {
    if (confirm('Delete this?')) {
      this.orderService.deleteOrder(id)
        .subscribe(() => this.loadOrders());
    }
  }
}

