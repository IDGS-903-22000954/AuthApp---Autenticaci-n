import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { RoleService } from '../../services/roleService';
import { Observable } from 'rxjs';
import { Role } from '../../interfaces/role';
import { AsyncPipe } from '@angular/common';
import { Auth } from '../../services/auth';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ValidationError } from '../../interfaces/validation-error';

@Component({
  selector: 'app-register',
  standalone:true,
  imports: [
    RouterLink, 
    ReactiveFormsModule, 
    MatInputModule, 
    MatIconModule, 
    MatSelectModule,
    MatSnackBarModule,
    AsyncPipe
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit {
  roleService=inject(RoleService);
  authService = inject(Auth);
  matSnackBar = inject(MatSnackBar);
  roles$!:Observable<Role[]>;
  fb = inject(FormBuilder);
  registerForm!: FormGroup;
  router = inject(Router);
  confirmPasswordHide: boolean=true;
  PasswordHide: boolean=true;
  errors!:ValidationError[];

  register(){
    this.authService.register(this.registerForm.value).subscribe({
      next:(response)=>{
        console.log(response);

        this.matSnackBar.open(response.message, 'Close', {
          duration:5000,
          horizontalPosition:'center',
        });
      },
      error:(err:HttpErrorResponse)=>{
        if(err!.status == 400){
          this.errors = err!.error;
          this.matSnackBar.open('Validations error', 'Close', {
            duration:5000,
            horizontalPosition:'center',
          });
          this.router.navigate(['/login']);
        }
      },
      complete:()=>console.log('Register success'),
    });
  }

  ngOnInit():void{
    this.registerForm = this.fb.group({
      email:['', [Validators.required, Validators.email]],
      password:['', [Validators.required]],
      fullname:['', Validators.required],
      roles: [''], 
      confirmPassword:['', Validators.required]
    },
    {
      validator:this.passwordMatchValidator,
    }
  );

    this.roles$ = this.roleService.getRoles();
  }

  private passwordMatchValidator(control:AbstractControl):{[key:string]:boolean} | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if(password != confirmPassword){
      return{'passwordMismatch':true}
    }
    return null;
  }
}
