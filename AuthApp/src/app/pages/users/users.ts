import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  authService = inject(Auth);
  
  user$=this.authService.getAll();
}
