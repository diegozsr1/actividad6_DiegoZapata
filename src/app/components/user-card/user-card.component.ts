import { Component, inject, input } from '@angular/core';
import { IUser } from '../../interfaces/iuser.interface';
import { RouterLink } from "@angular/router";
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-card',
  imports: [RouterLink],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
})
export class UserCardComponent {
  miUser = input<IUser>()
  userService = inject(UsersService)

  async deleteUser(){
    try {
      const response = await this.userService.deleteById(this.miUser()?._id)
      if (response) {
        console.log(response);
        console.log("Borrado");      
      }
    } catch (error) {
      console.log(error);
      
    }
  }
}
