import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  private auth = inject(Auth);
  private router = inject(Router);

  login() {
    this.auth.login(this.email, this.password)
      .subscribe({
        next: () => this.router.navigate(['/home']),
        error: () => alert('Credenciales incorrectas')
      });
  }
}
