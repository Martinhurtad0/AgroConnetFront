import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  model = {
    email: '',
    password: '',
    remember: true
  };

  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(private router: Router) {}

  login(): void {

    this.errorMessage = '';

    const email = this.model.email.trim().toLowerCase();
    const password = this.model.password;

    if (!email || !password) {
      this.errorMessage = 'Todos los campos son obligatorios.';
      return;
    }

    this.loading = true;

    // Simulación de autenticación
    const validEmail = 'admin@demo.com';
    const validPassword = '123456';

    if (
      email === validEmail &&
      password === validPassword
    ) {

      const session = {
        authenticated: true,
        email: email,
        loginDate: new Date().toISOString()
      };

      if (this.model.remember) {
        localStorage.setItem(
          'demo_session',
          JSON.stringify(session)
        );
      } else {
        sessionStorage.setItem(
          'demo_session',
          JSON.stringify(session)
        );
      }

      this.router.navigate(['/productos']);

    } else {

      this.errorMessage =
        'El correo electrónico o la contraseña son incorrectos.';

    }

    this.loading = false;
  }

}
