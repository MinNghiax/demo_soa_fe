import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';   // 👈 THÊM DÒNG NÀY
import { RouterModule } from '@angular/router';   // 👈 CẦN CHO routerLink

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],   // 👈 THÊM CommonModule ở đây
  templateUrl: './app.component.html'
})
export class AppComponent {

  constructor(private auth: AuthService, private router: Router) {}

  isLoggedIn() {
    return this.auth.isLoggedIn();
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
