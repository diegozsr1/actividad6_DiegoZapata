import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { email } from '@angular/forms/signals';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent {
  userId = input<string>()
  userForm: FormGroup;
  userService = inject(UsersService)
  butonText: string = "Save"
  user = signal<IUser | null>(null)

  async ngOnInit(){
    if(this.userId()){
      this.butonText = "Update"
      this.user.set(await this.userService.getById(this.userId()!))
      console.log(this.user());
      this.userForm.patchValue({
        first_name: this.user()?.first_name,
        last_name: this.user()?.last_name,
        email: this.user()?.email,
        image: this.user()?.image,
      }) 
    }
  }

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
        Validators.pattern("^https?:\\/\\/[^\\s]+(\\.(png|jpg|jpeg|gif|webp|svg))?(\\?[^\\s]*)?$")
      ])
    })
  }
  getDataForm(){

    if(this.userId()) {
      this.updateUser();

    } else {
      this.saveUser();
    } 
    
  }

  async saveUser(){
    try{
      const response = await this.userService.insert(this.userForm.value)
      if (response) {
        console.log(response); 
        console.log("Guardado");
        toast.success('Usuario creado')
         
      }
    } catch(error){
      console.log(error);   
    }
    this.userForm.reset();
  }

  async updateUser(){
    try {
      const response = await this.userService.updateById(this.userId(), this.userForm.value)
      if(response)
        console.log(response);
        console.log("actualizado");
        toast.success('Usuario actualizado')
        
    } catch (error) {
      console.log(error);  
    }
  }

  checkControl(controlName: string, errorName: string): boolean | undefined {
    return this.userForm.get(controlName)?.hasError(errorName) && this.userForm.get(controlName)?.touched;
  }

  
}
