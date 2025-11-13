import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { UserModalComponent } from '../../components/user-modal/user-modal.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, UserModalComponent],
  templateUrl: './users.component.html'
})
export class UsersComponent {

  users: any[] = [];
  selectedUser: any = null;
  showModal = false;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll().subscribe(res => this.users = res);
  }

  openAdd() {
    this.selectedUser = null;
    this.showModal = true;
  }

  openEdit(user: any) {
    this.selectedUser = { ...user };
    this.showModal = true;
  }

  onSaved() {
    this.loadUsers();
    this.selectedUser = null;
    this.showModal = false; 
  }

  closeModal() {
    this.showModal = false;
  }

  delete(id: number) {
    if (confirm('Delete this user?')) {
      this.userService.delete(id).subscribe(() => this.loadUsers());
    }
  }
}
