import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  model = {
    displayName: '',
    email: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: ''
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  isFormValid(): boolean {
    if (
      !this.model.displayName ||
      !this.model.email ||
      !this.model.dateOfBirth ||
      !this.model.password ||
      !this.model.confirmPassword
    ) {
      return false;
    }

    if (this.model.displayName.length < 2 || this.model.displayName.length > 50)
      return false;

    if (this.getAge(this.model.dateOfBirth) < 13)
      return false;

    if (this.model.password.length < 8 || this.model.password.length > 16)
      return false;

    if (this.model.password !== this.model.confirmPassword)
      return false;

    return true;
  }

  getAge(dob: string): number {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  signup() {
    if (!this.isFormValid()) {
      alert('Please fix validation errors');
      return;
    }

    this.http.post(
      'https://localhost:5000/user/signup',
      this.model
    ).subscribe({
      next: () => {
        alert('Registered successfully');
        this.router.navigate(['/profile']); // as per requirement
      },
      error: (err) => {
        alert(err.error || 'Registration failed');
      }
    });
  }

  resetForm() {
    this.model = {
      displayName: '',
      email: '',
      dateOfBirth: '',
      password: '',
      confirmPassword: ''
    };
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
