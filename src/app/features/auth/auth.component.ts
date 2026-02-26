import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
})
export class AuthComponent {
  email = '';
  password = '';

  constructor(private router: Router) {}

  onSubmit(): void {
    if (this.email && this.password) {
      this.router.navigate(['/dashboard']);
    }
  }
}