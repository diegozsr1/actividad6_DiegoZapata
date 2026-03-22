import { Component, inject, input } from '@angular/core';
import { IUser } from '../../interfaces/iuser.interface';
import { RouterLink } from "@angular/router";
import { UsersService } from '../../services/users.service';
import Swal from 'sweetalert2';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-card',
  imports: [RouterLink],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
})
export class UserCardComponent {
  miUser = input<IUser>()
  userService = inject(UsersService)

  async showModal() {
  const result = await Swal.fire({
    title: `Eliminar usuario`,
    html: `
      <p><strong>${this.miUser()?.first_name} ${this.miUser()?.last_name}</strong></p>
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
      const response = await this.userService.deleteById(this.miUser()?._id)
      if (response) {
        console.log(response);
        console.log("Borrado");
        toast.warning("Usuario eliminado")   
      }
    } catch (error) {
      console.log(error);
      
    }
  }
}
