import { Component, inject, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { UserCardComponent } from "../../components/user-card/user-card.component";

@Component({
  selector: 'app-home',
  imports: [UserCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

  servicioUsers = inject(UsersService);
  arrayUsers = signal<IUser[]>([]);

  page: number = 1
  totalPages: number = 1

  async ngOnInit(){
    this.loadUsers(this.page);
    
  }

  async loadUsers(page: number){
    try{
      const response = await this.servicioUsers.getAllUsers(page);
      this.page = response.page
      this.totalPages = response.total_pages
      this.arrayUsers.set(response.results);

      
    } catch(error){
      console.log(error);
    }
  }

  goToPrev() {
    if (this.page > 1) {
      this.loadUsers(this.page - 1);
    }
  }

  goToNext() {
    if (this.page < this.totalPages) {
      this.loadUsers(this.page + 1);
    }
  }
}
