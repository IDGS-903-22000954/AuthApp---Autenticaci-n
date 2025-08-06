import { Component, Input, Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatInputModule } from '@angular/material/input';
import { RoleCreateRequest } from '../../interfaces/role-create-request';

@Component({
  selector: 'app-role-form',
  imports: [MatFormField, MatButtonModule, MatInputModule, FormsModule],
  templateUrl: './role-form.html',
  styleUrl: './role-form.css'
})
export class RoleForm {
  @Input({required:true}) role!:RoleCreateRequest;
  @Input() errorMessage!:string;
  @Output() addRole:EventEmitter<RoleCreateRequest> = 
    new EventEmitter<RoleCreateRequest>();

  add(){
    this.addRole.emit(this.role);
  }
}
