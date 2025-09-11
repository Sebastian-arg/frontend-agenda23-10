import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http'; // 👈 import
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
  imports: [RouterLink, FormsModule],
  animations: [
    trigger('welcomeAnimation', [
      state('in', style({ transform: 'scale(1)' })),
      transition(':enter', [
        style({ transform: 'scale(0.5)', opacity: 0 }),
        animate('1s ease-in', style({ transform: 'scale(1)', opacity: 1 }))
      ])
    ]),
    trigger('fadeinAnimation', [
      state('in', style({ opacity: 1 })),
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1.5s 1s ease-in')
      ])
    ])
  ]
})

export class LoginComponent { 

  email: string = '';
  password: string = '';

  
  constructor(private http: HttpClient, private router: Router) {} 


  login() {
    console.log('Email:', this.email);
    console.log('Password:', this.password);

    this.http.post('http://localhost:8000/api/login', { 
      email: this.email, 
      password: this.password 
    }).subscribe({
      next: (res: any) => {
        if (res.success) {
          alert('Bienvenido');
          this.router.navigate(['../calendario/calendario']); 
        } else {
          alert(res.message);
        }
      },
      error: (err) => {
        console.error('Error al conectar con el backend', err);
        alert('No se pudo conectar con el servidor');
      }
    });
  }
}
