import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-forget-password',
  imports: [FormsModule, MatIcon],
  templateUrl: './forget-password.html',
  styleUrl: './forget-password.css'
})
export class ForgetPassword {
  email!: string;
  authService = inject(Auth);
  matSnackBar = inject(MatSnackBar);
  showEmailSent = false;
  isSubmitting = false;

  forgetPassword() {
    this.isSubmitting = true;
    this.authService.forgotPassword(this.email).subscribe({
      next: (response) => {
        if (response.isSuccess) {
          this.showEmailSent = true;
          this.matSnackBar.open(response.message, "Close", {
            duration: 5000
          });
        } else {
          this.matSnackBar.open(response.message, "Close", {
            duration: 5000
          });
        }
      },
      error: (error:HttpErrorResponse) => {
        this.matSnackBar.open(error.message, "Close", {
          duration: 5000
        });
      },
      complete:()=>{
        this.isSubmitting = false;
      }
    })
  }
}
