import { Component, inject, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

  servicioUsers = inject(UsersService);
  arrayUsers = signal<IUser[]>([]);

  async ngOnInit(){
    try{
      const response = await this.servicioUsers.getAllUsers();
      this.arrayUsers.set(response.results);
    } catch(error){
      console.log(error);
    }
  }



}
