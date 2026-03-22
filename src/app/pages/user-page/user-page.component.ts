import { Component, inject, input, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-page',
  imports: [RouterLink],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.css',
})
export class UserPageComponent {
 _id =  input.required<string>()
 userService = inject(UsersService)
 user = signal<IUser | null>(null)

 router = inject(Router)

 async ngOnInit(){
  this.user.set(await this.userService.getById(this._id()));
  if(this._id() != this.user()?._id){
    this.router.navigate(['/home'])
  }
 }

 async showModal() {
   const result = await Swal.fire({
     title: `Eliminar usuario`,
     html: `
       <p><strong>${this.user()?.first_name} ${this.user()?.last_name}</strong></p>
       <p>¿Estás seguro de eliminar este usuario?</p>
     `,
     showCancelButton: true,
     confirmButtonColor: '#d33',
     cancelButtonColor: '#6c757d',
     confirmButtonText: 'Eliminar',
     cancelButtonText: 'Cancelar'
   });
 
   if (result.isConfirmed) {
     await this.deleteUser();
   }
 }
 
   async deleteUser(){
     try {
       const response = await this.userService.deleteById(this.user()?._id)
       if (response) {
         console.log(response);
         console.log("Borrado");
         toast.warning("Usuario eliminado")   
         this.router.navigate(['/home'])
       }
     } catch (error) {
       console.log(error);
       
     }
   }
}
