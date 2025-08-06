import { Component, inject } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar'
import {MatButtonModule} from '@angular/material/button'
import {MatIconModule} from '@angular/material/icon'
import {MatMenuModule} from '@angular/material/menu'
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { CommonModule, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterModule, 
    MatToolbarModule, 
    MatMenuModule, 
    MatButtonModule, 
    MatIconModule,
    MatSnackBarModule,
    CommonModule,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  authService=inject(Auth);
  MatSnackBar = inject(MatSnackBar);
  router=inject(Router);

  isLoggedIn(){
    return this.authService.isLoggedIn();
  }

  logout=()=>{
    this.authService.logout();
    this.MatSnackBar.open('Logout success', "Close",{
      duration:5000,
      horizontalPosition:'center'
    })
    this.router.navigate(['/login']);
  }
}
