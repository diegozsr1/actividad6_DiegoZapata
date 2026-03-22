import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent {
  userForm: FormGroup;
  userService = inject(UsersService)
  constructor(){
    this.userForm = new FormGroup({
      first_name: new FormControl("", [
        Validators.required,
        Validators.minLength(3),
      ]),
      last_name: new FormControl("", [
        Validators.required,
        Validators.minLength(3),
      ]),
      email: new FormControl("", [
        Validators.required,
        Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"),
      ]),
      image: new FormControl("", [
        Validators.required,
        Validators.pattern("^https?:\\/\\/[^\\s]+\\.(png|jpg|jpeg|gif|webp|svg)(\\?[^\\s]*)?$")
      ])
    })
  }
  async getDataForm(){
    console.log(this.userForm.value);
    
    try{
      const response = await this.userService.insert(this.userForm.value)
      if (response.last_name) {
        console.log(response);
        
      }
    } catch(error){
      console.log(error);
      
    }
    

    this.userForm.reset();
  }

  checkControl(controlName: string, errorName: string): boolean | undefined {
    return this.userForm.get(controlName)?.hasError(errorName) && this.userForm.get(controlName)?.touched;
  }

  
}
