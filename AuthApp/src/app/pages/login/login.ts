import { Component, inject, OnInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar'
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatInputModule, RouterLink, MatSnackBarModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  authService = inject(Auth);
  mathSnackBar = inject(MatSnackBar);
  router = inject(Router);
  hide=true;
  form!: FormGroup;
  fb = inject(FormBuilder);

  login() {
    this.authService.login(this.form.value).subscribe({
      next:(response)=>{
        this.mathSnackBar.open(response.message, 'Close', {
          duration:5000,
          horizontalPosition:'center',
        });
        this.router.navigate(['/']);
      },
      error:(error)=>{
        this.mathSnackBar.open(error.error.message, 'Close', {
          duration:5000,
          horizontalPosition:'center'
        });
      }
    })
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      email:['', [Validators.required, Validators.email]],
      password:['', Validators.required]
    })
  }
}
