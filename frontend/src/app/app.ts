import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  role: string | null = null;

  constructor(private auth: AuthService, private router: Router) { }

  ngOnInit() {
    this.role = this.auth.getRole();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['']);
  }
}
