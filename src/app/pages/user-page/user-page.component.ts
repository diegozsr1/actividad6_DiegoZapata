import { Component, inject, input, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { Router, RouterLink } from '@angular/router';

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
  console.log(this._id());
  
  this.user.set(await this.userService.getById(this._id()));
  if(this._id() != this.user()?._id){
    this.router.navigate(['/home'])
  }
 }
}
