import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  username = '';
  email = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.error = '';
    this.authService.register(this.username, this.email, this.password).subscribe({
      next: () => {
        alert("Đăng ký thành công! Hãy đăng nhập.");
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error = err.error?.error || 'Register failed';
      }
    });
  }
}
