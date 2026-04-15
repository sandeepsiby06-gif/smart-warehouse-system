import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpService } from '../services/http';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registration.html'
})
export class RegistrationComponent {

  user = {
    username: '',
    password: '',
    email: '',
    role: ''
  };

  constructor(private http: HttpService) { }

  register() {
    this.http.post('/auth/register', this.user).subscribe(() => {
      alert('Registered Successfully');
    });
  }
}