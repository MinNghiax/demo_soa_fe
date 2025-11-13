import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Order } from '../../services/order.service';

@Component({
  selector: 'app-order-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-modal.component.html',
})
export class OrderModalComponent {

  @Input() visible = false;
  @Input() order: Order = { userId: 0, product: '', amount: 0 };

  @Output() onClose = new EventEmitter<void>();
  @Output() onSave = new EventEmitter<Order>();

  hide() {
    this.onClose.emit();
  }

  save() {
    this.onSave.emit(this.order);
  }
}
