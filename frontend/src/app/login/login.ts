import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpService } from '../services/http';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html'
})
export class LoginComponent {

  user = {
    username: '',
    password: ''
  };

  constructor(
    private http: HttpService,
    private auth: AuthService,
    private router: Router
  ) { }

  login() {
    this.http.post('/auth/login', this.user).subscribe((res: any) => {
      this.auth.setToken(res.token);
      this.auth.setRole(res.role);

      if (res.role === 'ADMIN') this.router.navigate(['/inventory']);
      else if (res.role === 'STAFF') this.router.navigate(['/stock']);
      else this.router.navigate(['/supplier']);
    });
  }
}