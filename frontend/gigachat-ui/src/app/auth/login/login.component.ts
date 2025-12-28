import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  model = {
    email: '',
    password: ''
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  isFormValid(): boolean {
    if (!this.model.email || !this.model.password)
      return false;

    if (this.model.password.length < 8 || this.model.password.length > 16)
      return false;

    return true;
  }

  login() {
  console.log('Login clicked');

  this.http.post(
    'https://localhost:5000/user/login',
    this.model,
    { responseType: 'text' } // 🔴 VERY IMPORTANT
  ).subscribe({
    next: (res) => {
      console.log('Login success:', res);
      this.router.navigateByUrl('/user-home');
    },
    error: (err) => {
      console.error('Login error:', err);
      alert('Invalid email or password');
    }
  });
}

  

  resetForm() {
    this.model = { email: '', password: '' };
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
