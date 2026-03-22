import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';


@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']

})
export class LoginComponent {
  model: any = {};

  constructor(private api: ApiService, private router: Router) {}

  login() {
    this.api.login(this.model).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['/appointments']);
      },
      error: () => alert('Wrong credentials')
    });
  }
}
