import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-modal.component.html'
})
export class UserModalComponent {

  @Input() user: any = null;

  // ✔ Phân biệt rõ: saved = lưu thành công, close = chỉ đóng modal
  @Output() saved = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  formData = { username: '', email: '', password: '' };

  constructor(private userService: UserService) {}

  ngOnChanges() {
    if (this.user)
      this.formData = { ...this.user };
    else
      this.formData = { username: '', email: '', password: '' };
  }

  save() {
    if (this.user) {
      // PUT update
      this.userService.update(this.user.id, this.formData)
        .subscribe(() => this.saved.emit());
    } else {
      // POST create
      this.userService.create(this.formData)
        .subscribe(() => this.saved.emit());
    }
  }
}
